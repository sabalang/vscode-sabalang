# 🤝 コントリビューション

![SabaLang 説明画像：鯖と吹き出し・音声波形・盾](assets/sabalang-docs.jpg)

[日本語](CONTRIBUTING.md) | [English](CONTRIBUTING.en.md)

SabaLang VS Code拡張への関心をありがとうございます。日本語版が正本です。

## 🐛 不具合・提案の報告先

| 内容 | 報告先 |
| --- | --- |
| ハイライト・スニペット・VS Code設定・拡張コマンド・VSIX | [sabalang/vscode-sabalang Issues](https://github.com/sabalang/vscode-sabalang/issues) |
| 構文・実行系・言語サーバー（`saba lsp`）・`saba check` 本体 | [sabalang/sabalang Issues](https://github.com/sabalang/sabalang/issues) |
| 脆弱性・秘密情報漏洩・任意コード実行のおそれ | [SECURITY.md](SECURITY.md)（非公開報告） |

報告時は「拡張版・SabaLang本体版・VS Code版・OS・再現手順・期待値と実際値」を添えてください。トークンや個人情報などの秘密値は貼らないでください。

## 🛠️ 変更のしかた

1. `main` から作業ブランチを切ります（例: `feat/...`、`fix/...`、`docs/...`、`chore/...`）。
2. 変更は1イシュー1話題に絞り、挙動や構文定義を変える場合はテストも追加・更新します。
3. 下の検証コマンドをローカルで実行し、CI（必須チェック `check`）が通ることを確認します。
4. PRテンプレートに沿って「何を変えたか・なぜ変えたか・検証結果」を記載して提出します。

### 検証コマンド

| コマンド | 内容 |
| --- | --- |
| `npm test` | `node --check src/extension.js` と `test/extension.test.js`（文法・スニペット・安全性・制限付きモード） |
| `npm run check:links` | Markdown / HTML の相対リンク切れ検査（`scripts/check_links.py`） |
| `npm run check` | 上記2つとPython補助スクリプトの構文チェックを一括実行 |

## 📐 コーディング規約

| 項目 | 規約 |
| --- | --- |
| コメント形式 | 絵文字付き1行形式の日本語（例: `// 📌 見出し`、`// 💡 補足`、`// 🔐 安全`、`# 📌 見出し`） |
| インデント・改行 | UTF-8、LF、末尾改行あり、末尾空白削除。既定はスペース2つ（Pythonは4つ、Markdownは末尾空白維持） |
| 行長（Python） | 79文字以内（`.editorconfig` 準拠） |
| ドキュメント正本 | 日本語版を正本とし、英語要約を `.en.md` に置く |
| コミットメッセージ | 英語の Conventional Commits 形式（例: `feat:`、`fix:`、`docs:`、`chore:`） |
| 安全性 | `sabalang.serverCommand` / `sabalang.serverArgs` は `machine` スコープ、制限付きモードではローカルプロセスを起動しない、`shell: false` / `execFile` を維持 |
| 依存関係 | 拡張本体はゼロ依存を維持し、`vsce` はCI・手動パッケージ時のみ `npx` で実行する |

## ✅ PR前チェックリスト

| 確認項目 | 基準 |
| --- | --- |
| テスト・リンク・構文 | `npm run check` が成功している |
| コメント | 追加・変更箇所が絵文字付き1行日本語コメントになっている |
| ドキュメント | 機能・設定・手順が変わった場合は `README.md` / `CHANGELOG.md`（必要に応じて英語版も）を更新した |
| 秘密情報 | トークン・認証情報・個人情報を含めていない |
