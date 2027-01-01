// 📌 VS Code拡張の素性テスト
"use strict";

const assert = require("node:assert");
const { EventEmitter } = require("node:events");
const fs = require("node:fs");
const Module = require("node:module");
const path = require("node:path");

const root = path.join(__dirname, "..");

// 💡 JSONが読めて、参照先ファイルがそろっていること
const pkg = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8"));
assert.strictEqual(pkg.name, "sabalang");
assert.strictEqual(pkg.version, "0.3.4");
assert.strictEqual(pkg.homepage, "https://sabalang.vercel.app");
assert.strictEqual(
  pkg.repository.url, "https://github.com/sabalang/vscode-sabalang.git");
assert.ok(pkg.contributes.languages[0].extensions.includes(".saba"));
for (const relative of [
  pkg.main,
  pkg.icon,
  pkg.contributes.languages[0].configuration,
  pkg.contributes.grammars[0].path,
  pkg.contributes.snippets[0].path,
  "README.md",
  "CHANGELOG.md",
  "LICENSE",
]) {
  assert.ok(fs.existsSync(path.join(root, relative)), relative);
}
const japaneseReadme = fs.readFileSync(
  path.join(root, "README.md"), "utf8");
const englishReadme = fs.readFileSync(
  path.join(root, "README.en.md"), "utf8");
assert.ok(
  japaneseReadme.includes("次期パッチ版候補（未公開）") &&
  japaneseReadme.includes(`拡張パッケージ \`${pkg.version}\``),
  "Japanese README must mark the package version as unpublished");
assert.ok(
  englishReadme.includes("not yet published") &&
  englishReadme.includes(`Extension package \`${pkg.version}\``),
  "English README must mark the package version as unpublished");
for (const readme of [japaneseReadme, englishReadme]) {
  assert.ok(
    readme.includes(`dist/sabalang-vscode-${pkg.version}.vsix`),
    "README VSIX example does not match package version");
}
for (const draft of ["release-draft.md", "release-draft.en.md"]) {
  const content = fs.readFileSync(path.join(root, "docs", draft), "utf8");
  assert.ok(content.includes("v0.3.2"), `${draft} must retain the released version`);
  assert.ok(
    content.includes(`v${pkg.version}`),
    `${draft} must identify the next candidate`);
}
// 💡 Releaseワークフローと同じ規則で現行版のCHANGELOG節を検査する
const escapedVersion = pkg.version.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const sectionHeading = new RegExp(
  `^## \\[?v?${escapedVersion}\\]?\\b.*$`, "m");
for (const changelogName of ["CHANGELOG.md", "CHANGELOG.en.md"]) {
  const content = fs.readFileSync(path.join(root, changelogName), "utf8");
  const match = sectionHeading.exec(content);
  assert.ok(
    match,
    `${changelogName} に v${pkg.version} の節がありません`);
  const afterHeading = content.slice(match.index + match[0].length);
  const nextHeading = /^## /m.exec(afterHeading);
  const body = (
    nextHeading ? afterHeading.slice(0, nextHeading.index) : afterHeading
  ).trim();
  assert.ok(
    body.length > 0,
    `${changelogName} の v${pkg.version} の節が空です`);
}
// 💡 language-configuration.json と .vscode 設定がJSONとして読めること
const langConfig = JSON.parse(fs.readFileSync(
  path.join(root, "language-configuration.json"), "utf8"));
assert.strictEqual(langConfig.comments.lineComment, "#");
assert.ok(Array.isArray(langConfig.brackets) && langConfig.brackets.length > 0);
for (const name of [
  "extensions.json",
  "settings.json",
  "launch.json",
  "tasks.json",
]) {
  const full = path.join(root, ".vscode", name);
  if (fs.existsSync(full)) {
    JSON.parse(fs.readFileSync(full, "utf8"));
  }
}

// 💡 文法がJSONとして読め、重複語や正規表現の壊れがないこと
const grammar = JSON.parse(fs.readFileSync(
  path.join(root, "syntaxes/sabalang.tmLanguage.json"), "utf8"));
assert.strictEqual(grammar.scopeName, "source.sabalang");
for (const [groupName, group] of Object.entries(grammar.repository)) {
  for (const pattern of group.patterns || []) {
    if (pattern.match) {
      new RegExp(pattern.match);
    }
    if (pattern.begin) {
      new RegExp(pattern.begin);
    }
    if (pattern.end) {
      new RegExp(pattern.end);
    }
  }
  assert.ok(groupName.length > 0);
}
const builtinPattern = grammar.repository["builtin-functions"]
  .patterns[0].match;
const builtinWords = builtinPattern.match(/\(([^)]+)\)/)[1].split("|");
assert.strictEqual(
  builtinWords.length,
  new Set(builtinWords).size,
  "builtin-functions に重複があります");
assert.strictEqual(
  builtinWords.length, 220,
  `builtin-functions count differs from v0.38.0: ${builtinWords.length}`);
for (const needle of [
  "env",
  "http_get",
  "frame_image",
  "make_image",
  "run_external",
  "replace_dict",
  "apply_dictionary",
  "transcribe_file",
  "tts_speakers",
  "delete_recording",
]) {
  assert.ok(builtinWords.includes(needle), `missing builtin: ${needle}`);
}
const otherKeywords = grammar.repository.keywords.patterns[1].match
  .match(/\(([^)]+)\)/)[1].split("|");
assert.strictEqual(
  otherKeywords.length,
  new Set(otherKeywords).size,
  "keywords に重複があります");
for (const needle of [
  "silent",
  "layout",
  "container",
  "action_row",
  "global_store",
  "guild_store",
  "member_store",
  "execution_log",
  "external_commands",
]) {
  assert.ok(otherKeywords.includes(needle), `missing keyword: ${needle}`);
}
// 💡 builtin-functions が keywords より先に評価されること
const includeOrder = grammar.patterns.map((item) => item.include);
assert.ok(
  includeOrder.indexOf("#builtin-functions") <
  includeOrder.indexOf("#keywords"),
  "#builtin-functions must precede #keywords");

// 💡 スニペットがJSONとして読め、必須項目とprefix一意性を満たすこと
const snippets = JSON.parse(fs.readFileSync(
  path.join(root, "snippets/sabalang.json"), "utf8"));
const prefixes = new Set();
assert.ok(Object.keys(snippets).length >= 12);
for (const [name, snippet] of Object.entries(snippets)) {
  assert.ok(typeof snippet.prefix === "string" && snippet.prefix, name);
  assert.ok(!prefixes.has(snippet.prefix), `duplicate prefix: ${snippet.prefix}`);
  prefixes.add(snippet.prefix);
  assert.ok(Array.isArray(snippet.body) && snippet.body.length > 0, name);
  assert.ok(
    typeof snippet.description === "string" && snippet.description, name);
}

// 💡 言語サーバー起動と設定の入口があること
const source = fs.readFileSync(
  path.join(root, "src/extension.js"), "utf8");
for (const needle of [
  "sabalang.restartLanguageServer",
  "sabalang.checkCurrentFile",
  "textDocument/publishDiagnostics",
  "registerCompletionItemProvider",
  "registerHoverProvider",
  "registerDocumentFormattingEditProvider",
  "registerDocumentSymbolProvider",
]) {
  assert.ok(source.includes(needle), needle);
}
assert.ok(pkg.contributes.configuration.properties[
  "sabalang.serverCommand"]);

// 🔐 起動コマンド設定はワークスペースから変更できないこと
for (const key of ["sabalang.serverCommand", "sabalang.serverArgs"]) {
  assert.strictEqual(
    pkg.contributes.configuration.properties[key].scope, "machine", key);
}
assert.strictEqual(
  pkg.capabilities.untrustedWorkspaces.supported, "limited");
for (const key of [
  "sabalang.enableLanguageServer",
  "sabalang.serverCommand",
  "sabalang.serverArgs",
]) {
  assert.ok(pkg.capabilities.untrustedWorkspaces
    .restrictedConfigurations.includes(key), key);
}

// 🔐 シェル経由の起動やターミナル文字列送信に戻っていないこと
assert.ok(!source.includes("sendText"));
assert.ok(!source.includes("shell: process.platform"));
assert.ok(source.includes("shell: false"));
assert.ok(source.includes("execFile"));
assert.ok(source.includes("vscode.workspace.isTrusted"));

// 💡 偽vscodeモジュールで拡張を読み込み、初期化と制限付きモードを確認する
const originalLoad = Module._load;
const logs = [];
const warnings = [];
const registeredCommands = new Map();
const workspaceEvents = {};
const spawned = [];
let completionProvider;
const noopDisposable = { dispose() {} };
const fakeVscode = {
  DiagnosticSeverity: { Error: 0, Warning: 1, Information: 2, Hint: 3 },
  Range: class Range {
    constructor(sl, sc, el, ec) {
      this.start = { line: sl, character: sc };
      this.end = { line: el, character: ec };
    }
  },
  Diagnostic: class Diagnostic {
    constructor(range, message, severity) {
      this.range = range;
      this.message = message;
      this.severity = severity;
    }
  },
  Uri: { parse: (raw) => ({ toString: () => raw, fsPath: raw }) },
  languages: {
    createDiagnosticCollection: () => ({
      set() {},
      delete() {},
      dispose() {},
    }),
    registerCompletionItemProvider: (_selector, provider) => {
      completionProvider = provider;
      return noopDisposable;
    },
    registerHoverProvider: () => noopDisposable,
    registerDocumentFormattingEditProvider: () => noopDisposable,
    registerDocumentSymbolProvider: () => noopDisposable,
  },
  window: {
    activeTextEditor: null,
    createOutputChannel: () => ({
      append() {},
      appendLine(line) { logs.push(line); },
      show() {},
      dispose() {},
    }),
    showInformationMessage() {},
    showWarningMessage(message) { warnings.push(message); },
  },
  workspace: {
    isTrusted: false,
    textDocuments: [],
    workspaceFolders: [],
    getConfiguration: () => ({
      get: (_key, fallback) => fallback,
    }),
    onDidGrantWorkspaceTrust: (fn) => {
      workspaceEvents.trust = fn;
      return noopDisposable;
    },
    onDidOpenTextDocument: (fn) => {
      workspaceEvents.open = fn;
      return noopDisposable;
    },
    onDidChangeTextDocument: (fn) => {
      workspaceEvents.change = fn;
      return noopDisposable;
    },
    onDidSaveTextDocument: (fn) => {
      workspaceEvents.save = fn;
      return noopDisposable;
    },
    onDidCloseTextDocument: (fn) => {
      workspaceEvents.close = fn;
      return noopDisposable;
    },
  },
  commands: {
    registerCommand(name, fn) {
      registeredCommands.set(name, fn);
      return noopDisposable;
    },
  },
};

function messagesFrom(writes) {
  const bytes = Buffer.concat(writes);
  const messages = [];
  let offset = 0;
  while (offset < bytes.length) {
    const headerEnd = bytes.indexOf("\r\n\r\n", offset);
    if (headerEnd < 0) {
      break;
    }
    const header = bytes.subarray(offset, headerEnd).toString("ascii");
    const length = Number(/Content-Length:\s*(\d+)/i.exec(header)[1]);
    const bodyStart = headerEnd + 4;
    if (bytes.length < bodyStart + length) {
      break;
    }
    messages.push(JSON.parse(
      bytes.subarray(bodyStart, bodyStart + length).toString("utf8")));
    offset = bodyStart + length;
  }
  return messages;
}

Module._load = function (request, parent, isMain) {
  if (request === "vscode") {
    return fakeVscode;
  }
  if (request === "node:child_process") {
    return {
      execFile() {},
      spawn() {
        const child = new EventEmitter();
        child.stdin = { write(chunk) { writes.push(Buffer.from(chunk)); } };
        child.stdout = new EventEmitter();
        child.stderr = new EventEmitter();
        child.kill = () => {};
        const writes = [];
        child.writes = writes;
        spawned.push(child);
        return child;
      },
    };
  }
  return originalLoad.call(this, request, parent, isMain);
};

async function run() {
  try {
    const ext = require(path.join(root, "src/extension.js"));
    const context = { subscriptions: [] };
    ext.activate(context);
    // 🔐 制限付きモードでは言語サーバーを起動せずログに記録すること
    assert.ok(logs.some((line) => line.includes("制限付きモード")));
    assert.ok(registeredCommands.has("sabalang.checkCurrentFile"));
    assert.ok(registeredCommands.has("sabalang.restartLanguageServer"));

    // 💡 無題ファイルの検査を拒否すること
    fakeVscode.workspace.isTrusted = true;
    fakeVscode.window.activeTextEditor = {
      document: { languageId: "sabalang", isUntitled: true },
    };
    await registeredCommands.get("sabalang.checkCurrentFile")();
    assert.ok(warnings.some((msg) => msg.includes("保存")));

    // 💡 初期化応答前に文書通知や要求を送らないこと
    const document = {
      languageId: "sabalang",
      uri: {
        toString: () => "file:///tmp/example.saba",
        fsPath: "/tmp/example.saba",
      },
      version: 1,
      getText: () => "bot \"example\" {}",
    };
    fakeVscode.workspace.textDocuments = [document];
    await registeredCommands.get("sabalang.restartLanguageServer")();
    assert.strictEqual(spawned.length, 1);
    const child = spawned[0];
    workspaceEvents.open(document);
    workspaceEvents.change({ document });
    assert.deepStrictEqual(
      await completionProvider.provideCompletionItems(
        document, { line: 0, character: 0 }),
      []);
    const beforeInitialize = messagesFrom(child.writes);
    assert.deepStrictEqual(beforeInitialize.map((message) => message.method),
      ["initialize"]);

    const response = Buffer.from(JSON.stringify({
      jsonrpc: "2.0",
      id: beforeInitialize[0].id,
      result: { capabilities: {} },
    }));
    child.stdout.emit("data", Buffer.concat([
      Buffer.from(`Content-Length: ${response.length}\r\n\r\n`), response,
    ]));
    await new Promise((resolve) => setImmediate(resolve));
    const afterInitialize = messagesFrom(child.writes);
    assert.deepStrictEqual(afterInitialize.map((message) => message.method), [
      "initialize",
      "initialized",
      "textDocument/didOpen",
    ]);
    ext.deactivate();
    console.log("vscode extension tests passed");
  } finally {
    Module._load = originalLoad;
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
