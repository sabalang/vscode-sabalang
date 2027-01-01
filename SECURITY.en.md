# 🔐 Security Policy

![SabaLang illustration: mackerel with a speech bubble, audio waveform, and shield](assets/sabalang-docs.jpg)

[日本語](SECURITY.md) | [English](SECURITY.en.md)

## 📌 Reporting a Vulnerability

| Situation | Channel |
| --- | --- |
| Preferred | GitHub **Security** tab → **Report a vulnerability** (private advisory) |
| If private reporting is unavailable | Open an issue without technical details asking only for a private contact route |

Never include real tokens, API keys, or personal data in reports.

## 🛡️ Scope

| Category | Details |
| --- | --- |
| In scope (`vscode-sabalang`) | Secret leakage, unintended external connections, crashes or code execution from crafted input, bypasses of `machine` scope, Restricted Mode, or `shell: false` |
| Core repository | For language/runtime/`saba lsp` issues, see [sabalang/sabalang SECURITY.en.md](https://github.com/sabalang/sabalang/blob/main/SECURITY.en.md) |

## ⏱️ Response

This is a small personal project, so responses may take time. Fixes are included in the next release where possible.
