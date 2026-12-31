# 📝 更新履歴

## [Unreleased]

- READMEのVSIX作成手順をCI・Releaseと同じ公式 `vsce package` へ
  そろえた（手書きマニフェストのスクリプトはオフライン予備として明記）
- READMEの導入案内を実態へ合わせた（マーケットプレイス未公開のため
  VSIX導入を正とし、検索導入の案内をやめた）
- Dependabotを他リポジトリと同じ形（週次・グループ化・上限3件）にそろえた
- VSIX生成を公式 `vsce package` へ切り替えた（手書きマニフェスト
  ではマーケットプレイス上で非公開扱いになり検索に出ないため）

- マーケットプレイス向けメタデータを改善した（英語の説明文、
  Q&Aリンク、README冒頭の英語説明と導入案内、ローカル言語
  サーバーのみでDiscord接続・秘密値の読み取りをしない旨の明記）
- マーケットプレイス公開をPAT方式からGitHub Actions Trusted
  Publishing（OIDC）方式へ切り替えた（PAT・Secrets不要、
  Marketplace側のポリシー登録が前提）

- READMEのVSIX導入コマンドを現行版のファイル名へ修正した
- タグpushでVSIXとSHA256SUMSをGitHub Releaseへ添付する
  リリースワークフローを追加した

- 本体リポジトリのドキュメント日本語正本化に合わせ、参照リンクを新ファイル名（日本語正本・英語版 `.en.md`）へ更新した

### Changed

- 📌 READMEを日本語正本に統一した（日本語を `README.md`、英語を `README.en.md` とし、相互リンクと参照を更新）。

- VSIX生成を公式 `vsce package` へ切り替えた（手書きマニフェスト
  ではマーケットプレイス上で非公開扱いになり検索に出ないため）

- マーケットプレイス向けメタデータを改善した（英語の説明文、
  Q&Aリンク、README冒頭の英語説明と導入案内、ローカル言語
  サーバーのみでDiscord接続・秘密値の読み取りをしない旨の明記）
- マーケットプレイス公開をPAT方式からGitHub Actions Trusted
  Publishing（OIDC）方式へ切り替えた（PAT・Secrets不要、
  Marketplace側のポリシー登録が前提）

- READMEのVSIX導入コマンドを現行版のファイル名へ修正した
- タグpushでVSIXとSHA256SUMSをGitHub Releaseへ添付する
  リリースワークフローを追加した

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
