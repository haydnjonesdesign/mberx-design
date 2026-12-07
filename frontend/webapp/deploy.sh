#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'EOF'
Usage: ./deploy.sh [--dry-run] USER@HOST /absolute/remote/directory

Uploads the contents of out/ using rsync over SSH. Build with pnpm build first.
The remote parent directory must exist. Existing remote files are not deleted.
SSH keys, ports and host aliases can be configured in ~/.ssh/config.

Examples:
  ./deploy.sh --dry-run deploy@example.com /var/www/mberx
  ./deploy.sh deploy@example.com /var/www/mberx
EOF
}

dry_run=false
if [[ "${1:-}" == "--help" || "${1:-}" == "-h" ]]; then
  usage
  exit 0
fi
if [[ "${1:-}" == "--dry-run" ]]; then
  dry_run=true
  shift
fi
if [[ $# -ne 2 ]]; then
  usage >&2
  exit 1
fi

host=$1
destination=$2
# Keep arguments safe for rsync's remote-shell invocation, including older rsync.
if [[ ! "$host" =~ ^[a-zA-Z0-9_][a-zA-Z0-9_.@-]*$ ]]; then
  echo "Error: use an SSH host alias or USER@HOST (letters, digits, _, ., @, -)." >&2
  exit 1
fi
if [[ ! "$destination" =~ ^/[a-zA-Z0-9_./-]+$ || "$destination" == "/" ]]; then
  echo "Error: provide an absolute remote directory using letters, digits, _, ., / or -." >&2
  exit 1
fi

for command in rsync ssh; do
  if ! command -v "$command" >/dev/null 2>&1; then
    echo "Error: $command is required." >&2
    exit 1
  fi
done

script_dir=$(CDPATH= cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
source_dir="$script_dir/out"
if [[ ! -f "$source_dir/index.html" ]]; then
  echo "Error: out/index.html is missing. Run pnpm build first." >&2
  exit 1
fi

set -- -rlvz --itemize-changes --exclude='.DS_Store' -e ssh
if [[ "$dry_run" == true ]]; then
  set -- "$@" --dry-run
fi
rsync "$@" -- "$source_dir/" "$host:${destination%/}/"

if [[ "$dry_run" == true ]]; then
  echo "Dry run complete. No files uploaded."
else
  echo "Deployed out/ to $host:$destination"
fi
