# Agent notes

You own and maintain this codebase long-term. Design is up to you.

Repo: jaroel.nl personal site. Read `README.md` for layout and commands.

Stack: SolidJS 2 stable (`solid-js`, `@solidjs/web`, `@solidjs/router`, `@solidjs/meta`, `@solidjs/vite-plugin`) + `@solidjs/vite-plugin` SSR (`start: true`), `filesystem-routing`, Tailwind v4, Bun >=1.5.0. Migrated off solid-start. SolidStart docs and tutorials do not apply.

## Fast verification

- `bun run test --run` — full suite, 19 tests, under a second.
- `bun run typecheck` — Bun native type check (`bun check --no-script`).
- `bun run lint` — `oxlint.config.ts` extends `oxlint-tailwindcss/config` recommended rules (Tailwind entry `src/app.css`) plus `eslint-plugin-solid`.
- `bun run format:check` — `bun fmt`, Tailwind class sorting configured in `.oxfmtrc.json` against `src/app.css`.
- `bun run build` (Nitro outputs to `.output/`), `bun run compile`, then `PORT=3123 bun run start`.
- 404 check: `curl -s -o /dev/null -w '%{http_code}\n' localhost:3123/nope` should print `404`.

## Solid 2 is the source of truth

Installed skills ship with packages. Read before Solid work:

- `node_modules/solid-js/skills/solid-2.0/SKILL.md`
- `node_modules/solid-js/skills/solid-2.0-cheatsheet/SKILL.md`
- `node_modules/solid-js/skills/reactivity-diagnostics/SKILL.md`
- `node_modules/@solidjs/web/skills/server-components/SKILL.md`

Docs ship in packages too: `node_modules/solid-js/CHEATSHEET.md`, and https://v2.solidjs.com (`/llms.txt`). Check installed types before guessing:

- `node_modules/@solidjs/web/types/*.d.ts` — `httpStatus`, `getRequestEvent`, render APIs.
- `node_modules/@solidjs/router/dist/*.d.ts` — `createRouter`, `RouteDefinition`, `useLocation`. `A` component is gone; use `<a>`.
- `node_modules/filesystem-routing/types.d.ts` and `virtual:file-routes` — route generation.

Grep `.d.ts` files first. Only read `dist/*.js` when types are missing.

## Gotchas

- `nitro/vite` wraps Solid's SSR handler, builds standalone `.output/` server (Bun preset) with `.output/server/index.mjs` and `.output/public`. `bun run compile` makes single AOT executable `.output/server/jaroel-site` (`bun compile --trim`): 134MB → ~60MB; `bun run start` runs that binary. `bun run compile --no-aot --target=bun-linux-x64` still cross-compiles the JIT bundle. Nitro `serveStatic: "inline"` embeds public assets because compiled binaries cannot resolve `../public` from `$bunfs`; also caches decoded assets in memory, so static routes are faster than filesystem static serving. Do not run `dist/server/server.js` directly.
- `prerender.routes` prerenders `/`, `/resume`, `/secret` into `.output/public`. Add new pages to this list explicitly.
- `bun run start` needs prior `bun run build` and `bun run compile`. Keep `dist` out of production image. Docker builds Vite output natively on `$BUILDPLATFORM`, then copies only `.output/server` into a `$TARGETPLATFORM` stage and AOT-compiles there; runtime image gets only `/app/server` in distroless.
- Dev port is whatever Vite prints. Do not assume 3000 or 5173.
- `optimizeDeps.include` pre-bundles `@responsive-image/core`. Vite discovers it only after generated responsive-image module loads; without it, first dev start re-optimizes dependencies and invalidates devtools chunks already sent to browser.
- 404 status comes from `export const route = { preload: () => httpStatus(404) }` in `src/routes/[...404].tsx`, imported from `@solidjs/web`.
- Umami pageview tracking lives in `server/plugins/site.ts` as Nitro response hook, enabled in production builds only. `serverDir: "./server"` in `vite.config.ts` auto-registers it. Vitest config lives in `vite.config.ts` with Nitro plugin loaded so plugin tests can use `nitro` environment.
- Docker runtime image is distroless `cc-debian13` with only `/app/server` (trimmed AOT executable); no Bun runtime installed. Docker copies `package.json` + `bun.lock` and runs `bun install` before copying source, so dependency layer stays cached across source edits. Vite builder uses `oven/bun:1.5.0` on `$BUILDPLATFORM` (native): Vite 8.4+ inlines SIMD build of es-module-lexer for import-analysis plugin, and Bun/JSC does not enable WASM SIMD under emulated `linux/amd64`, so target-platform `vite build` fails with `wasm-simd is not enabled`. Build output is arch independent. `bun compile` AOT can only build for the platform Bun runs on, so a second stage on `$TARGETPLATFORM` compiles `.output/server/index.mjs`; on arm64 Macs targeting linux/amd64 that stage runs under emulation. `--no-compile-runtime` requires matching Bun at runtime, so keep embedded runtime for distroless. Builder runs `bun run format:check`, so `.oxfmtrc.json` stays in `.dockerignore` allowlist.

Keep this file current when stack, scripts, or layout change.
