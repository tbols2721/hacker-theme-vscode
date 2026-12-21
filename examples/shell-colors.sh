#!/usr/bin/env bash
# Print a short model report.
set -euo pipefail

report() {
    local model="$1"
    local score="$2"
    if [[ -n "$model" && "$score" -ge 80 ]]; then
        printf '%s is ready\n' "$model"
    else
        printf '%s needs review\n' "$model"
    fi
}

report alpha 95
report beta 72
report gamma 88 | grep -i ready

# Uppercase environment references and command substitution
location="$(pwd)"
printf 'Home: %s, current: %s\n' "$HOME" "$location"
