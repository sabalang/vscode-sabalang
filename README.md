# SabaLang for VS Code

[English](README.md) | [日本語](README.ja.md)

Syntax highlighting, snippets, completion, hover, diagnostics,
formatting, and document symbols for
[SabaLang](https://sabalang.vercel.app) (`.saba`), a
beginner-friendly programming language for building Discord bots
with built-in safety mechanisms.

## Features

- Syntax highlighting for declarations, statements, strings,
  interpolation, comments, and numbers
- Snippets for bot declarations, commands, events, stores,
  schedules, buttons, modals, try-catch blocks, and functions
- Completion for declarations, statements, built-ins, events,
  intents, option types, and permissions
- Hover documentation with explanations and examples
- Diagnostics shown in the editor as you type
- Formatter for indentation, trailing whitespace, blank lines, and
  the final newline
- Document symbols listing the declarations in a file
- Commands to check the current file (`saba check`) and to restart
  the language server

## Install

This extension is not on the Visual Studio Code Marketplace yet.
Install it from a VSIX file instead (see
[Installing from a VSIX file](#installing-from-a-vsix-file) below).

Completion, hover, diagnostics, and formatting use the language
server built into SabaLang. Install SabaLang first so that
`saba --version` works:

```bash
pipx install "sabalang[discord]"
saba --version
```

See [Getting started](https://github.com/sabalang/sabalang/blob/main/GETTING_STARTED.md)
for details. Syntax highlighting and snippets work without the
language server.

## Privacy and safety

The extension only starts the local `saba lsp` language server
command on your machine. It never connects to Discord, and it never
reads or displays secrets such as your bot token. Diagnostics run
locally in the editor.

## Settings

| Setting | Default | Description |
|---|---|---|
| `sabalang.enableLanguageServer` | `true` | Use the language server. Highlighting and snippets work even when disabled |
| `sabalang.serverCommand` | `saba` | Command used to start the language server |
| `sabalang.serverArgs` | `["lsp"]` | Arguments passed to the language server |

If `saba` is not on your `PATH`, point `sabalang.serverCommand` at
the executable.

## Installing from a VSIX file

Prebuilt VSIX files are attached to this repository's
[GitHub Releases](https://github.com/sabalang/vscode-sabalang/releases).
You can also build one from the repository:

```bash
mkdir -p dist
npx --yes @vscode/vsce@^4 package --out dist/sabalang-vscode-0.3.0.vsix
code --install-extension dist/sabalang-vscode-0.3.0.vsix
```

The file name contains the extension version; if it differs, use the
`.vsix` file actually created under `dist/`.

## Development

```bash
npm test
mkdir -p dist
npx --yes @vscode/vsce@^4 package --out dist/sabalang-vscode-0.3.0.vsix
```

There are no runtime dependencies. Release VSIX files are built
with the official `vsce package` (same as CI);
`scripts/package_vscode.py` remains as an offline fallback using
only the Python standard library.
Marketplace publishing uses GitHub Actions Trusted Publishing
(OIDC) via the `publish-vscode.yml` workflow, so no personal access
token is stored.

## Support

Questions and bug reports are welcome in
[GitHub Issues](https://github.com/sabalang/vscode-sabalang/issues).
Please do not paste bot tokens or other secrets into issues.

## License

MIT License ([LICENSE](LICENSE)).

---

## 日本語

Discord Bot専用言語 [SabaLang](https://sabalang.vercel.app)
（`.saba`）向けのVS Code拡張です。安全機構の上で動く初心者向け
言語という前提はそのままに、エディタで書くときの支援を足します。

### できること

- シンタックスハイライト（宣言・文・文字列・補間・コメント・数値）
- スニペット（Bot宣言、コマンド、イベント、store、schedule、
  ボタン、モーダル、try-catch、関数）
- 補完（宣言・文・組み込み・イベント・intent・オプション型・権限）
- ホバー（名前の説明と例）
- 診断（構文と定義の検査結果をその場で表示。Discordへは接続しません）
- フォーマッタ（インデント・行末空白・空行・末尾改行の整形）
- ドキュメントシンボル（宣言の一覧）
- コマンド「SabaLang: 現在のファイルを検査（saba check）」と
  「SabaLang: 言語サーバーを再起動」

補完・ホバー・診断・整形は、SabaLang本体の言語サーバー
（`saba lsp`）をローカルで起動して使います。Discordへは接続せず、
トークンなどの秘密値は読みも表示もしません。

### 導入

この拡張はまだVS Codeマーケットプレイスへ公開していないため、
下記のVSIXから導入してください。
言語サーバーを使うため、先にSabaLang本体を導入し、
`saba --version` が実行できる状態にしてください。手順は
[はじめに](https://github.com/sabalang/sabalang/blob/main/GETTING_STARTED.ja.md)
を見てください。ハイライトとスニペットは言語サーバーなしでも
使えます。

作成済みVSIXは、このリポジトリの
[GitHub Release](https://github.com/sabalang/vscode-sabalang/releases)
にも添付します。

### 設定

| 設定 | 既定値 | 説明 |
|---|---|---|
| `sabalang.enableLanguageServer` | `true` | 言語サーバーを使うか。無効でもハイライトとスニペットは使えます |
| `sabalang.serverCommand` | `saba` | 言語サーバーを起動するコマンド |
| `sabalang.serverArgs` | `["lsp"]` | 言語サーバーへ渡す引数 |

`saba` がPATHに無い場合は、`sabalang.serverCommand` へ実行ファイルの
場所を指定してください。

### ライセンス

MIT License（[LICENSE](LICENSE)）。
