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
- Images come from `~/projects/akop/public/img` (or pasted by the user). Convert to WebP before adding, sized for how they are shown: deck photos 720px wide (`cwebp -q 72 -m 6 -sharp_yuv -resize 720 0 -metadata none in.png -o image-N.webp`), logos `cwebp -q 90 -alpha_q 100 -m 6`, avatar 128x128. `pngquant` on this Mac is an Intel binary and does not run.

## How to work
1. **Plan first** for new pages, dependency changes or leaving the Spotlight look.
2. **Before committing:** `npm run lint`, `npx tsc --noEmit` and `npm run build` must pass.
3. **Visual check:** `python3 -m http.server 4321 --directory out` and open the changed pages in light and dark mode, desktop and mobile.
4. **Git:** branch → `merge --no-ff` into `main` → push. Conventional commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`). Deploy only when the user asks (see Production).
5. **Unconfirmed facts** about the user (dates, roles, client descriptions, links) must not be invented. Mark them with a `// PLACEHOLDER` comment and list them for the user.

## Language
- **Portuguese (pt-BR):** everything a visitor reads (page text, `metadata` titles/descriptions, `aria-label`, `alt`), `README.md`, commit messages after the prefix (`feat: página de palestras`) and code comments.
- **English:** identifiers (components, functions, variables, files under `src/components`), and this file.
- Route folders, if a page is ever added, are Portuguese because they are URLs.

## Commands
```bash
npm run dev         # http://localhost:3000
npm run build       # static export to ./out
npm run lint
npx prettier --write src
```

## Production (alekop.com) — read before deploying
- **Droplet:** SSH host `akop` (root). Shared with other sites (akop.com.br, akop.pro, isol, leo-madeiras): touch only alekop.com files.
- **Static only:** `/etc/nginx/sites-available/alekop.com` is a copy of `deploy/nginx-alekop.conf` and serves only this export from `/var/www/alekop.com/public_html`. No PHP, no fallback: any URL not in `out/` returns 404 (`404.html`). Since 2026-12-17 the old Laravel posts, `/contato` and newsletter links no longer exist on alekop.com (the old app is archived in `/root/backup/` on the droplet). `robots.txt` comes from `public/robots.txt`. Certbot renews the certificate by webroot in this same folder (`/etc/letsencrypt/renewal/alekop.com.conf`): if the site ever moves, update that file and check with `certbot renew --cert-name alekop.com --dry-run`.
- **Other folders on the droplet are not this site:** `/var/www/akop.com.br/public_html` is akop.com.br, the AKOP Laravel app (repo `ale-kop/akop`, deployed with its own `Envoy.blade.php`, Supervisor workers `akop:*` that must keep running). Never touch it from this repo.
- **Publish content** (no nginx reload needed): `npm run deploy` (`deploy/deploy.sh`). It refuses unless you are on `main` with a clean tree equal to `origin/main`, runs lint, `tsc --noEmit` and the build, rsyncs `out/` to `/var/www/alekop.com/public_html/` with `--delete`, hands the files to www-data and checks the live URLs below. `npm run deploy -- --dry-run` stops before publishing and lists what rsync would change. Keep the script and this section in sync.
- **One host:** `www.alekop.com` and plain http answer 301 to `https://alekop.com` (nginx since 2026-12-17); the certificate covers both names.
- **Change nginx:** edit `deploy/nginx-alekop.conf`, copy it to the server, run `nginx -t` and reload only if it passes; restore the previous file otherwise. Previous configs are backed up in `/root/nginx-backup/` on the droplet.
- **After any deploy, verify** (the script does it): `/`, `/robots.txt`, `/sitemap.xml` and `/opengraph-image.jpg` must return 200, and an unknown URL must return 404. When adding a page, add it to `PAGES` in `deploy/deploy.sh`.
- Deploying and changing the server are outward-facing: do them only when the user asks.
- **Repo history:** `ale-kop/ale-kop` `main` was force-replaced on 2026-12-16 by this site; the old Laravel history lives in `ale-kop/akop` (local `~/projects/akop`, now the AKOP company site).

## Structure
- `src/lib/site.ts` — single source for name, e-mail, social links and the client list. Pages read from here; never hardcode the e-mail or social URLs elsewhere.
- `src/app/page.tsx` — the only page (since 2026-12-17 `/sobre`, `/projetos` and `/clientes` were merged into it): bio text, photo deck (`PhotoDeck`), social links + e-mail and the "Alguns clientes e projetos" card, which lists every entry of `clients` in `site.ts` (add entries there).
- `src/components/` — Spotlight components (`Container`, `Card`, `Button`, `SimpleLayout`, `Header`, `Footer`, `SocialIcons`) plus `PhotoDeck` (client component: stacked photos, click sends the top one to the back). There is no nav menu: `Header.tsx` holds only the centered avatar and the theme toggle on the right and `Footer.tsx` shows the social links. If a page is ever added, a nav has to come back.
- `src/images/` — `avatar.webp` (round photo centered in the header, not fixed), `photos/image-*.webp` (photo deck: only pictures of the work, no people's faces), `logos/` (clients and AKOP).
- `src/app/icon.jpg` — favicon. `src/app/opengraph-image.jpg` (+ `.alt.txt`) — 1200x630 share card, also the `image` of the Person JSON-LD in `page.tsx`. `src/app/sitemap.ts` — sitemap.xml (also listed in `public/robots.txt`).
- SEO lives in `layout.tsx` `metadata` (canonical, Open Graph, Twitter) and the JSON-LD in `page.tsx`: keep them in step with `site.ts` when name or links change.
- `deploy/nginx-alekop.conf` — the live nginx config for alekop.com (static only, see Production).
- `deploy/deploy.sh` — `npm run deploy` (see Production).

## Frontend rules
- **Follow Spotlight.** Reuse its components and class patterns (zinc palette, `teal-500` accents, `rounded-2xl` bordered panels, `text-4xl sm:text-5xl` page titles). Don't add a UI library or a second accent color.
- Every color class needs its `dark:` counterpart.
- New list-style pages, if any, use `SimpleLayout` + `Card`.
- Client logos are PNGs drawn for a white background: always put them on a `bg-white` tile, even in dark mode.
- Use `next/image` with static imports, so width and height are known at build time.
