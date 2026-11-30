#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
if [[ "$(git -C "$ROOT" branch --show-current)" != main ]]; then
  echo 'Switch to the website repository main branch before publishing.' >&2
  exit 2
fi
if [[ -n "$(git -C "$ROOT" status --porcelain)" ]]; then
  echo 'Commit your changes before publishing.' >&2
  exit 2
fi
git -C "$ROOT" push -u origin main
printf '%s
' 'Pages must be enabled with source: main / (root).'
printf '%s
' 'Site: https://air-embodied-brain.github.io/zetta-rsr/'
