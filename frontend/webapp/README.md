# MberX web prototype

Frontend-only Next.js prototype, built as a static website. Form state and
simulated actions run in the browser.

Build, base path, deploy and UI decisions are recorded in
[`../docs/webapp-decisions.md`](../docs/webapp-decisions.md).

## Development

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Build and deploy

```bash
pnpm build
```

Upload the contents of `out/` to your static host's web root. It contains the
HTML, JavaScript, CSS, fonts and images; no Next.js runtime server is needed.
Routes use directory indexes, including `competitions/create/index.html`, so
direct links work on hosts that serve `index.html` for directories.

For a local preview with Python 3 installed:

```bash
python3 -m http.server 3001 --bind [IP_ADDRESS] --directory out
```

Open http://localhost:3001/competitions/create/. Rebuild to preview changes.
The `next start` script is removed because production is served as static files.
Images are served directly, without the server-side image optimiser.

### Deploy over SSH

Build, preview the transfer, then upload:

```bash
pnpm build
./deploy.sh --dry-run [EMAIL] /var/www/mberx
./deploy.sh [EMAIL] /var/www/mberx
```

Requires local `rsync` and SSH, plus `rsync` on the remote server. The remote
parent directory must exist and the SSH user needs write access. Configure
custom ports and keys in `~/.ssh/config`; host aliases work too. The script
uploads the contents of `out/` without deleting existing remote files.

## Checks

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```
