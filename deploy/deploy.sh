#!/usr/bin/env bash
# Publica o site estático no alekop.com (npm run deploy).
#
# 1. Confere o git: branch main, árvore limpa e igual ao origin/main, para que o
#    que vai ao ar seja exatamente o que está no GitHub.
# 2. Roda lint, checagem de tipos e build (as checagens do AGENTS.md).
# 3. Envia out/ por rsync para o servidor e entrega os arquivos ao www-data.
# 4. Confere o site no ar: as páginas devem responder 200 e uma URL inexistente, 404.
#
# Uso: npm run deploy                 publica
#      npm run deploy -- --dry-run    faz tudo até o build e só mostra o que o rsync mudaria
set -euo pipefail

HOST=akop
DEST=/var/www/alekop.com/public_html
SITE=https://alekop.com
PAGES=(/ /robots.txt /sitemap.xml /opengraph-image.jpg)

DRY_RUN=0
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    *) echo "Opção desconhecida: $arg" >&2; exit 2 ;;
  esac
done

cd "$(dirname "$0")/.."

fail() { echo "==> ERRO: $*" >&2; exit 1; }

echo "==> Conferindo o git"
branch=$(git rev-parse --abbrev-ref HEAD)
[ "$branch" = main ] || fail "você está na branch '$branch'. Faça o merge na main e rode da main."
[ -z "$(git status --porcelain)" ] || fail "há alterações não commitadas (git status)."
git fetch --quiet origin main
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] \
  || fail "a main local difere do origin/main. Faça push (ou pull) antes de publicar."
echo "    main em $(git log --oneline -1)"

echo "==> Lint"
npm run --silent lint

echo "==> Tipos"
npx tsc --noEmit

echo "==> Build"
npm run --silent build >/dev/null
[ -f out/index.html ] || fail "o build não gerou out/index.html."

if [ "$DRY_RUN" = 1 ]; then
  echo "==> Simulação: o que o rsync mudaria em $HOST:$DEST"
  # Compara pelo conteúdo (-c): todo build muda a data dos arquivos, e sem isso a
  # lista traria todos. Mostra só o que é novo (+), tem conteúdo ou tamanho
  # diferente (c, s) ou seria apagado.
  rsync -azc --delete --dry-run --itemize-changes out/ "$HOST:$DEST/" \
    | grep -E '^(\*deleting|[<c][fd](\+|c|.s))' || echo "    nenhum arquivo mudaria"
  echo "==> Nada foi publicado (--dry-run)."
  exit 0
fi

echo "==> Enviando out/ para $HOST:$DEST"
rsync -az --delete out/ "$HOST:$DEST/"
ssh "$HOST" "chown -R www-data:www-data $DEST"

echo "==> Conferindo o site no ar"
# O curl do sistema primeiro: um curl de outro gerenciador no PATH pode não rodar
# nesta arquitetura (o do MacPorts era x86_64 num Mac arm64: "Bad CPU type").
CURL=/usr/bin/curl
[ -x "$CURL" ] || CURL=curl
errors=0
check() {
  local path=$1 expected=$2 code
  # Se o curl falhar, conta como verificação com problema (000) em vez de
  # derrubar o script pelo set -e.
  code=$("$CURL" -s -o /dev/null -w '%{http_code}' "$SITE$path") || code=000
  if [ "$code" = "$expected" ]; then
    echo "    $code $path"
  else
    echo "    $code $path (esperado $expected)" >&2
    errors=$((errors + 1))
  fi
}
for page in "${PAGES[@]}"; do check "$page" 200; done
check "/nao-existe-$(date +%s)/" 404

[ "$errors" = 0 ] || fail "$errors verificação(ões) falharam. O conteúdo já foi enviado: veja acima."
echo "==> Publicado em $SITE"
