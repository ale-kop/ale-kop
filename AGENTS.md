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
4. **Git:** branch → `merge --no-ff` into `main` → push. Conventional commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`). Deploy is done by the user.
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

## Structure
- `src/lib/site.ts` — single source for name, e-mail, social links and the client list. Pages read from here; never hardcode the e-mail or social URLs elsewhere.
- `src/app/page.tsx` — home: hero + social links, photo strip (`Photos`), service cards (`Card`), contact card and client card.
- `src/app/sobre`, `src/app/projetos`, `src/app/clientes` — one folder per page, each exporting `metadata`.
- `src/components/` — Spotlight components (`Container`, `Card`, `Button`, `SimpleLayout`, `Header`, `Footer`, `SocialIcons`). The nav lives in both `Header.tsx` (mobile + desktop) and `Footer.tsx`: update all three lists when adding a page.
- `src/images/` — `avatar.jpg` (header), `portrait.jpg` (Sobre), `photos/image-1..5.jpg` (home strip), `logos/` (clients and AKOP).
- `src/app/icon.png` — favicon.
- `deploy/nginx-alekop.conf` — example server block.

## Frontend rules
- **Follow Spotlight.** Reuse its components and class patterns (zinc palette, `teal-500` accents, `rounded-2xl` bordered panels, `text-4xl sm:text-5xl` page titles). Don't add a UI library or a second accent color.
- Every color class needs its `dark:` counterpart.
- New list-style pages use `SimpleLayout` + `Card` like `projetos` and `clientes`.
- Client logos are PNGs drawn for a white background: always put them on a `bg-white` tile, even in dark mode.
- Use `next/image` with static imports, so width and height are known at build time.
