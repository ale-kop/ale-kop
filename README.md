# Ale Kop — site pessoal

Site estático de Aleksandr Kopelevitch (Ale Kop), feito com Next.js + Tailwind a partir do template Spotlight (Tailwind Plus).

Padrões para agentes de código: `AGENTS.md`.

## Desenvolvimento

```bash
npm install
npm run dev        # http://localhost:3000
```

Conteúdo:

- `src/lib/site.ts` — e-mail, redes sociais e lista de clientes
- `src/app/page.tsx` — a única página do site (apresentação, fotos, redes sociais, clientes e projetos)
- `src/components/PhotoDeck.tsx` — baralho de fotos (clique passa a foto de cima para o fim)
- `src/images` — fotos e logos

## Build e publicação no droplet (nginx)

O alekop.com serve **só este site estático**, em `/var/www/alekop.com/public_html`. Não há
PHP nem fallback: URL que não estiver no export responde 404 (`404.html`). Config em `deploy/nginx-alekop.conf`, instalada em
`/etc/nginx/sites-available/alekop.com` (host SSH `akop`).

Publicar uma nova versão, da `main` já com push:

```bash
npm run deploy               # publica
npm run deploy -- --dry-run  # só mostra o que mudaria no servidor
```

O script (`deploy/deploy.sh`) confere que você está na `main`, sem alterações e igual ao
`origin/main`; roda lint, checagem de tipos e build; envia `out/` com `rsync --delete` para
`/var/www/alekop.com/public_html`, entrega os arquivos ao www-data e confere o site no ar
(páginas com 200, URL inexistente com 404). Equivale, à mão, a:

```bash
npm run build
rsync -az --delete out/ akop:/var/www/alekop.com/public_html/
ssh akop 'chown -R www-data:www-data /var/www/alekop.com/public_html'
```

Não precisa recarregar o nginx para publicar conteúdo. Só se mudar a config:

```bash
scp deploy/nginx-alekop.conf akop:/etc/nginx/sites-available/alekop.com
ssh akop 'nginx -t && systemctl reload nginx'
```

Cópias das configs anteriores: `/root/nginx-backup/` no droplet.

O certificado do alekop.com é renovado pelo certbot no modo webroot, nesta mesma pasta (`/etc/letsencrypt/renewal/alekop.com.conf`). Se o site mudar de pasta, atualize esse arquivo e confira com `certbot renew --cert-name alekop.com --dry-run`.

O akop.com.br (`/var/www/akop.com.br/public_html`, Laravel do repositório `ale-kop/akop`) é outro projeto, com deploy próprio.
