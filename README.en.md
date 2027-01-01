![SabaLang banner: a mackerel swimming through navy digital waves with chat bubbles](assets/sabalang-banner.jpg)

# SabaLang for VS Code

![SabaLang illustration: mackerel with a speech bubble, audio waveform, and shield](assets/sabalang-docs.jpg)

[日本語](README.md) | [English](README.en.md)

Syntax highlighting, snippets, completion, hover, diagnostics, formatting, and document symbols for [SabaLang](https://sabalang.vercel.app) ([core repository](https://github.com/sabalang/sabalang), `.saba`, Marketplace ID: `i-mabu.sabalang`). The Japanese [README.md](README.md) is canonical.

> **Published release**: Extension package `0.3.4` (published on [GitHub Releases](https://github.com/sabalang/vscode-sabalang/releases/tag/v0.3.4) and VS Code Marketplace `i-mabu.sabalang`). Grammar definitions (220 built-ins, reserved words, `layout`, `silent`, etc.) are verified against core `v0.38.0` and work with latest published core `v0.39.2` (see [CHANGELOG.md](CHANGELOG.md)).

## ✨ Features

| Feature | Description | Requires `saba lsp` | Restricted Mode |
| --- | --- | --- | --- |
| Syntax highlighting | Declarations, statements, 220 built-ins, string interpolation, comments, numbers, voice, IR v5, and Components V2 | No | Available |
| Snippets | `bot`, `command`, `command_group`, `on`, `store`, `schedule`, `reminder`, `modal`, `buttons`, `embed`, `layout`, `send-silent`, `try`, `fn`, IR v5 | No | Available |
| Completion | Declarations, statements, built-ins, events, intents, option types, and permissions | Yes | Disabled |
| Hover | Explanations and short code examples | Yes | Disabled |
| Diagnostics | Live syntax and definition errors/warnings | Yes | Disabled |
| Formatter | Indentation, trailing whitespace, blank lines, and final newline | Yes | Disabled |
| Document symbols | Outline listing of declarations in a file | Yes | Disabled |
| Check command | Run `saba check` on the current `.saba` file | Requires `saba` CLI | Disabled |

## 📦 Install

| Method | Steps | Best for |
| --- | --- | --- |
| VS Code Marketplace | Search for `SabaLang` (`i-mabu.sabalang`) in the Extensions view ([Marketplace page](https://marketplace.visualstudio.com/items?itemName=i-mabu.sabalang)) | Everyday use and automatic updates |
| GitHub Release VSIX | Download `.vsix` from [Releases](https://github.com/sabalang/vscode-sabalang/releases) and run `code --install-extension <file>` | Pinning a version or offline installs |
| Build from source | Package with official `vsce package` below and install the generated `.vsix` | Local development and testing |

### Prerequisite (for language server features)

Install SabaLang core (latest published [`v0.39.2`](https://github.com/sabalang/sabalang/releases/tag/v0.39.2)) so that `saba --version` works. Syntax highlighting and snippets work without it.

```bash
# One-line installer (macOS / Linux, Go runtime by default)
curl -fsSL https://raw.githubusercontent.com/sabalang/sabalang/main/install.sh | sh

# Or Python runtime (PyPI)
pipx install "sabalang[discord]"
saba --version
```

### Build and install a VSIX from source

```bash
mkdir -p dist
npx --yes @vscode/vsce@^4 package --out dist/sabalang-vscode-0.3.4.vsix
code --install-extension dist/sabalang-vscode-0.3.4.vsix
```

The file name uses the version from `package.json`. If it differs, pass the `.vsix` created under `dist/`.

## ⚙️ Settings and Commands

### Settings

| Setting | Type | Default | Scope | Description |
| --- | --- | --- | --- | --- |
| `sabalang.enableLanguageServer` | `boolean` | `true` | Standard (restricted in untrusted mode) | Enable or disable the local language server |
| `sabalang.serverCommand` | `string` | `"saba"` | `machine` | Command used to start the language server and file check (cannot be overridden by workspace settings) |
| `sabalang.serverArgs` | `string[]` | `["lsp"]` | `machine` | Arguments passed to the language server (cannot be overridden by workspace settings) |

### Commands

| Command ID | Title | Purpose |
| --- | --- | --- |
| `sabalang.restartLanguageServer` | `SabaLang: Restart Language Server` | Stop and restart the language server |
| `sabalang.checkCurrentFile` | `SabaLang: Check Current File` | Save the active `.saba` file and run `saba check` |

## 🔐 Privacy and Safety

| Area | How it works |
| --- | --- |
| Local-only execution | Only starts local `saba lsp` / `saba check`; no external connections and no secret reading or display |
| Machine-scoped settings | `sabalang.serverCommand` / `sabalang.serverArgs` cannot be overridden by repository `.vscode/settings.json` files |
| Restricted Mode | Local processes are not launched until the workspace is trusted; highlighting and snippets keep working |
| No shell execution | Uses argument arrays (`shell: false` / `execFile`) without invoking a shell |
| Windows note | Point `sabalang.serverCommand` at the executable (`.exe`), not a `.cmd` / `.bat` shim |

## 🛠️ Development

| Command | Purpose |
| --- | --- |
| `npm test` | Syntax check (`node --check`) and extension tests (grammar, snippets, config, safety, restricted mode) |
| `npm run check:links` | Check relative links in Markdown and HTML (`scripts/check_links.py`) |
| `npm run check` | Run tests, link check, and Python helper syntax check |
| `npx --yes @vscode/vsce@^4 package --out "dist/sabalang-vscode-$(node -p \"require('./package.json').version\").vsix"` | Build the VSIX with the official tool used by CI and Releases |
| `python3 scripts/package_vscode.py` | Offline fallback VSIX builder using only the Python standard library |

Marketplace publishing uses GitHub Actions Trusted Publishing (OIDC) via `publish-vscode.yml`. Open the repository in VS Code to use the bundled `.vscode/` setup (recommended extensions, `F5` launch, tasks, and formatting) and `.editorconfig`.

## 📚 Documentation

| Japanese (Canonical) | English | Topic |
| --- | --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | [CONTRIBUTING.en.md](CONTRIBUTING.en.md) | Development workflow, coding conventions, and PR guide |
| [SECURITY.md](SECURITY.md) | [SECURITY.en.md](SECURITY.en.md) | Vulnerability reporting and scope |
| [CHANGELOG.md](CHANGELOG.md) | [CHANGELOG.en.md](CHANGELOG.en.md) | Change history |
| [docs/release-draft.md](docs/release-draft.md) | [docs/release-draft.en.md](docs/release-draft.en.md) | Draft notes for the next release |

## License

MIT License ([LICENSE](LICENSE)).
