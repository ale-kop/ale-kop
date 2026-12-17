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
- `src/app/page.tsx` — página inicial (serviços, contato, clientes)
- `src/app/sobre`, `src/app/projetos`, `src/app/clientes` — demais páginas
- `src/images` — fotos e logos

## Build e publicação no droplet (nginx)

O alekop.com roda em **modo híbrido**: o nginx serve primeiro este site estático
(`/var/www/alekop.com/public_html`) e manda toda URL que não existir nele para o Laravel
do AKOP (`/var/www/akop/public_html`, repositório `ale-kop/akop`), que continua atendendo
os posts do blog, a newsletter e as ofertas. Config em `deploy/nginx-alekop.conf`, instalada em
`/etc/nginx/sites-available/alekop.com` (host SSH `akop`).

Publicar uma nova versão:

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

Cópia da config anterior (só Laravel): `/root/nginx-backup/` no droplet.

O Laravel tem deploy próprio (`envoy run deploy` em `~/projects/akop`); não rode a partir deste repositório.
