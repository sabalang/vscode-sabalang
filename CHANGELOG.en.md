# 📝 Changelog

[日本語](CHANGELOG.md) | [English](CHANGELOG.en.md)

The Japanese [CHANGELOG.md](CHANGELOG.md) is canonical for the SabaLang VS Code extension; this file is a summary. The format follows Keep a Changelog and Semantic Versioning.

## [Unreleased]

- Synced `README.md` / `README.en.md` to reflect published extension `0.3.4` and latest published core `v0.39.4` (including the one-line installer example).
- Updated `docs/release-draft.md` / `docs/release-draft.en.md` current release to `v0.3.4` and aligned doc assertions in `test/extension.test.js` (docs/test sync only; no extension version bump from `0.3.4`).

## [0.3.4] - 2027-01-01

- Added a check in `test/extension.test.js` verifying that both `CHANGELOG.md` and `CHANGELOG.en.md` contain a non-empty section matching the current `package.json` version (using the same heading rule as `release.yml`).
- Fixed the `v0.3.3` Release workflow failure caused by the missing `0.3.3` changelog section by adding both `0.3.3` and `0.3.4` sections and bumping the patch version to `0.3.4` without rewriting the `v0.3.3` tag.

## [0.3.3] - 2027-01-01

- Synced TextMate highlighting with SabaLang core `v0.38.0` (220 built-ins, `silent`, store keywords, Components V2 `layout`, IR v5 bot settings) and added snippets (`command_group`, `send-silent`, `layout`, `embed`, `reminder`).
- Fixed the `schedule` snippet to match SabaLang core syntax (`daily at ... timezone ...` inside the `{}` block).
- Improved `src/extension.js` (LSP severity mapping 1–4, JSON parse guard, duplicate-start guard, pending rejection on spawn error, untitled-file check guard, and gating document notifications/requests until LSP initialization completes).
- Added `.vscode/` developer setup, GitHub Issue/PR templates, Python cache ignores, `check:links` / `check` npm scripts, expanded tests, and CI Python helper checks.
- Added verification of official and offline VSIX contents, embedded package metadata, VSIX identity, and referenced grammar, language-configuration, and snippets JSON.
- Aligned `.editorconfig`, Python line lengths (≤ 79 chars), and single-line emoji-prefixed Japanese comments with repository conventions.
- Redesigned README, CONTRIBUTING, SECURITY, and release draft docs with structured tables and updated Marketplace/packaging instructions.

## [0.3.2] - 2026-12-31

- Scoped `sabalang.serverCommand` and `sabalang.serverArgs` to `machine`, blocked local server launch in Restricted Mode until trusted, and switched process launches to argument arrays (`shell: false`).
- Updated README installation guidance for VS Code Marketplace publication (`i-mabu.sabalang`).

## [0.3.1] - 2026-12-31

- Added explanatory illustrations, flow diagrams, and README banner image.
- Standardized on Japanese-canonical documentation (README, CONTRIBUTING, SECURITY, CHANGELOG, release draft) with English summaries in `.en.md` files.
- Switched VSIX packaging to official `vsce package` and Marketplace publishing to Trusted Publishing (OIDC).
- Updated CI/release workflows (Node.js 24, Python 3.13) and added relative-link checking.
