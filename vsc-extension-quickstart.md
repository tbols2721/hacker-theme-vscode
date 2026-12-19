# Building and checking Electric

## Run from source

Open the repository root in VS Code and press **F5**. In the new window, run **Preferences: Color Theme** and select **Pro Hacker Theme Electric**. Open the [examples](examples) as source files.

The [Electric theme](themes/Electric-color-theme.json) includes the [upstream theme](themes/Hacker%20Theme-color-theme.json). Keep the base file in the package. Edit Electric's `colors` for editor UI, `tokenColors` for TextMate rules and `semanticTokenColors` for Python symbols. The [extension manifest](package.json) registers the theme and both [grammars](syntaxes).

## Build a local VSIX

With Node.js 24 and npm, run the following from the repository root. The packager is a build tool. The extension has no runtime dependencies.

```sh
npx --yes @vscode/vsce@4.1.1 package --no-dependencies --skip-license --githubBranch master
```

The source tree has no license file. The command skips that packaging check for the local build.

## Install

Run **Extensions: Install from VSIX...** and choose `pro-hacker-theme-electric-0.1.0.vsix`. Alternatively, use the VS Code Insiders CLI.

```sh
code-insiders --install-extension ./pro-hacker-theme-electric-0.1.0.vsix
```

Use `code` for stable VS Code. Select **Pro Hacker Theme Electric** in **Preferences: Color Theme**.

## Check the colors

1. Compare the seven [examples and PDF guides](README.md#examples-and-color-guides). Check the language mode in the status bar if a file looks like plain text.
2. In Python, compare `score` in the function signature and body with Pylance active. Check `=` against `==` and compare the two uses of `in`.
3. Select a block containing magenta operators. The selection should be dark navy. For a closer look, run **Developer: Inspect Editor Tokens and Scopes** on the selected token.
4. Check nested JSON keys, YAML anchors and Markdown code fences. Open the TOML and Jinja examples with only the bundled grammars enabled.

A user or workspace override can change the result. Check `editor.tokenColorCustomizations`, `editor.semanticTokenColorCustomizations`, `editor.semanticHighlighting.enabled` and `workbench.colorCustomizations` if your colors differ. Rules scoped to `[Pro Hacker Theme]` apply only to the original theme.
