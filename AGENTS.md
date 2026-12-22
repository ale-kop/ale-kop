# AGENTS.md — Working agreement for coding agents in this repo

Single source of instructions for every agent (Claude Code reads it through `CLAUDE.md`, which only imports this file). Procedures for people (build, deploy, nginx) live in `README.md`.

## What this is
Personal site of Aleksandr Kopelevitch (Ale Kop). Fully static: `npm run build` (Vite) writes `dist/`, which nginx serves on the droplet. There is no server runtime, API route, database or form backend.

## Stack
- Plain HTML and vanilla JavaScript (ES modules). No framework, no TypeScript, no runtime dependency.
- Tailwind CSS 4 — theme tokens in `@theme` in `css/style.css` (there is no `tailwind.config.js`)
- Vite 8 only bundles: `index.html` and `404.html` are its inputs (`vite.config.js`), and CSS, JS and images come out hashed in `dist/assets/`
- Look based on the Tailwind Plus **Spotlight** template. Commercial license: never publish the template source outside this site.

## Environment & constraints
- Do **NOT** commit `dist/` or `.env*`.
- Keep edits inside the repo root unless approved.
- Nothing that needs a server.
- Images come from `~/projects/akop/public/img` (or pasted by the user). Convert to WebP before adding, sized for how they are shown: deck photos 720px wide (`cwebp -q 72 -m 6 -sharp_yuv -resize 720 0 -metadata none in.png -o image-N.webp`), logos `cwebp -q 90 -alpha_q 100 -m 6`, avatar 128x128. `pngquant` on this Mac is an Intel binary and does not run.

## How to work
1. **Plan first** for new pages, dependency changes (the only ones are Vite and Tailwind) or leaving the Spotlight look.
2. **Before committing:** `npm run build` must pass.
3. **Visual check:** `npm run preview` and open the changed pages in light and dark mode, desktop and mobile.
4. **Git:** branch → `merge --no-ff` into `main` → push. Conventional commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`). Deploy only when the user asks (see Production).
5. **Unconfirmed facts** about the user (dates, roles, client descriptions, links) must not be invented. Mark them with a `<!-- PLACEHOLDER -->` comment and list them for the user.

## Language
- **Portuguese (pt-BR):** everything a visitor reads (page text, `<title>` and meta tags, `aria-label`, `alt`), `README.md`, commit messages after the prefix (`feat: página de palestras`) and code comments.
- **English:** identifiers (functions, variables, CSS classes, ids, file names), and this file.
- Page files, if one is ever added, have Portuguese names because they are URLs.

## Commands
```bash
npm run dev         # http://localhost:5173
npm run build       # writes ./dist
npm run preview     # serves ./dist at http://localhost:4173
```

## Production (alekop.com) — read before deploying
- **Droplet:** SSH host `akop` (root). Shared with other sites (akop.com.br, akop.pro, isol, leo-madeiras): touch only alekop.com files.
- **Static only:** `/etc/nginx/sites-available/alekop.com` is a copy of `deploy/nginx-alekop.conf` and serves only this build from `/var/www/alekop.com/public_html`. No PHP, no fallback: any URL not in `dist/` returns 404 (`404.html`). Since 2026-12-17 the old Laravel posts, `/contato` and newsletter links no longer exist on alekop.com (the old app is archived in `/root/backup/` on the droplet). `robots.txt` comes from `public/robots.txt`. Certbot renews the certificate by webroot in this same folder (`/etc/letsencrypt/renewal/alekop.com.conf`): if the site ever moves, update that file and check with `certbot renew --cert-name alekop.com --dry-run`.
- **Other folders on the droplet are not this site:** `/var/www/akop.com.br/public_html` is akop.com.br, the AKOP Laravel app (repo `ale-kop/akop`, deployed with its own `Envoy.blade.php`, Supervisor workers `akop:*` that must keep running). Never touch it from this repo.
- **Publish content** (no nginx reload needed): `npm run deploy` (`deploy/deploy.sh`). It refuses unless you are on `main` with a clean tree equal to `origin/main`, runs the build, rsyncs `dist/` to `/var/www/alekop.com/public_html/` with `--delete`, hands the files to www-data and checks the live URLs below. `npm run deploy -- --dry-run` stops before publishing and lists what rsync would change. Keep the script and this section in sync.
- **One host:** `www.alekop.com` and plain http answer 301 to `https://alekop.com` (nginx since 2026-12-17); the certificate covers both names.
- **Change nginx:** edit `deploy/nginx-alekop.conf`, copy it to the server, run `nginx -t` and reload only if it passes; restore the previous file otherwise. Previous configs are backed up in `/root/nginx-backup/` on the droplet.
- **After any deploy, verify** (the script does it): `/`, `/robots.txt`, `/sitemap.xml` and `/opengraph-image.jpg` must return 200, and an unknown URL must return 404. When adding a page, add it to `rolldownOptions.input` in `vite.config.js`, `PAGES` in `deploy/deploy.sh` and `public/sitemap.xml`.
- Deploying and changing the server are outward-facing: do them only when the user asks.
- **Repo history:** `ale-kop/ale-kop` `main` was force-replaced on 2026-12-16 by this site; the old Laravel history lives in `ale-kop/akop` (local `~/projects/akop`, now the AKOP company site).

## Structure
- `index.html` — the only page (since 2026-12-17 `/sobre`, `/projetos` and `/clientes` were merged into it): meta tags and Person JSON-LD, avatar and theme toggle, bio text, photo deck, social links + e-mail and the "Alguns clientes e projetos" list (add a client by copying an `<li class="client">`). There is no nav menu.
- `404.html` — its header, footer and inline theme script are copies of the ones in `index.html`: change both.
- `css/style.css` — Tailwind import, `@theme`, and the few component classes for markup that repeats (`.client*`, `.deck-card`).
- `js/main.js` — entry, loaded by both pages. `js/theme.js` — light/dark toggle (`localStorage.theme`; no saved value means follow the system); the inline script in `<head>` applies the theme before first paint. `js/photo-deck.js` — a click moves the top card to the end; the look of each position comes from `.deck-card:nth-child()` in the CSS.
- `img/` — `avatar.webp`, `icon.jpg` (favicon), `photos/image-*.webp` (photo deck: only pictures of the work, no people's faces), `logos/` (clients).
- `public/` — files that need a fixed URL, copied as they are: `robots.txt`, `sitemap.xml`, `opengraph-image.jpg` (1200x630 share card, also the `image` of the JSON-LD).
- Name, e-mail, social links and description appear in the meta tags, the JSON-LD, the body and the footer: when one changes, update them all.
- `deploy/nginx-alekop.conf` — the nginx config for alekop.com (static only, see Production).
- `deploy/deploy.sh` — `npm run deploy` (see Production).

## Frontend rules
- **Keep it vanilla.** No framework, UI library or runtime dependency.
- **Follow the Spotlight look:** zinc palette, `teal-500` accents, `rounded-2xl` bordered panels. No second accent color.
- Tailwind utilities go in the HTML; create a class in `css/style.css` only for markup that repeats.
- Every color class needs its `dark:` counterpart.
- Client logos are drawn for a white background: always put them on a `bg-white` tile (`.client-logo`), even in dark mode.
- Reference images with root paths (`/img/...`) and always set `width`, `height` and `alt`.
