# Building and checking Electric

## Preview from source

Open the repository in VS Code or Insiders and press **F5**. In the Extension Development Host, choose **Preferences → Color Theme → Pro Hacker Theme Electric**. Open an example file to check the highlighting. The generated theme is committed, so previews work without installing build tools.

## Build a portable VSIX

Use Node.js 24 and npm from the repository root.

```sh
npm ci --ignore-scripts
npm run package
```

The package command rebuilds the theme and PDF guides, runs the tests and produces `pro-hacker-theme-electric-0.2.0.vsix`. The build skips the VSCE license-file check because the source tree has no license file. All npm dependencies are development tools. The extension contributes data only and needs no Node.js installation to run.

## Install

Select **Extensions: Install from VSIX...** in the Command Palette, or run one of these commands in the folder containing the VSIX.

```sh
code --install-extension ./pro-hacker-theme-electric-0.2.0.vsix
code-insiders --install-extension ./pro-hacker-theme-electric-0.2.0.vsix
```

Choose **Pro Hacker Theme Electric** in **Preferences: Color Theme**. Use **Developer: Reload Window** if an existing window still shows the previous palette.

## Change the palette

1. Edit the palette or rules in [src/theme.mjs](src/theme.mjs). Keep the included [base theme](themes/Hacker%20Theme-color-theme.json) in the extension.
2. Edit [guide examples and notes](src/guides.mjs) when changing a color's meaning. The build uses TextMate to highlight the examples. Python module colors in the guide also reflect the Pylance rule.
3. Run `npm run build` and `npm test`. Commit the generated [Electric theme](themes/Electric-color-theme.json) and [guides](docs/) with the source changes.
4. Use **Developer: Inspect Editor Tokens and Scopes** on a sample if a color differs from the guide. Check language mode, installed grammars, semantic highlighting and any user or workspace overrides.

GitHub Actions checks the generated files and uploads the VSIX as a build artifact. It does not publish to the Marketplace.
