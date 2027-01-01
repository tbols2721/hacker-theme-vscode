# Pro Hacker Theme Electric pipeline and maintenance

This is an independent extension fork of
[cammarb/hacker-theme-vscode](https://github.com/cammarb/hacker-theme-vscode).
The default branch is `master`. Reviewed baseline:
`932492e70f80598444af52edf4c8e43f420024e2`, version 0.2.0,
extension identity `tbols2721.pro-hacker-theme-electric`.
Keep the original project credits and branding distinction in README.

## Architecture

The [package.json](package.json) extension contributes a theme and language
grammars, not a background runtime or network service.
[src/theme.mjs](src/theme.mjs) and [src/highlight.mjs](src/highlight.mjs)
define theme generation and preview highlighting;
[src/guides.mjs](src/guides.mjs) and [src/build.mjs](src/build.mjs) generate
the checked theme and visual guides.
[themes](themes/), [syntaxes](syntaxes/), [examples](examples/) and
[docs](docs/) hold the generated/thematic data, grammar files and examples.
[tests/theme.test.mjs](tests/theme.test.mjs) checks the extension content.

Use [AGENTS.md](AGENTS.md), [README.md](README.md) and
[vsc-extension-quickstart.md](vsc-extension-quickstart.md) as the source
conventions. Preserve the Electric palette, readable terminal colors,
TextMate grammars and distinct extension ID. Do not modify a personal
VS Code profile or publish to the Marketplace for a test.

## Build and validation

Node.js 24 and the checked npm lockfile match CI. In an isolated development
checkout:

```sh
npm ci --ignore-scripts
npm run build
npm test
npm run package
git diff --exit-code -- themes docs
```

The package script itself executes build, tests and
`vsce package --no-dependencies --skip-license --githubBranch master`.
Inspect the resulting local VSIX, extension package metadata and expected
theme/grammar resources. Use the VS Code Extension Development Host for
visual review with generated examples; do not overwrite the user's
installed theme. A local package check does not publish anything.

The absence of a root license file and use of `--skip-license` are not a
license grant. Preserve existing upstream credits and per-file notices.
Verify any additional redistribution rights before broadening usage.

## Actual GitHub Actions pipeline

[.github/workflows/package.yml](.github/workflows/package.yml) runs on PR,
push to master or explicit dispatch. The package job uses pinned checkout
and Node setup actions, read-only token by default, disables persisted
checkout credentials, installs with `npm ci --ignore-scripts`, packages,
checks the generated theme and guides, and uploads the VSIX artifact.
No explicit secret credential is required in this job.

The separate release job runs **only on a push to master** after the
package job succeeds. It requests contents-write, downloads the tested
artifact, verifies the current master SHA, checks the package version,
creates a numbered release only if it does not exist, and then updates the
moving `latest-build` release asset/tag/notes. It does not publish to the
Marketplace. No repository secret name is referenced; publication uses
GitHub's built-in token.

The moving latest-build release updates on **every successful master push**,
including a merge containing only documentation. Do not merge this runbook
just for the sake of a green PR if the operator did not authorize a release
update. A package-only PR is the safe validation path. The last existing
master build before this runbook was successful at the reviewed baseline;
check the current exact PR head independently.

## Security and packaging

The local packager excludes source generators, tests, workflow files,
node_modules and previous VSIX artifacts using
[.vscodeignore](.vscodeignore). It includes guides and extension resources.
It does not currently exclude this new runbook, so a docs-only change may
also change package bytes. No explicit secret scan or vulnerability audit
is part of this workflow. Review the dependency lockfile and packaged
inventory before release. Do not add service credentials, user settings,
browser profiles, or application telemetry.

Default branch safety and immutable version-tag rules are active. A numbered
version release must not be silently overwritten, even though the existing
latest-build moving alias is intentionally mutable. Never change the alias
as part of documentation validation. No required status context was
configured at this review baseline.

## Proposed follow-up, not implemented by this document

To permit documentation-only merges without updating latest-build:

1. Exclude this maintainer-only `PIPELINE.md` from the packaged VSIX explicitly.
   Keep the existing product README, generated PDF guides and extension payload
   eligible for release.
2. Preserve the package/test workflow on PRs and every master push. Add a
   release-eligibility result based on a reviewed exact before/head diff for
   master push and skip release only when every change is an expressly
   non-packaged maintenance document. Do not skip package tests for docs.
3. Use an actual Git diff of the immutable push base and head, including
   renames/deletions. Missing base, unsafe diff, or ambiguous classification
   must fail closed, not authorize publication. Preserve intended package
   release for normal runtime/theme/grammar/manifest/docs-guide changes.
4. Require tests for a docs-only push, mixed changes, a normal package change,
   and invalid base. Recheck that old release assets and tag are unchanged
   before approval.

This is a separate workflow change requiring independent review. It is not
applied by this runbook and does not authorize a release or a tag update.
