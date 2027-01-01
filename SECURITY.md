# 🔐 セキュリティポリシー

![SabaLang 説明画像：鯖と吹き出し・音声波形・盾](assets/sabalang-docs.jpg)

[日本語](SECURITY.md) | [English](SECURITY.en.md)

## 📌 脆弱性の報告手順

| 状況 | 連絡方法 |
| --- | --- |
| 通常の報告（推奨） | GitHubリポジトリの **Security** タブ → **Report a vulnerability**（非公開報告） |
| 非公開報告が使えない場合 | 詳細を書かず、非公開の連絡手段だけを尋ねるIssueを作成する |

公開Issueには再現コードや秘密値（トークン・APIキー・個人情報）を含めないでください。

## 🛡️ 対象範囲

| 区分 | 内容 |
| --- | --- |
| 対象（このリポジトリ） | 秘密値の漏洩、意図しない外部送信・接続、細工した入力によるクラッシュや任意コード実行、`machine` スコープ／制限付きモード／`shell: false` 保護の回避 |
| 本体側で報告する内容 | SabaLang言語本体・`saba lsp`・実行系の脆弱性は [sabalang/sabalang の SECURITY.md](https://github.com/sabalang/sabalang/blob/main/SECURITY.md) を参照 |

## ⏱️ 対応方針

小さな個人プロジェクトのため、確認・回答まで時間がかかる場合があります。修正は可能な範囲で次回のリリースへ含めます。
