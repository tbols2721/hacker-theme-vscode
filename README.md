# Pro Hacker Theme Electric

A green-on-black theme for VS Code and VS Code Insiders. Electric cyan picks out function calls and configuration keys. Magenta marks comparisons, shell pipes, and template delimiters. A dark navy selection keeps the syntax colors visible when you select a block.

![Python, shell, TOML and Jinja examples in the Electric palette](assets/electric-preview.png)

## Try the theme

Open this repository in VS Code and press **F5**. In the Extension Development Host, run **Preferences: Color Theme** and choose **Pro Hacker Theme Electric**. Open a file from the examples below to see the colors.

For a persistent installation, follow the [VSIX build and install steps](vsc-extension-quickstart.md). The fork has its own extension ID, `tbols2721.pro-hacker-theme-electric`, so you can keep the original theme installed. The older `pro-hacker-theme-0.0.1.vsix` in the repository predates Electric.

## Examples and color guides

Each one-page guide pairs color swatches and hex values with highlighted examples. The source files let you compare the guide with your editor.

| Language | Example | Guide | Look for |
| --- | --- | --- | --- |
| Python | [python_colors.py](examples/python_colors.py) | [PDF](docs/python-color-cheat-sheet.pdf) | Blue assignment, magenta comparison, orange `self` and `cls` |
| Shell | [shell-colors.sh](examples/shell-colors.sh) | [PDF](docs/shell-color-cheat-sheet.pdf) | Cyan commands, lime options and magenta pipes |
| Markdown | [markdown-colors.md](examples/markdown-colors.md) | [PDF](docs/markdown-color-cheat-sheet.pdf) | Heading levels, inline code, links and fenced blocks |
| YAML and Compose | [yaml-colors.yaml](examples/yaml-colors.yaml) | [PDF](docs/yaml-color-cheat-sheet.pdf) | Cyan keys, green anchors and mint strings |
| JSON | [json-colors.json](examples/json-colors.json) | [PDF](docs/json-color-cheat-sheet.pdf) | Nested keys, numbers, booleans and null |
| TOML | [toml-colors.toml](examples/toml-colors.toml) | [PDF](docs/toml-color-cheat-sheet.pdf) | Violet table headers, blue assignments and sky-blue dates |
| Jinja | [jinja-colors.jinja](examples/jinja-colors.jinja) | [PDF](docs/jinja-color-cheat-sheet.pdf) | Filters, tests, variable references and whitespace controls |

## How highlighting works

- **Python** uses semantic highlighting when a provider such as Pylance is available. It can follow a parameter from its declaration to its uses. Pylance groups built-in exceptions with other built-in classes, so both appear coral outside type hints. Without a provider, the editor uses syntax rules.
- **Markdown** colors apply in the source editor. The preview has separate styles. Write `## Terminal` for a second-level heading. A plain label like `Terminal` keeps the base green.
- **JSON** rules also cover JSON with Comments and JSON Lines. JSONC comments appear in muted sage.
- **TOML and Jinja** use the included TextMate grammars for `.toml`, `.jinja`, `.jinja2` and `.j2`. These provide syntax coloring only. They don't execute templates or validate configurations. The extension contains no runtime code.

The palette lives in the extension. No personal settings file is needed. If you already use the separate **TOML and Jinja Syntax** helper, Electric includes the same grammars. You can disable that helper while using Electric to avoid duplicate registrations.

## Credits

Based on [Pro Hacker Theme](https://github.com/cammarb/hacker-theme-vscode) by Camila Martínez Bedoya ([Instagram](https://www.instagram.com/cam.codes) · [LinkedIn](https://www.linkedin.com/in/camila-martinez-5b43011a2/)). The [original Marketplace listing](https://marketplace.visualstudio.com/items?itemName=CamilaMartinezBedoya.pro-hacker-theme) distributes the upstream theme.
