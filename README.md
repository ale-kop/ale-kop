# Ale Kop — site pessoal

Site estático de Aleksandr Kopelevitch (Ale Kop), em HTML, CSS (Tailwind) e JavaScript puros, com visual baseado no template Spotlight (Tailwind Plus). O Vite só empacota.

Padrões para agentes de código: `AGENTS.md`.

## Desenvolvimento

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # gera dist/
npm run preview    # serve dist/ em http://localhost:4173
```

Com o `npm run dev` rodando, o site também abre em https://alekop.test e atualiza sozinho.
Com ele parado, esse endereço responde 502. O repasse do Valet é criado uma vez por máquina:

```bash
valet proxy alekop http://127.0.0.1:5173 --secure
```

Conteúdo:

- `index.html` — a única página do site (apresentação, fotos, redes sociais, clientes e projetos)
- `404.html` — página não encontrada; topo e rodapé são cópias dos do `index.html`
- `css/style.css` — Tailwind e as poucas classes próprias
- `js/` — `main.js` (entrada), `theme.js` (claro/escuro) e `photo-deck.js` (baralho de fotos)
- `img/` — avatar, favicon, fotos e logos
- `public/` — arquivos que precisam de endereço fixo: `robots.txt`, `sitemap.xml` e a imagem de compartilhamento

## Build e publicação no droplet (nginx)

O alekop.com serve **só este site estático**, em `/var/www/alekop.com/public_html`. Não há
PHP nem fallback: URL que não estiver no build responde 404 (`404.html`). Config em `deploy/nginx-alekop.conf`, instalada em
`/etc/nginx/sites-available/alekop.com` (host SSH `akop`).

Publicar uma nova versão, da `main` já com push:

```bash
npm run deploy               # publica
npm run deploy -- --dry-run  # só mostra o que mudaria no servidor
```

O script (`deploy/deploy.sh`) confere que você está na `main`, sem alterações e igual ao
`origin/main`; roda o build; envia `dist/` com `rsync --delete` para
`/var/www/alekop.com/public_html`, entrega os arquivos ao www-data e confere o site no ar
(páginas com 200, URL inexistente com 404). Equivale, à mão, a:

```bash
npm run build
rsync -az --delete dist/ akop:/var/www/alekop.com/public_html/
ssh akop 'chown -R www-data:www-data /var/www/alekop.com/public_html'
```

Não precisa recarregar o nginx para publicar conteúdo. Só se mudar a config:

```bash
ssh akop 'cp -p /etc/nginx/sites-available/alekop.com /root/nginx-backup/alekop.com.$(date +%F-%H%M)'
scp deploy/nginx-alekop.conf akop:/etc/nginx/sites-available/alekop.com
ssh akop 'nginx -t && systemctl reload nginx'
```

O primeiro comando guarda a config atual em `/root/nginx-backup/`. Se o `nginx -t` falhar, restaure essa cópia.

O certificado do alekop.com é renovado pelo certbot no modo webroot, nesta mesma pasta (`/etc/letsencrypt/renewal/alekop.com.conf`). Se o site mudar de pasta, atualize esse arquivo e confira com `certbot renew --cert-name alekop.com --dry-run`.

O akop.com.br (`/var/www/akop.com.br/public_html`, Laravel do repositório `ale-kop/akop`) é outro projeto, com deploy próprio.
