// 📌 SabaLang VS Code拡張
// 💡 依存パッケージなしで、`saba lsp` とJSON-RPCで話す
"use strict";

const { execFile, spawn } = require("node:child_process");
const vscode = require("vscode");

// 📌 言語サーバーとの接続
class LanguageClient {
  constructor(output) {
    this.output = output;
    this.process = null;
    this.ready = false;
    this.buffer = Buffer.alloc(0);
    this.nextId = 1;
    this.pending = new Map();
    this.diagnostics = vscode.languages.createDiagnosticCollection(
      "sabalang");
  }

  // 📌 起動する
  start() {
    // 💡 多重起動を防ぐ
    if (this.process) {
      return;
    }
    // 🔐 制限付きモードではローカルプロセスを起動しない
    if (!vscode.workspace.isTrusted) {
      this.output.appendLine(
        "制限付きモードのため言語サーバーを起動しません。" +
        "ハイライトとスニペットだけ使えます。");
      return;
    }
    const config = vscode.workspace.getConfiguration("sabalang");
    if (!config.get("enableLanguageServer", true)) {
      this.output.appendLine(
        "言語サーバーは設定で無効です。ハイライトとスニペットだけ使えます。");
      return;
    }
    const command = config.get("serverCommand", "saba");
    const args = config.get("serverArgs", ["lsp"]);
    // 🔐 シェルを経由せず、引数配列のまま起動する
    // 💡 Windowsでは .cmd/.bat ではなく .exe を指定する
    this.process = spawn(command, args, {
      cwd: vscode.workspace.workspaceFolders?.[0]?.uri.fsPath,
      shell: false,
    });
    this.ready = false;
    this.process.stdout.on("data", (chunk) => this.onData(chunk));
    this.process.stderr.on("data", (chunk) => {
      this.output.append(chunk.toString());
    });
    this.process.on("error", (error) => {
      this.output.appendLine(
        `言語サーバーを起動できませんでした: ${error.message}`);
      this.output.appendLine(
        "saba が導入され、PATHから実行できるか確認してください。" +
        "設定 sabalang.serverCommand でも指定できます。");
      this.rejectPending(new Error(`起動に失敗しました: ${error.message}`));
      this.process = null;
    });
    this.process.on("exit", (code) => {
      this.output.appendLine(`言語サーバーが終了しました（${code}）。`);
      this.rejectPending(new Error("言語サーバーが終了しました"));
      this.process = null;
    });
    this.request("initialize", {
      processId: process.pid,
      rootUri: vscode.workspace.workspaceFolders?.[0]?.uri.toString()
        ?? null,
      capabilities: {},
    }).then(() => {
      this.ready = true;
      this.notify("initialized", {});
      for (const document of vscode.workspace.textDocuments) {
        this.open(document);
      }
    }).catch((error) => {
      this.output.appendLine(`初期化に失敗しました: ${error.message}`);
    });
  }

  // 📌 未完了の要求をすべて失敗させる
  rejectPending(error) {
    for (const { reject } of this.pending.values()) {
      reject(error);
    }
    this.pending.clear();
  }

  // 📌 停止する
  async stop() {
    if (!this.process) {
      return;
    }
    try {
      await this.request("shutdown", null);
      this.notify("exit", null);
    } catch {
      this.process.kill();
    }
    this.ready = false;
    this.process = null;
  }

  // 📌 再起動する
  async restart() {
    await this.stop();
    this.start();
  }

  // 📌 要求を送る
  request(method, params) {
    if (!this.process) {
      return Promise.reject(new Error("言語サーバーが起動していません"));
    }
    if (!this.ready && method !== "initialize") {
      return Promise.reject(new Error("言語サーバーを初期化しています"));
    }
    const id = this.nextId++;
    const payload = { jsonrpc: "2.0", id, method, params };
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.write(payload);
    });
  }

  // 📌 通知を送る
  notify(method, params) {
    if (this.process && (this.ready || method === "initialized")) {
      this.write({ jsonrpc: "2.0", method, params });
    }
  }

  // 📌 1件書き込む
  write(payload) {
    const body = Buffer.from(JSON.stringify(payload), "utf8");
    this.process.stdin.write(
      `Content-Length: ${body.length}\r\n\r\n`);
    this.process.stdin.write(body);
  }

  // 📌 受信データを組み立てる
  onData(chunk) {
    this.buffer = Buffer.concat([this.buffer, chunk]);
    for (;;) {
      const headerEnd = this.buffer.indexOf("\r\n\r\n");
      if (headerEnd < 0) {
        return;
      }
      const header = this.buffer.subarray(0, headerEnd).toString();
      const match = /Content-Length:\s*(\d+)/i.exec(header);
      if (!match) {
        this.buffer = this.buffer.subarray(headerEnd + 4);
        continue;
      }
      const length = Number(match[1]);
      const start = headerEnd + 4;
      if (this.buffer.length < start + length) {
        return;
      }
      const body = this.buffer.subarray(start, start + length);
      this.buffer = this.buffer.subarray(start + length);
      try {
        this.onMessage(JSON.parse(body.toString("utf8")));
      } catch (error) {
        this.output.appendLine(
          `言語サーバーの応答を解析できませんでした: ${error.message}`);
      }
    }
  }

  // 📌 受信メッセージを処理する
  onMessage(message) {
    if (message.id !== undefined && this.pending.has(message.id)) {
      const { resolve, reject } = this.pending.get(message.id);
      this.pending.delete(message.id);
      if (message.error) {
        reject(new Error(message.error.message));
      } else {
        resolve(message.result);
      }
      return;
    }
    if (message.method === "textDocument/publishDiagnostics") {
      const uri = vscode.Uri.parse(message.params.uri);
      const diagnostics = (message.params.diagnostics || []).map(
        (item) => {
          const range = new vscode.Range(
            item.range.start.line, item.range.start.character,
            item.range.end.line, item.range.end.character);
          const severity = diagnosticSeverity(item.severity);
          const diagnostic = new vscode.Diagnostic(
            range, item.message, severity);
          diagnostic.source = item.source || "sabalang";
          return diagnostic;
        });
      this.diagnostics.set(uri, diagnostics);
    }
  }

  // 📌 文書を開いたことを伝える
  open(document) {
    if (document.languageId !== "sabalang") {
      return;
    }
    this.notify("textDocument/didOpen", {
      textDocument: {
        uri: document.uri.toString(),
        languageId: "sabalang",
        version: document.version,
        text: document.getText(),
      },
    });
  }

  // 📌 文書の変更を伝える
  change(document) {
    if (document.languageId !== "sabalang") {
      return;
    }
    this.notify("textDocument/didChange", {
      textDocument: {
        uri: document.uri.toString(),
        version: document.version,
      },
      contentChanges: [{ text: document.getText() }],
    });
  }

  // 📌 文書を閉じたことを伝える
  close(document) {
    if (document.languageId !== "sabalang") {
      return;
    }
    this.notify("textDocument/didClose", {
      textDocument: { uri: document.uri.toString() },
    });
    this.diagnostics.delete(document.uri);
  }
}

// 📌 有効化
function activate(context) {
  const output = vscode.window.createOutputChannel("SabaLang");
  const client = new LanguageClient(output);
  context.subscriptions.push(output, client.diagnostics);
  client.start();

  context.subscriptions.push(
    // 🔐 信頼が付与されたら言語サーバーを起動する
    vscode.workspace.onDidGrantWorkspaceTrust(() => {
      client.start();
    }),
    vscode.workspace.onDidOpenTextDocument((document) => {
      client.open(document);
    }),
    vscode.workspace.onDidChangeTextDocument((event) => {
      client.change(event.document);
    }),
    vscode.workspace.onDidSaveTextDocument((document) => {
      if (document.languageId === "sabalang") {
        client.notify("textDocument/didSave", {
          textDocument: { uri: document.uri.toString() },
          text: document.getText(),
        });
      }
    }),
    vscode.workspace.onDidCloseTextDocument((document) => {
      client.close(document);
    }),
    vscode.commands.registerCommand(
      "sabalang.restartLanguageServer", async () => {
        await client.restart();
        vscode.window.showInformationMessage(
          "SabaLang言語サーバーを再起動しました。");
      }),
    vscode.commands.registerCommand(
      "sabalang.checkCurrentFile", async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.document.languageId !== "sabalang") {
          vscode.window.showWarningMessage(
            ".saba ファイルを開いてから実行してください。");
          return;
        }
        // 🔐 制限付きモードではローカルプロセスを起動しない
        if (!vscode.workspace.isTrusted) {
          vscode.window.showWarningMessage(
            "制限付きモードでは検査を実行できません。" +
            "ワークスペースを信頼してから実行してください。");
          return;
        }
        // 💡 未保存の無題ファイルはパスがないため保存を促す
        if (editor.document.isUntitled) {
          vscode.window.showWarningMessage(
            "先に .saba ファイルとして保存してから実行してください。");
          return;
        }
        await editor.document.save();
        // 🔐 シェル文字列ではなく引数配列で検査を実行する
        const config = vscode.workspace.getConfiguration("sabalang");
        const command = config.get("serverCommand", "saba");
        const filePath = editor.document.uri.fsPath;
        output.appendLine(`検査を実行します: ${filePath}`);
        execFile(command, ["check", filePath], {
          cwd: vscode.workspace.workspaceFolders?.[0]?.uri.fsPath,
          shell: false,
        }, (error, stdout, stderr) => {
          if (stdout) {
            output.append(stdout);
          }
          if (stderr) {
            output.append(stderr);
          }
          output.show(true);
          if (error) {
            vscode.window.showWarningMessage(
              "検査で問題が見つかりました。" +
              "出力パネルの SabaLang を確認してください。");
          } else {
            vscode.window.showInformationMessage(
              "検査が完了しました。問題はありません。");
          }
        });
      }),
    vscode.languages.registerCompletionItemProvider(
      { language: "sabalang" },
      {
        async provideCompletionItems(document, position) {
          try {
            const result = await client.request(
              "textDocument/completion", {
                textDocument: { uri: document.uri.toString() },
                position: {
                  line: position.line,
                  character: position.character,
                },
              });
            return (result?.items || []).map((item) => {
              const completion = new vscode.CompletionItem(
                item.label, item.kind);
              completion.detail = item.detail;
              if (item.documentation?.value) {
                completion.documentation = new vscode.MarkdownString(
                  item.documentation.value);
              }
              return completion;
            });
          } catch {
            return [];
          }
        },
      },
      ".", " "),
    vscode.languages.registerHoverProvider(
      { language: "sabalang" },
      {
        async provideHover(document, position) {
          try {
            const result = await client.request(
              "textDocument/hover", {
                textDocument: { uri: document.uri.toString() },
                position: {
                  line: position.line,
                  character: position.character,
                },
              });
            if (!result?.contents?.value) {
              return null;
            }
            return new vscode.Hover(new vscode.MarkdownString(
              result.contents.value));
          } catch {
            return null;
          }
        },
      }),
    vscode.languages.registerDocumentFormattingEditProvider(
      { language: "sabalang" },
      {
        async provideDocumentFormattingEdits(document, options) {
          try {
            const result = await client.request(
              "textDocument/formatting", {
                textDocument: { uri: document.uri.toString() },
                options: {
                  tabSize: options.tabSize,
                  insertSpaces: options.insertSpaces,
                },
              });
            return (result || []).map((edit) => vscode.TextEdit.replace(
              new vscode.Range(
                edit.range.start.line, edit.range.start.character,
                edit.range.end.line, edit.range.end.character),
              edit.newText));
          } catch {
            return [];
          }
        },
      }),
    vscode.languages.registerDocumentSymbolProvider(
      { language: "sabalang" },
      {
        async provideDocumentSymbols(document) {
          try {
            const result = await client.request(
              "textDocument/documentSymbol", {
                textDocument: { uri: document.uri.toString() },
              });
            return (result || []).map((symbol) => {
              const range = new vscode.Range(
                symbol.range.start.line, symbol.range.start.character,
                symbol.range.end.line, symbol.range.end.character);
              const selection = new vscode.Range(
                symbol.selectionRange.start.line,
                symbol.selectionRange.start.character,
                symbol.selectionRange.end.line,
                symbol.selectionRange.end.character);
              return new vscode.DocumentSymbol(
                symbol.name, "", symbol.kind, range, selection);
            });
          } catch {
            return [];
          }
        },
      }),
  );
  context.subscriptions.push({ dispose: () => client.stop() });
}

// 📌 LSPの重大度をVS Codeの診断重大度へ変換する
function diagnosticSeverity(lspSeverity) {
  if (lspSeverity === 2) {
    return vscode.DiagnosticSeverity.Warning;
  }
  if (lspSeverity === 3) {
    return vscode.DiagnosticSeverity.Information;
  }
  if (lspSeverity === 4) {
    return vscode.DiagnosticSeverity.Hint;
  }
  return vscode.DiagnosticSeverity.Error;
}

// 📌 無効化
function deactivate() {}

module.exports = { activate, deactivate };
