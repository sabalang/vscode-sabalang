# 📝 更新履歴

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

SabaLang VS Code拡張の主な変更を記録します。形式は
Keep a Changelog、版はSemantic Versioningに従います。
日本語版が正本です。

## [Unreleased]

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

- 音声操作（join_voice・leave_voice・play・speak・
  pause_playback・resume_playback・stop_playback・
  start_recording・stop_recording）と音声系組み込み
  （tts_speakers・transcribe_file・delete_recording）、
  音声イベント（playback_end・recording_end・transcription）の
  ハイライトを追随させた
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
