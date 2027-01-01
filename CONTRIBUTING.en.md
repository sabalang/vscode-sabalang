# 🤝 Contributing

![SabaLang illustration: mackerel with a speech bubble, audio waveform, and shield](assets/sabalang-docs.jpg)

[日本語](CONTRIBUTING.md) | [English](CONTRIBUTING.en.md)

Thank you for your interest in `sabalang/vscode-sabalang`. The Japanese [CONTRIBUTING.md](CONTRIBUTING.md) is canonical.

## 🐛 Where to Report

| Scope | Destination |
| --- | --- |
| Highlighting, snippets, extension settings/commands, VSIX | [sabalang/vscode-sabalang Issues](https://github.com/sabalang/vscode-sabalang/issues) |
| Language syntax, runtime, `saba lsp`, `saba check` | [sabalang/sabalang Issues](https://github.com/sabalang/sabalang/issues) |
| Security vulnerabilities | [SECURITY.en.md](SECURITY.en.md) (private reporting) |

Include versions (extension, `saba --version`, VS Code), OS, reproduction steps, and expected vs actual behavior. Never paste tokens or other secrets.

## 🛠️ Workflow and Conventions

| Topic | Convention |
| --- | --- |
| Branching | Branch from `main`, keep each PR small and focused |
| Checks | Run `npm run check` (tests, relative link check, Python syntax check) |
| Comments | Single-line emoji-prefixed Japanese comments (e.g., `// 📌 ...`, `# 💡 ...`) |
| Formatting | Follow `.editorconfig` (UTF-8, LF, final newline, 2 spaces; Python 4 spaces / 79 chars) |
| Docs | Japanese files are canonical; English summaries live in `.en.md` |
| Commits | Conventional Commits in English (`feat:`, `fix:`, `docs:`, `chore:`) |
| Safety | Keep `machine` scope, Restricted Mode guards, `shell: false`, and zero runtime dependencies |
