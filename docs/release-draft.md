# 📌 リリース準備の下書き

[日本語](release-draft.md) | [English](release-draft.en.md)

SabaLang VS Code拡張の次回リリース準備の下書きです。日本語版が正本です。この下書き自体は公開物ではありません。タグ付け・GitHub Release・Marketplace公開は承認後に別途行います。

| 項目 | 内容 |
| --- | --- |
| 現行リリース | `v0.3.2`（GitHub Release作成済み・VS Code Marketplace `i-mabu.sabalang` 公開済み） |
| 次回候補（未公開） | `v0.3.4`（`v0.3.3` はCHANGELOG節不足でRelease未作成のため非破壊でパッチ繰り上げ・検査追加） |
| 変更一覧の正本 | [CHANGELOG.md](../CHANGELOG.md)（`[0.3.4]`・`[0.3.3]`） |
| 公開方式 | タグ `v*` pushで `release.yml` がGitHub Releaseを作成。Marketplace公開は `publish-vscode.yml`（OIDC Trusted Publishing）を手動実行 |

## ✅ 公開前チェック

| 状態 | 確認項目 |
| --- | --- |
| [ ] | `CHANGELOG.md`（および `CHANGELOG.en.md`）の `[Unreleased]` を対象版・日付の節へ移し、空の `[Unreleased]` を残す |
| [ ] | 版表記（`package.json`・`README.md`・`README.en.md` のVSIX例・タグ）が一致している |
| [ ] | `npm run check`・`vsce package`・`scripts/package_vscode.py` が成功している |
| [ ] | リリースノート本文をCHANGELOGから起こし、検証結果と成果物・`SHA256SUMS` を明記する |
| [ ] | 公開順序（SabaLang本体 → VS Code拡張）と承認状況を確認する |

## 📝 リリースノート下書き（Misskey形式）

### Note

- Enhance: SabaLang VS Code拡張の更新です。先にSabaLang本体を導入し、`saba --version` が動く状態にしてください
- Enhance: VS Code Marketplace（`i-mabu.sabalang`）およびGitHub ReleaseのVSIXから導入できます

### General

- Enhance: SabaLang本体 `v0.38.0` の構文・組み込み関数追随、開発環境整備、LSP接続の安定化、ドキュメント表形式化を含みます

### Verification

- Enhance: テスト・リンク検査・VSIX作成・`SHA256SUMS` の検証結果を公開時にここへ記録します

### Assets

- Enhance: `sabalang-vscode-<版>.vsix` と `SHA256SUMS` を公開時にここへ記録します
