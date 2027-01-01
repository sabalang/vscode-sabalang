// 📌 VS Code拡張の素性テスト
"use strict";

const assert = require("node:assert");
const fs = require("node:fs");
const Module = require("node:module");
const path = require("node:path");

const root = path.join(__dirname, "..");

// 💡 JSONが読めて、参照先ファイルがそろっていること
const pkg = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8"));
assert.strictEqual(pkg.name, "sabalang");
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
assert.ok(
  builtinWords.length >= 220,
  `builtin-functions が不足しています: ${builtinWords.length}`);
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
    registerCompletionItemProvider: () => noopDisposable,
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
    onDidGrantWorkspaceTrust: () => noopDisposable,
    onDidOpenTextDocument: () => noopDisposable,
    onDidChangeTextDocument: () => noopDisposable,
    onDidSaveTextDocument: () => noopDisposable,
    onDidCloseTextDocument: () => noopDisposable,
  },
  commands: {
    registerCommand(name, fn) {
      registeredCommands.set(name, fn);
      return noopDisposable;
    },
  },
};

Module._load = function (request, parent, isMain) {
  if (request === "vscode") {
    return fakeVscode;
  }
  return originalLoad.call(this, request, parent, isMain);
};
try {
  const ext = require(path.join(root, "src/extension.js"));
  const context = { subscriptions: [] };
  ext.activate(context);
  // 🔐 制限付きモードでは言語サーバーを起動せずログに記録すること
  assert.ok(logs.some((line) => line.includes("制限付きモード")));
  assert.ok(registeredCommands.has("sabalang.checkCurrentFile"));
  assert.ok(registeredCommands.has("sabalang.restartLanguageServer"));
  // 💡 無題ファイルでは検査を中断して警告を出すこと
  fakeVscode.workspace.isTrusted = true;
  fakeVscode.window.activeTextEditor = {
    document: { languageId: "sabalang", isUntitled: true },
  };
  Promise.resolve(registeredCommands.get("sabalang.checkCurrentFile")())
    .then(() => {
      assert.ok(warnings.some((msg) => msg.includes("保存")));
      ext.deactivate();
      console.log("vscode extension tests passed");
    })
    .catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
} finally {
  Module._load = originalLoad;
}
