#!/usr/bin/env bash
# Print publish=true/false only for an authenticated, complete push diff.
set -euo pipefail

classify_release() (
  set -euo pipefail
  local before="$1" after="$2" bootstrap="$3"
  local path count=0 docs_only=true bootstrap_only=true
  [[ "$before" =~ ^[0-9a-f]{40}$ && "$after" =~ ^[0-9a-f]{40}$ ]] || {
    echo "Missing or invalid push commit identifiers" >&2; return 1;
  }
  [[ "$after" == "$(git rev-parse HEAD)" ]] || {
    echo "Push head differs from checked-out source" >&2; return 1;
  }
  [[ "$(git cat-file -t "$before")" == commit && "$(git cat-file -t "$after")" == commit ]] || {
    echo "Push identifiers must be exact commit objects" >&2; return 1;
  }
  git merge-base --is-ancestor "$before" "$after" || {
    echo "Push baseline is not an ancestor; refusing release" >&2; return 1;
  }
  local changes
  changes=$(mktemp)
  trap 'rm -f -- "$changes"' EXIT
  # Disable rename detection so moving a payload file into a docs path cannot
  # hide the removal. Preserve arbitrary legal Git paths with NUL delimiting.
  git diff --name-only --no-renames -z "$before" "$after" -- >"$changes"
  while IFS= read -r -d '' path; do
    count=$((count+1))
    [[ "$path" == PIPELINE.md ]] || docs_only=false
    case "$path" in
      .github/workflows/package.yml|.github/scripts/release-eligibility.sh|tests/release-eligibility.test.mjs|.vscodeignore) ;;
      *) bootstrap_only=false ;;
    esac
  done <"$changes"
  (( count > 0 )) || { echo "Empty push diff; refusing release" >&2; return 1; }

  if [[ "$docs_only" == true ]]; then
    printf '%s\n' 'publish=false'
  # This exact pre-guard master commit and four-file set are the single
  # bootstrap exception. Protection prevents resetting master to that commit.
  # This PR does not alter extension source or payload.
  elif [[ "$before" == "$bootstrap" && "$bootstrap_only" == true && "$count" == 4 ]]; then
    printf '%s\n' 'publish=false'
  else
    printf '%s\n' 'publish=true'
  fi
)

if [[ "${BASH_SOURCE[0]}" == "$0" ]]; then
  [[ $# == 2 ]] || { echo "Expected before and after push SHAs" >&2; exit 1; }
  classify_release "$1" "$2" 932492e70f80598444af52edf4c8e43f420024e2
fi
