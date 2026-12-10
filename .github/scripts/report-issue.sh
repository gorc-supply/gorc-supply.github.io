#!/usr/bin/env bash
# Uso: report-issue.sh "<título>" <arquivo.md>
# Se já existe uma issue aberta com esse título e o rótulo site-health,
# comenta nela; senão, cria uma nova. Evita uma issue nova por semana.
set -euo pipefail

TITULO="$1"
CORPO="$2"
RUN_URL="${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}"

gh label create site-health --color D93F0B --description "Problema detectado pela checagem automática" 2>/dev/null || true

printf '\n\n---\nExecução: %s\n' "$RUN_URL" >> "$CORPO"

NUM=$(gh issue list --label site-health --state open --search "in:title \"$TITULO\"" --json number,title \
  --jq ".[] | select(.title == \"$TITULO\") | .number" | head -n1)

if [ -n "$NUM" ]; then
  gh issue comment "$NUM" --body-file "$CORPO"
  echo "Comentado na issue #$NUM"
else
  gh issue create --title "$TITULO" --label site-health --body-file "$CORPO"
fi
