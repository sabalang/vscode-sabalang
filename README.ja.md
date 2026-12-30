# 🐟 SabaLang VS Code拡張

[English](README.md) | [日本語](README.ja.md)

SabaLang（本体: https://github.com/sabalang/sabalang）のVS Code拡張です。シンタックスハイライト・スニペット・補完・診断・整形を提供します。

## 💡 開発

```bash
npm test
python3 scripts/package_vscode.py
```

## 📦 導入

先にSabaLang本体を導入し、`saba --version` が実行できる状態に
してください。この拡張は現時点ではVS Codeマーケットプレイスへ
公開していないため、VSIXから導入します。作成済みVSIXはこの
リポジトリのGitHub Releaseにも添付します。マーケットプレイスへの
公開はGitHub ActionsのTrusted Publishing（OIDC）で行い、
`publish-vscode.yml` ワークフローを手動実行します。PATは不要で、
Marketplace側へのポリシー登録が前提です。

```bash
python3 scripts/package_vscode.py
code --install-extension dist/sabalang-vscode-0.3.0.vsix
```

ファイル名には拡張の版が入ります。違う場合は `dist/` に実際に
作られた `.vsix` を指定してください。詳しい機能と設定は
[README.md](README.md) を見てください。
