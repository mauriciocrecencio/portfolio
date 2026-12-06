#!/usr/bin/env bash
# Gera o build e publica a pasta dist/ no branch gh-pages, que o GitHub Pages
# serve em portfolio.mauriciotech.com.br. Cada publicação vira um commit novo em cima
# do gh-pages, então não precisa de push forçado.
#
# O 404.html é uma cópia do index.html: assim o Pages entrega o app React em
# qualquer rota (/projects/halogenn etc.) e o react-router resolve no cliente.
#
# O repositório git criado aqui é descartável e só contém a saída do build.
set -euo pipefail
cd "$(dirname "$0")/.."

npm run build
cp dist/index.html dist/404.html
touch dist/.nojekyll

remoto="$(git remote get-url origin)"
versao="$(git rev-parse --short HEAD)"

cd dist
rm -rf .git
git init -q -b gh-pages
if git fetch -q "$remoto" gh-pages 2>/dev/null; then
  git reset -q --soft FETCH_HEAD
fi
git add .
git commit -q -m "Publica ${versao}"
git push -q "$remoto" gh-pages
rm -rf .git
echo "Publicado: ${versao}"
