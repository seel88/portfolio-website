#!/usr/bin/env bash
# Stops with an error if a file that will be public holds something private.
# Usage: scripts/check-private.sh <folder>
set -euo pipefail
cd "$1"

phone='(\+|00)966[ -]?[0-9]|\b05[0-9][ -]?[0-9]{3}[ -]?[0-9]{4}\b|tel:'
secret='BEGIN [A-Z ]*PRIVATE KEY|ghp_[A-Za-z0-9]{20}|github_pat_[A-Za-z0-9]{20}|AKIA[A-Z0-9]{16}'
found=0

if grep -rnIE --exclude-dir=.git --exclude=package-lock.json --exclude=check-private.sh "$phone|$secret" .; then
  found=1
fi

while IFS= read -r -d '' pdf; do
  text=$(pdftotext "$pdf" -)
  if grep -qE "$phone" <<<"$text" || grep -qa 'tel:' "$pdf"; then
    echo "Phone number in $pdf"
    found=1
  fi
done < <(find . -name '*.pdf' -not -path './.git/*' -print0)

if find . -name '.env*' -not -name '.env.example' -not -path './.git/*' | grep .; then
  found=1
fi

if [ "$found" = 1 ]; then
  echo 'Private information found. Nothing was copied.'
  exit 1
fi
echo 'No private information found.'
