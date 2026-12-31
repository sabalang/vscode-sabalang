![SabaLang バナー：紺色の波を泳ぐ鯖とチャット吹き出し](assets/sabalang-banner.jpg)

# SabaLang VS Code拡張

![SabaLang の流れ図：書く、確かめる、変換する、動かす](assets/sabalang-flow.jpg)

[日本語](README.md) | [English](README.en.md)

SabaLang（本体: https://github.com/sabalang/sabalang）のVS Code拡張です。シンタックスハイライト・スニペット・補完・診断・整形を提供します。

## 📦 導入

VS Codeの拡張機能ビューで「SabaLang」を検索して導入してください。
作成済みVSIXはこのリポジトリの
[GitHub Release](https://github.com/sabalang/vscode-sabalang/releases)
にも添付します。

補完・ホバー・診断・整形は、SabaLang本体の言語サーバー
（`saba lsp`）をローカルで起動して使います。外部サービスへは接続せず、
秘密値は読みも表示もしません。言語サーバーを使うため、
先にSabaLang本体を導入し、`saba --version` が実行できる状態に
してください。ハイライトとスニペットは言語サーバーなしでも
使えます。

自分でVSIXを作る場合は次のとおりです。

```bash
mkdir -p dist
npx --yes @vscode/vsce@^4 package --out dist/sabalang-vscode-0.3.2.vsix
code --install-extension dist/sabalang-vscode-0.3.2.vsix
```

ファイル名には拡張の版が入ります。違う場合は `dist/` に実際に
作られた `.vsix` を指定してください。詳しい機能と設定は
[README.en.md](README.en.md) を見てください。

## 🔐 安全性

言語サーバーの起動コマンドと引数（`sabalang.serverCommand` /
`sabalang.serverArgs`）はmachineスコープの設定で、ワークスペース側の
`.vscode/settings.json` では変更できません。制限付きモード
（ワークスペース未信頼）では言語サーバーを起動せず、ハイライトと
スニペットだけが使えます。起動はシェルを経由しない引数配列方式です。
Windowsでは `.cmd` / `.bat` のシムではなく、実行ファイル（`.exe`）の
パスを `sabalang.serverCommand` へ指定してください。

## 💡 開発

```bash
npm test
mkdir -p dist
npx --yes @vscode/vsce@^4 package --out dist/sabalang-vscode-0.3.2.vsix
```

VSIXはCIと同じ公式 `vsce package` で作ります。`scripts/package_vscode.py` はオフライン用の予備経路です。

## 📚 ドキュメント

- [コントリビューション](CONTRIBUTING.md) / [セキュリティ](SECURITY.md)
- [更新履歴](CHANGELOG.md)
- [リリース準備の下書き](docs/release-draft.md)
