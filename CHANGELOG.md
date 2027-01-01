# 📝 更新履歴

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

SabaLang VS Code拡張の主な変更を記録します。形式は
Keep a Changelog、版はSemantic Versioningに従います。
日本語版が正本です。

## [Unreleased]

### 変更

- `README.md` / `README.en.md` の `0.3.4` 公開状況表記（誤って「未公開」と残っていた記述）と最新公開本体 `v0.39.4`（1行インストーラー案内含む）の記載を同期した
- `docs/release-draft.md` / `docs/release-draft.en.md` の現行リリースを `v0.3.4` へ更新し、`test/extension.test.js` の文書整合アサーションを実態へ合わせた（ドキュメント同期のみのため拡張版 `0.3.4` の繰り上げは未実施）

## [0.3.4] - 2027-01-01

### 追加

- `test/extension.test.js` に、現行 `package.json` のバージョンに対応する節が `CHANGELOG.md`（および `CHANGELOG.en.md`）に存在し空でないことを確認する検査を追加した（`release.yml` と同じ見出し判定で再発防止）

### 修正

- `v0.3.3` タグ作成時のReleaseワークフロー失敗（`CHANGELOG.md` に `v0.3.3` の節がなくリリースノート生成で停止）に対し、既存 `v0.3.3` タグを書き換えずに `0.3.3`・`0.3.4` の両節を追記してパッチ版を `0.3.4` へ上げた

## [0.3.3] - 2027-01-01

### 追加

- SabaLang本体 `v0.38.0` の組み込み関数220件・`silent`・`global_store` / `guild_store` / `member_store`・Components V2（`layout` 等）・IR v5設定語のシンタックスハイライトを追随させた
- `command_group`・`send-silent`・`layout`・`embed`・`reminder` のスニペットを追加した
- `.vscode/`（推奨拡張・書式設定・デバッグ起動・タスク）、`.github/ISSUE_TEMPLATE/`、`.github/pull_request_template.md` を追加し、Python生成キャッシュを `.gitignore` の対象にした
- `package.json` に `check:links` / `check` スクリプトを追加し、CIでPython補助スクリプトの構文チェックとオフラインVSIX作成チェックも実行するようにした
- `test/extension.test.js` に文法正規表現・重複語・スニペット規約・`.vscode/` JSON・偽vscodeでの制限付きモード／無題ファイル検査を追加した
- 公式 `vsce` とオフライン予備VSIXの両方について、埋め込み `package.json`・VSIX Identity・文法／言語設定／スニペットの参照とJSONを検査するようにした

### 変更

- `README.md`・`README.en.md`・`CONTRIBUTING.md`・`CONTRIBUTING.en.md`・`SECURITY.md`・`SECURITY.en.md`・`docs/release-draft.md` を表形式で読みやすく整理し、Marketplace公開済み状況・`vsce package` 手順へ合わせた
- `src/extension.js` のLSP重大度変換（1〜4）、受信JSON解析エラー保護、多重起動防止、起動エラー時の保留要求解放、無題ファイル検査ガードを改善した
- LSPの `initialize` 応答前に文書通知やcompletion要求を送らず、初期化後に開いている文書を同期するようにした
- `.editorconfig` を本体規約（スペース2／Python 4・79文字以内・LF等）へ統一し、`scripts/*.py`・ワークフロー・`src/extension.js` のコメントと行長を規約にそろえた

### 修正

- `schedule` スニペットをSabaLang本体の構文（`{}` ブロック内に `daily at ... timezone ...` を記述）へ修正した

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
