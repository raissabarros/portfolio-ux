#!/usr/bin/env bash
# Sobe o site unificado para github.com/raissabarros/portfolio-ux
# Pré-requisito: o repositório vazio já existe no GitHub e `gh auth login` concluído
# (ou GH_TOKEN com escopo repo).

set -euo pipefail
cd "$(dirname "$0")/.."

REPO="raissabarros/portfolio-ux"
REMOTE="github"

if ! gh auth status &>/dev/null; then
  echo "GitHub CLI não autenticado. Rode: gh auth login"
  echo "Ou exporte GH_TOKEN com escopo 'repo'."
  exit 1
fi

if ! gh repo view "$REPO" &>/dev/null; then
  echo "Criando $REPO ..."
  gh repo create "$REPO" --private --description "Portfólio UX — timeline + cases 3D" --confirm
fi

if git remote get-url "$REMOTE" &>/dev/null; then
  git remote set-url "$REMOTE" "https://github.com/$REPO.git"
else
  git remote add "$REMOTE" "https://github.com/$REPO.git"
fi

git push -u "$REMOTE" main
echo "OK: https://github.com/$REPO"