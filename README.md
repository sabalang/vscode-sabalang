![SabaLang バナー：紺色の波を泳ぐ鯖とチャット吹き出し](assets/sabalang-banner.jpg)

# SabaLang VS Code拡張

![SabaLang の流れ図：書く、確かめる、変換する、動かす](assets/sabalang-flow.jpg)

[日本語](README.md) | [English](README.en.md)

SabaLang（本体: https://github.com/sabalang/sabalang）のVS Code拡張です。シンタックスハイライト・スニペット・補完・診断・整形を提供します。

## 📦 導入

この拡張はまだVS Codeマーケットプレイスへ公開していないため、下記のVSIXから導入してください。

補完・ホバー・診断・整形は、SabaLang本体の言語サーバー
（`saba lsp`）をローカルで起動して使います。Discordへは接続せず、
トークンなどの秘密値は読みも表示もしません。言語サーバーを使うため、
先にSabaLang本体を導入し、`saba --version` が実行できる状態に
してください。ハイライトとスニペットは言語サーバーなしでも
使えます。

作成済みVSIXはこのリポジトリの
[GitHub Release](https://github.com/sabalang/vscode-sabalang/releases)
にも添付します。自分で作る場合は次のとおりです。

```bash
mkdir -p dist
npx --yes @vscode/vsce@^4 package --out dist/sabalang-vscode-0.3.1.vsix
code --install-extension dist/sabalang-vscode-0.3.1.vsix
```

ファイル名には拡張の版が入ります。違う場合は `dist/` に実際に
作られた `.vsix` を指定してください。詳しい機能と設定は
[README.en.md](README.en.md) を見てください。

マーケットプレイスへの公開はGitHub ActionsのTrusted Publishing
（OIDC）で行い、`publish-vscode.yml` ワークフローを手動実行します。
PATは不要で、Marketplace側へのポリシー登録が前提です。

## 💡 開発

```bash
npm test
mkdir -p dist
npx --yes @vscode/vsce@^4 package --out dist/sabalang-vscode-0.3.1.vsix
```

VSIXはCIと同じ公式 `vsce package` で作ります。`scripts/package_vscode.py` はオフライン用の予備経路です。

## 📚 ドキュメント

- [コントリビューション](CONTRIBUTING.md) / [セキュリティ](SECURITY.md)
- [更新履歴](CHANGELOG.md)
- [リリース準備の下書き](docs/release-draft.md)
