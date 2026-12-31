![SabaLang banner: a mackerel swimming through navy digital waves with chat bubbles](assets/sabalang-banner.jpg)

# SabaLang for VS Code

![SabaLang illustration: mackerel with a speech bubble, audio waveform, and shield](assets/sabalang-docs.jpg)

[日本語](README.md) | [English](README.en.md)

Syntax highlighting, snippets, completion, hover, diagnostics,
formatting, and document symbols for
[SabaLang](https://sabalang.vercel.app) (`.saba`), a
beginner-friendly programming language for building Discord bots
with built-in safety mechanisms.

## Features

- Syntax highlighting for declarations, statements, strings,
  interpolation, comments, and numbers
- Snippets for bot declarations, commands, events, stores,
  schedules, buttons, modals, try-catch blocks, and functions
- Completion for declarations, statements, built-ins, events,
  intents, option types, and permissions
- Hover documentation with explanations and examples
- Diagnostics shown in the editor as you type
- Formatter for indentation, trailing whitespace, blank lines, and
  the final newline
- Document symbols listing the declarations in a file
- Commands to check the current file (`saba check`) and to restart
  the language server

## Install

Install it from the Visual Studio Code Marketplace by searching for
"SabaLang", or from a VSIX file attached to this repository's
GitHub Releases (see below).

Completion, hover, diagnostics, and formatting use the language
server built into SabaLang. Install SabaLang first so that
`saba --version` works:

```bash
pipx install "sabalang[discord]"
saba --version
```

See [Getting started](https://github.com/sabalang/sabalang/blob/main/GETTING_STARTED.en.md)
for details. Syntax highlighting and snippets work without the
language server.

## Privacy and safety

The extension only starts the local `saba lsp` language server
command on your machine. It does not connect to external services,
and it never reads or displays secrets. Diagnostics run locally in
the editor.

The server command and arguments (`sabalang.serverCommand` /
`sabalang.serverArgs`) are machine-scoped settings, so workspace
`.vscode/settings.json` files cannot change them. In restricted
mode (untrusted workspace) the language server is not started;
highlighting and snippets still work. The server is started with an
argument array, without a shell. On Windows, point
`sabalang.serverCommand` at the executable (`.exe`) rather than a
`.cmd` / `.bat` shim.

## Settings

| Setting | Default | Description |
|---|---|---|
| `sabalang.enableLanguageServer` | `true` | Use the language server. Highlighting and snippets work even when disabled |
| `sabalang.serverCommand` | `saba` | Command used to start the language server (machine scope) |
| `sabalang.serverArgs` | `["lsp"]` | Arguments passed to the language server (machine scope) |

If `saba` is not on your `PATH`, point `sabalang.serverCommand` at
the executable.

## Installing from a VSIX file

Prebuilt VSIX files are attached to this repository's
[GitHub Releases](https://github.com/sabalang/vscode-sabalang/releases).
You can also build one from the repository:

```bash
mkdir -p dist
npx --yes @vscode/vsce@^4 package --out dist/sabalang-vscode-0.3.2.vsix
code --install-extension dist/sabalang-vscode-0.3.2.vsix
```

The file name contains the extension version; if it differs, use the
`.vsix` file actually created under `dist/`.

## Development

```bash
npm test
```

There are no dependencies. The VSIX is built by
`scripts/package_vscode.py` using only the Python standard library.
Marketplace publishing uses GitHub Actions Trusted Publishing
(OIDC) via the `publish-vscode.yml` workflow.

## Support

Questions and bug reports are welcome in
[GitHub Issues](https://github.com/sabalang/vscode-sabalang/issues).
Please do not paste secrets into issues.

## License

MIT License ([LICENSE](LICENSE)).


---

## 日本語

日本語の説明は正本の [README.md](README.md) を見てください。

## 📚 Documentation

- [Contributing](CONTRIBUTING.en.md) / [Security](SECURITY.en.md)
- [Changelog](CHANGELOG.en.md)
- [Release preparation draft](docs/release-draft.en.md)
