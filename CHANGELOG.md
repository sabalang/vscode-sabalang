# 📝 更新履歴

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

SabaLang VS Code拡張の主な変更を記録します。形式は
Keep a Changelog、版はSemantic Versioningに従います。
日本語版が正本です。

## [Unreleased]

## [0.3.2] - 2026-12-31

### 変更

- 言語サーバーの起動コマンドと引数の設定をmachineスコープにし、
  ワークスペース設定では変更できないようにした
- 制限付きモード（ワークスペース未信頼）では言語サーバーを
  起動しないようにし、信頼付与後に起動するようにした
- 言語サーバーと検査コマンドの起動をシェル経由から引数配列方式へ
  変えた。Windowsでは実行ファイル（`.exe`）のパス指定が必要
- READMEの導入案内をマーケットプレイス検索導入へ合わせ、
  説明文とキーワードを見直した

## [0.3.1] - 2026-12-31

- docs・CONTRIBUTING・SECURITY等へ説明画像と流れ図を追加しました。
- READMEへ生成バナー画像を追加しました。

### 変更

- 版を0.3.1へ上げ、タグ付けとGitHub Releaseを行った
- READMEを日本語正本に統一し、導入案内を実態へ合わせた（マーケットプレイス未公開のためVSIX導入を正とし、検索導入の案内をやめた）
- VSIX作成をCI・Releaseと同じ公式 `vsce package` へそろえた（手書きマニフェストのスクリプトはオフライン予備として明記）
- マーケットプレイス向けメタデータを改善し、公開をPAT方式からGitHub Actions Trusted Publishing（OIDC）方式へ切り替えた
- CI・公開・リリースのワークフローをNode.js 24・Python 3.13へ更新し、相対リンク検査を追加した。Dependabotは週次・グループ化・上限3件にそろえた

### 追加

- タグpushでVSIXとSHA256SUMSをGitHub Releaseへ添付するリリースワークフローを追加した
- CONTRIBUTING・SECURITY（日本語正本・英語版）と、リリース準備の下書き（`docs/release-draft.md`）を追加した

## 0.3.0

- 音声操作と音声系組み込み、音声イベントのハイライトを
  追随させた
- 言語サーバーはSabaLang本体v0.37.0の `saba lsp` を使う

## 0.2.0

- IR v5ホスト境界（env・http・leave_guild・session・招待追跡・
  添付等）のハイライトとスニペットを追随させた
- 言語サーバーはSabaLang本体v0.36.0の `saba lsp` を使う

## 0.1.0

- 初版。シンタックスハイライト、スニペット、補完、ホバー、診断、
  フォーマッタ、ドキュメントシンボルを用意した
- 言語サーバーはSabaLang本体の `saba lsp` を使う。依存パッケージは
  なし
- VSIXは `scripts/package_vscode.py` で作る。マーケットプレイスへは
  未公開
