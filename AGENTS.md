# Agent notes

You are the owner and long-term maintainer of this codebase, and its design is
up to you.

Repo: jaroel.nl personal site. Read `README.md` for layout and commands.

Stack: SolidJS 2 stable (`2.0.0` for `solid-js`, `@solidjs/web`,
`@solidjs/router`, `@solidjs/meta`, `@solidjs/vite-plugin`) + `@solidjs/vite-plugin`
SSR (`start: true`),
`filesystem-routing`, Tailwind v4, Bun >=1.5.0. Migrated off solid-start;
SolidStart docs and tutorials do not apply here.

## Fast verification

- `bun run test --run` — full suite, 19 tests, under a second.
- `bun run typecheck` — Bun's native type check (`bun check --no-script`).
- `bun run lint` — `oxlint.config.ts` extends `oxlint-tailwindcss/config`
  recommended rules (Tailwind entry point `src/app.css`) alongside
  `eslint-plugin-solid`.
- `bun run format:check` — `bun fmt` with Tailwind class sorting configured in
  `.oxfmtrc.json` against `src/app.css`.
- `bun run build` (Nitro outputs to `.output/`), `bun run compile`, then
  `PORT=3123 bun run start`.
- 404 check: `curl -s -o /dev/null -w '%{http_code}\n' localhost:3123/nope`
  should print `404`.

## Solid 2 is the source of truth

Installed skills ship with the packages. Read them before Solid work:

- `node_modules/solid-js/skills/solid-2.0/SKILL.md`
- `node_modules/solid-js/skills/solid-2.0-cheatsheet/SKILL.md`
- `node_modules/solid-js/skills/reactivity-diagnostics/SKILL.md`
- `node_modules/@solidjs/web/skills/server-components/SKILL.md`

Docs ship in the packages too: `node_modules/solid-js/CHEATSHEET.md`, and
https://v2.solidjs.com (`/llms.txt`). Check installed types before guessing:

- `node_modules/@solidjs/web/types/*.d.ts` — `httpStatus`, `getRequestEvent`,
  render APIs.
- `node_modules/@solidjs/router/dist/*.d.ts` — `createRouter`,
  `RouteDefinition`, `useLocation`. The `A` component is gone; use `<a>`.
- `node_modules/filesystem-routing/types.d.ts` and `virtual:file-routes` —
  route generation.

Grep the `.d.ts` files first. Only read `dist/*.js` when types are missing.

## Gotchas

- `nitro/vite` wraps Solid's SSR handler and builds a standalone `.output/`
  server (Bun preset) with `.output/server/index.mjs` and `.output/public`.
  `bun run compile` turns it into a single executable
  `.output/server/jaroel-site` (experimental `--trim`): 134MB → 72.7MB;
  `bun run start` runs that binary. Nitro `serveStatic: "inline"` embeds public
  assets because compiled binaries cannot resolve `../public` from `$bunfs`;
  it also caches decoded assets in memory, so static routes are faster than
  filesystem static serving. Do not run `dist/server/server.js` directly.
- `prerender.routes` prerenders `/`, `/resume`, and `/secret` into
  `.output/public`. Add new pages to this list explicitly.
- `bun run start` needs a prior `bun run build` and `bun run compile`. Keep
  `dist` out of the production image. Docker cross-compiles the executable for
  `$TARGETARCH` (`amd64` → `bun-linux-x64`, `arm64` → `bun-linux-arm64`) and
  copies only `/app/server` into the distroless runtime image.
- Dev port is whatever Vite prints. Do not assume 3000 or 5173.
- `optimizeDeps.include` pre-bundles `@responsive-image/core`. Vite discovers it
  only after the generated responsive-image module loads; without it, the first
  dev start re-optimizes dependencies and invalidates devtools chunks already
  sent to the browser.
- 404 status comes from `export const route = { preload: () => httpStatus(404) }`
  in `src/routes/[...404].tsx`, imported from `@solidjs/web`.
- Umami pageview tracking lives in `server/plugins/site.ts` as a Nitro
  response hook, enabled in production builds only. `serverDir: "./server"` in
  `vite.config.ts` auto-registers it. Vitest config lives in `vite.config.ts`
  with the Nitro plugin loaded so plugin tests can use the `nitro` environment.
- The Docker runtime image is distroless `cc-debian13` with only `/app/server`
  (the trimmed compiled executable); no Bun runtime is installed. Docker copies
  `package.json` + `bun.lock` and runs `bun install` before copying the source,
  so the dependency layer stays cached across source edits. The Docker builder
  uses `oven/bun:1.5.0`, runs on `$BUILDPLATFORM` (native), and cross-compiles
  the executable for
  `$TARGETARCH`: Vite 8.4+ inlines a SIMD build of es-module-lexer for the
  import-analysis plugin, and Bun/JSC does not enable WASM SIMD under emulated
  `linux/amd64`, so a target-platform builder fails `vite build` with
  `wasm-simd is not enabled`. Build output is arch independent. The builder
  runs `bun run format:check`, so `.oxfmtrc.json` stays in the `.dockerignore`
  allowlist.

Keep this file current when the stack, scripts, or layout change.
