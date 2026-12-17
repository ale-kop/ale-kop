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

```bash
npm run build      # gera o site estático em ./out
rsync -avz --delete out/ usuario@SEU_DROPLET:/var/www/alekop.com/public_html/
```

Exemplo de server block em `deploy/nginx-alekop.conf`. Depois de instalar:
`sudo nginx -t && sudo systemctl reload nginx`.
