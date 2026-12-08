# Webapp decisions

Decisions for the `frontend/webapp` prototype. Product rules live in the root
[`AGENTS.md`](../../AGENTS.md); this file covers how the web app is built,
served and deployed. Update it when those change.

## Scope

- Frontend-only prototype of the Create a Competition flow.
- No backend, authentication, database, real uploads, email delivery or
  persistence. Form state lives in React and is lost on reload.
- Simulated outcomes are labelled as such in the UI (demo link, demo PIN,
  "nothing is saved" on completion).
- Routes: `/` (entry page) and `/competitions/create`.

## Stack

- Next.js 16.5 (App Router), React 19, TypeScript.
- HeroUI 3.2.8 with Tailwind CSS 4.3.3, dark theme only.
- Inter via `next/font/google`, variable weights 100–900.
- Package manager: pnpm.

## Static export

- Production builds are a static site: `output: "export"` and
  `trailingSlash: true`.
- `pnpm build` writes the site to `out/`. Upload its contents to a static host;
  no Next.js runtime server is needed.
- `cacheComponents` and `partialPrefetching` are disabled because they are not
  supported with static export.
- Images use `images.unoptimized`; there is no server-side image optimiser.
- `output: "export"` is applied only outside `next dev`. Leaving it on during
  development makes every route return 404.

## Base path

- Development serves from the root: `basePath: ""`.
- Static builds are hosted in a sub-directory: `basePath: "/mberx"`.
- The value is set in `next.config.ts` and is baked into the build. Change it
  there and rebuild; it cannot be changed at runtime.
- `next/link` routes are prefixed automatically. Public files referenced as
  `/figma/...` are not. If any are added, prefix them with the base path.
- Do not set a custom `distDir`: with `output: "export"`, Next.js treats a
  custom `distDir` as the export destination instead of `out/`.

## Dev vs build

- `pnpm dev` serves http://localhost:3000.
- Dev and build share `.next`. Run `pnpm build` with the dev server stopped;
  building while dev is running corrupts its route state and every page starts
  returning 404. Restart dev after a build.

## Deploy

- `./deploy.sh [--dry-run] USER@HOST /absolute/remote/directory` uploads `out/`
  with rsync over SSH.
- The remote parent directory must exist and be writable; SSH keys and ports
  come from `~/.ssh/config`.
- The script does not delete remote files and refuses to run without
  `out/index.html`.
- With `basePath: "/mberx"`, deploy into the matching server sub-directory,
  for example `/var/www/html/mberx`.

## Create a Competition UI

- Six steps: Details, Welcome, Chat, Scoring, Prizes, Members.
- Feature steps appear only while their toggle is on; all toggles default off,
  so only Details and Members show initially.
- Every visible tab is selectable. Previous/Continue and the step count follow
  the visible steps.
- The step tabs stick to the top of the viewport; the step heading and count
  scroll with the page.
- The action bar is fixed to the bottom of the viewport on every step, aligned
  with the form column, with safe-area padding and enough page padding that the
  last control is never hidden.
- Members invitation controls (email, link, PIN) are always visible, regardless
  of the Details invitations toggle.
- Validation is deliberately absent for prototype testing; empty email input is
  ignored.
- Correct bonus and Joker rounds are configuration UI only; there is no scoring
  engine.

## Verification

Run before committing:

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

For UI changes, check the affected step at 375 px wide and at desktop width,
including the sticky tabs and fixed footer.

## Known gaps

- No automated tests.
- No persistence, so reloading loses the draft.
- Public asset paths are not base-path aware yet; only Next-generated assets
  and links are.
- The root `AGENTS.md` is Git-ignored, so decisions that must travel with the
  repo belong in this directory.
