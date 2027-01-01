![SabaLang バナー：紺色の波を泳ぐ鯖とチャット吹き出し](assets/sabalang-banner.jpg)

# SabaLang VS Code拡張

![SabaLang の流れ図：書く、確かめる、変換する、動かす](assets/sabalang-flow.jpg)

[日本語](README.md) | [English](README.en.md)

[SabaLang](https://sabalang.vercel.app)（[本体リポジトリ](https://github.com/sabalang/sabalang)、`.saba`）のVS Code拡張（Marketplace ID: `i-mabu.sabalang`）です。シンタックスハイライト・スニペット・補完・ホバー・診断・整形・ドキュメントシンボルを提供します。

> **公開済みリリース**: 拡張パッケージ `0.3.4`（[GitHub Release](https://github.com/sabalang/vscode-sabalang/releases/tag/v0.3.4)・VS Code Marketplace `i-mabu.sabalang` 公開済み）。構文定義の組み込み関数220件・予約語・`layout`・`silent` 等は本体 `v0.38.0` で検証し、最新公開本体 `v0.39.2` と併用できます（変更は [CHANGELOG.md](CHANGELOG.md) を参照）。

## ✨ 機能一覧

| 機能 | 内容 | 言語サーバー（`saba lsp`） | 制限付きモード |
| --- | --- | --- | --- |
| シンタックスハイライト | 宣言・文・組み込み220件・文字列補間・コメント・数値・音声／IR v5／Components V2構文 | 不要 | 使用可能 |
| スニペット | `bot`・`command`・`command_group`・`on`・`store`・`schedule`・`reminder`・`modal`・`buttons`・`embed`・`layout`・`send-silent`・`try`・`fn`・IR v5 | 不要 | 使用可能 |
| 入力補完 | 宣言・文・組み込み・イベント・intent・オプション型・権限 | 必要 | 無効 |
| ホバー説明 | 項目ごとの説明とコード例 | 必要 | 無効 |
| リアルタイム診断 | 構文・定義エラーと警告をエディタへ表示 | 必要 | 無効 |
| フォーマッタ | インデント・末尾空白・空行・末尾改行の整形 | 必要 | 無効 |
| ドキュメントシンボル | ファイル内の宣言一覧（アウトライン表示） | 必要 | 無効 |
| ファイル検査コマンド | 現在の `.saba` ファイルに `saba check` を実行 | `saba` CLIが必要 | 無効 |

## 📦 導入方法

| 方法 | 手順 | 向いている場面 |
| --- | --- | --- |
| VS Code Marketplace | 拡張機能ビューで `SabaLang`（`i-mabu.sabalang`）を検索して導入（[Marketplaceページ](https://marketplace.visualstudio.com/items?itemName=i-mabu.sabalang)） | 通常利用・自動更新したい場合 |
| GitHub ReleaseのVSIX | [Releases](https://github.com/sabalang/vscode-sabalang/releases) から `.vsix` を取得し、`code --install-extension <ファイル>` で導入 | 版を固定したい場合・オフライン環境 |
| ソースからVSIX作成 | 下のコマンドで公式 `vsce package` を実行して導入 | 開発中・変更をローカルで確認したい場合 |

### 前提（言語サーバーを使う場合）

補完・ホバー・診断・整形はSabaLang本体の `saba lsp` をローカル起動して使います。先に本体（最新公開 [`v0.39.2`](https://github.com/sabalang/sabalang/releases/tag/v0.39.2)）を導入し、`saba --version` が動く状態にしてください（ハイライトとスニペットは本体なしでも動作します）。

```bash
# 1行インストーラー（macOS / Linux、既定はGo版）
curl -fsSL https://raw.githubusercontent.com/sabalang/sabalang/main/install.sh | sh

# Python版（PyPI）を使う場合
pipx install "sabalang[discord]"
saba --version
```

### ソースからVSIXを作成して導入する

```bash
mkdir -p dist
npx --yes @vscode/vsce@^4 package --out dist/sabalang-vscode-0.3.4.vsix
code --install-extension dist/sabalang-vscode-0.3.4.vsix
```

ファイル名には `package.json` の版が入ります。異なる場合は `dist/` に生成された `.vsix` を指定してください。

## ⚙️ 設定とコマンド

### 設定項目

| 設定キー | 型 | 既定値 | スコープ | 説明 |
| --- | --- | --- | --- | --- |
| `sabalang.enableLanguageServer` | `boolean` | `true` | 通常（制限付きモードで制限） | ローカル言語サーバーの有効／無効 |
| `sabalang.serverCommand` | `string` | `"saba"` | `machine` | 言語サーバーと検査の起動コマンド（ワークスペース設定では変更不可） |
| `sabalang.serverArgs` | `string[]` | `["lsp"]` | `machine` | 言語サーバーへ渡す引数配列（ワークスペース設定では変更不可） |

### コマンド

| コマンドID | 表示名 | 用途 |
| --- | --- | --- |
| `sabalang.restartLanguageServer` | `SabaLang: Restart Language Server` | 言語サーバーを停止して再起動 |
| `sabalang.checkCurrentFile` | `SabaLang: Check Current File` | 開いている `.saba` ファイルを保存して `saba check` を実行 |

## 🔐 安全性とプライバシー

| 項目 | 仕組み |
| --- | --- |
| 外部通信・秘密情報 | ローカルの `saba lsp` / `saba check` のみを実行し、外部送信や秘密情報の読み取り・表示は行いません |
| 設定の改ざん防止 | `sabalang.serverCommand` / `sabalang.serverArgs` は `machine` スコープのため、リポジトリ内の `.vscode/settings.json` から上書きできません |
| 制限付きモード | ワークスペース未信頼の間はローカルプロセスを起動せず、ハイライトとスニペットだけを提供します |
| プロセス起動方式 | シェルを経由しない引数配列（`shell: false` / `execFile`）で起動します |
| Windowsでの注意 | `.cmd` / `.bat` のシムではなく、実行ファイル（`.exe`）のパスを `sabalang.serverCommand` に指定してください |

## 🛠️ 開発

| コマンド | 用途 |
| --- | --- |
| `npm test` | 構文チェック（`node --check`）と拡張テスト（文法・スニペット・設定・安全性・制限付きモード動作） |
| `npm run check:links` | Markdown / HTML の相対リンク切れ検査（`scripts/check_links.py`） |
| `npm run check` | 上記テスト・リンク検査・Python補助スクリプトの構文検査を一括実行 |
| `npx --yes @vscode/vsce@^4 package --out "dist/sabalang-vscode-$(node -p \"require('./package.json').version\").vsix"` | CI・Releaseと同じ公式手順でVSIXを作成 |
| `python3 scripts/package_vscode.py` | オフライン環境向けの予備VSIX作成（標準ライブラリのみ） |

VS Codeで開く場合は、同梱の `.vscode/` 設定（推奨拡張・デバッグ起動 `F5`・タスク・書式設定）と `.editorconfig` がそのまま使えます。

## 📚 ドキュメント

| 日本語（正本） | English | 内容 |
| --- | --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | [CONTRIBUTING.en.md](CONTRIBUTING.en.md) | 開発手順・コーディング規約・PRの出し方 |
| [SECURITY.md](SECURITY.md) | [SECURITY.en.md](SECURITY.en.md) | 脆弱性の報告手順・対象範囲 |
| [CHANGELOG.md](CHANGELOG.md) | [CHANGELOG.en.md](CHANGELOG.en.md) | 更新履歴 |
| [docs/release-draft.md](docs/release-draft.md) | [docs/release-draft.en.md](docs/release-draft.en.md) | 次回リリース準備の下書き |
