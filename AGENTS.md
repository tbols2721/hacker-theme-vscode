# Agent instructions: Pro Hacker Theme Electric

## Scope
- This repository is a fork of [cammarb/hacker-theme-vscode](https://github.com/cammarb/hacker-theme-vscode); the fork default branch is master.
- Keep upstream code and fork-specific commits intact. Compare upstream before changes; do not force-push, rewrite history, change release tags, or open upstream PRs without approval.
- Work in a separate branch or checkout. Keep changes narrowly scoped, review the diff, and record exact checks and limitations before merging.

## Development and validation
- Preserve the fork's Electric theme, generated theme files, syntax definitions and examples.
- Use Node 24 and npm ci --ignore-scripts. Run npm run build, npm test, and npm run package to create and validate a local VSIX.
- Verify generated files with git diff --exit-code -- themes docs. Use the development host for visual review if needed.
- Do not change the user's VS Code settings or publish to the Marketplace. Existing CI may publish its tested fork artifact on master; do not trigger manual publication.

## Security
- Keep secrets, local settings, logs and personal data out of Git. Do not expose credentials in logs or fixtures.
- Do not run live provider calls, install globally, or change system or account settings as part of automated tests.
