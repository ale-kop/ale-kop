# AGENTS.md — Working agreement for coding agents in this repo

Single source of instructions for every agent (Claude Code reads it through `CLAUDE.md`, which only imports this file). Procedures for people (build, deploy, nginx) live in `README.md`.

## What this is
Personal site of Aleksandr Kopelevitch (Ale Kop). Fully static: `npm run build` exports HTML to `out/`, which nginx serves on the droplet. There is no server runtime, API route, database or form backend.

## Stack
- Next.js 16 (App Router) with `output: 'export'`, `trailingSlash: true`, `images.unoptimized` (see `next.config.mjs`)
- React 19, TypeScript
- Tailwind CSS 4 — theme tokens in `@theme` in `src/styles/tailwind.css` (there is no `tailwind.config.js`)
- Headless UI (mobile menu), next-themes (light/dark)
- Base template: Tailwind Plus **Spotlight** (`~/Downloads/tailwind-plus-spotlight/spotlight-ts`). Commercial license: never publish the template source outside this site.

## Environment & constraints
- Do **NOT** commit `out/`, `.next/` or `.env*` (except `.env.example`).
- Keep edits inside the repo root unless approved.
- Nothing that needs a server: no `route.ts` handlers, `headers()`/`cookies()`, server actions, ISR or middleware. They break `output: 'export'`.
- Images come from `~/projects/akop/public/img`. Convert before adding: JPEG, at most ~1000px on the long side (`sips -Z 1000 -s format jpeg -s formatOptions 82 in.png --out out.jpg`).

## How to work
1. **Plan first** for new pages, dependency changes or leaving the Spotlight look.
2. **Before committing:** `npm run lint`, `npx tsc --noEmit` and `npm run build` must pass.
3. **Visual check:** `python3 -m http.server 4321 --directory out` and open the changed pages in light and dark mode, desktop and mobile.
4. **Git:** branch → `merge --no-ff` into `main` → push. Conventional commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`). Deploy only when the user asks (see Production).
5. **Unconfirmed facts** about the user (dates, roles, client descriptions, links) must not be invented. Mark them with a `// PLACEHOLDER` comment and list them for the user.

## Language
- **Portuguese (pt-BR):** everything a visitor reads (page text, `metadata` titles/descriptions, `aria-label`, `alt`), `README.md`, commit messages after the prefix (`feat: página de palestras`) and code comments.
- **English:** identifiers (components, functions, variables, files under `src/components`), and this file.
- Route folders are Portuguese because they are URLs (`/sobre`, `/projetos`, `/clientes`).

## Commands
```bash
npm run dev         # http://localhost:3000
npm run build       # static export to ./out
npm run lint
npx prettier --write src
```

## Production (alekop.com) — read before deploying
- **Droplet:** SSH host `akop` (root). Shared with other sites (akop.com.br, akop.pro, isol, leo-madeiras): touch only alekop.com files.
- **Hybrid nginx:** `/etc/nginx/sites-available/alekop.com` is a copy of `deploy/nginx-alekop.conf`. This static site (`/var/www/alekop.com/public_html`) answers first; every URL it does not have falls through (`@laravel`) to the **AKOP Laravel app** in `/var/www/akop/public_html` (repo `ale-kop/akop`, same `.env` and database as the old alekop.com app). Since 2026-12-17 `/var/www/alekop.com/public_html` holds only this static export; the old Laravel copy there was removed (archive in `/root/backup/` on the droplet).
- **The Laravel fallback is live and needed:** it serves the blog posts (they get search traffic), newsletter links, `/contato`, offers, `robots.txt` and `favicon.ico`. Its Supervisor workers (`alekop:laravel-horizon`, `alekop:laravel-newsletter`, running from `/var/www/akop/public_html`) must keep running. Never stop them and never touch `/var/www/akop` from this repo.
- **Route collisions:** a static page wins over a Laravel route with the same path. Before adding a page, check the URL is not an existing post (`curl -s -o /dev/null -w "%{http_code}" https://alekop.com/<slug>` must not be 200).
- **Publish content** (no nginx reload needed):
  ```bash
  npm run build
  rsync -az --delete out/ akop:/var/www/alekop.com/public_html/
  ssh akop 'chown -R www-data:www-data /var/www/alekop.com/public_html'
  ```
- **Change nginx:** edit `deploy/nginx-alekop.conf`, copy it to the server, run `nginx -t` and reload only if it passes; restore the previous file otherwise. Previous configs are backed up in `/root/nginx-backup/` on the droplet.
- **After any deploy, verify both sides:** `/`, `/sobre/`, `/projetos/`, `/clientes/` (new site) and an old post such as `/modelo-recibo-pagamento` (Laravel) must return 200.
- **Do not run `envoy run deploy`** for this repo: the `Envoy.blade.php` in `~/projects/akop` deploys the Laravel app to `/var/www/akop/public_html`.
- Deploying and changing the server are outward-facing: do them only when the user asks.
- **Repo history:** `ale-kop/ale-kop` `main` was force-replaced on 2026-12-16 by this site; the old Laravel history lives in `ale-kop/akop` (local `~/projects/akop`, now the AKOP company site).

## Structure
- `src/lib/site.ts` — single source for name, e-mail, social links and the client list. Pages read from here; never hardcode the e-mail or social URLs elsewhere.
- `src/app/page.tsx` — home: hero + social links, photo strip (`Photos`), service cards (`Card`), contact card and client card.
- `src/app/sobre`, `src/app/projetos`, `src/app/clientes` — one folder per page, each exporting `metadata`.
- `src/components/` — Spotlight components (`Container`, `Card`, `Button`, `SimpleLayout`, `Header`, `Footer`, `SocialIcons`). The nav lives in both `Header.tsx` (mobile + desktop) and `Footer.tsx`: update all three lists when adding a page.
- `src/images/` — `avatar.jpg` (header), `portrait.jpg` (Sobre), `photos/image-1..5.jpg` (home strip), `logos/` (clients and AKOP).
- `src/app/icon.png` — favicon.
- `deploy/nginx-alekop.conf` — the live nginx config for alekop.com (hybrid, see Production).

## Frontend rules
- **Follow Spotlight.** Reuse its components and class patterns (zinc palette, `teal-500` accents, `rounded-2xl` bordered panels, `text-4xl sm:text-5xl` page titles). Don't add a UI library or a second accent color.
- Every color class needs its `dark:` counterpart.
- New list-style pages use `SimpleLayout` + `Card` like `projetos` and `clientes`.
- Client logos are PNGs drawn for a white background: always put them on a `bg-white` tile, even in dark mode.
- Use `next/image` with static imports, so width and height are known at build time.
