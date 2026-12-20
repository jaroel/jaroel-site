# jaroel.nl

Personal site. SolidJS 2 with SSR through `@solidjs/vite-plugin`,
file-based routes via `filesystem-routing`, Tailwind CSS v4, Bun.

## Commands

Use Bun >=1.5.0 (repo has `bun.lock`).

```bash
bun install
bun run dev          # Vite dev server; use the URL it prints
bun run build        # Nitro production build into .output/
bun run compile      # trimmed single AOT executable (.output/server/jaroel-site, ~60MB)
bun run start        # compiled prod server; build + compile first
bun run test --run   # Vitest suite, <1s
bun run lint         # oxlint
bun run typecheck    # bundle-wide type check (bun check)
bun run format       # bun fmt (Tailwind classes sorted)
```

## Layout

- `src/app.tsx` — root component: router + layout (lowercase filename)
- `src/routes/*.tsx` — file routes. Default export is the page; optional
  `export const route` for `preload`/`httpStatus` (see `[...404].tsx`)
- `src/components/` — shared components, tests beside them
- `src/test/mount.tsx` — shared test mount/cleanup helper
- `src/counter-state.ts` — counter signal + context; created per render in
  `app.tsx` so SSR requests never share it
- `src/app.css` — Tailwind entry
- `.oxfmtrc.json` — `bun fmt` config: Tailwind class sorting from `src/app.css`
- `oxlint.config.ts` — oxlint config: Solid + Tailwind recommended rules
- `vite.config.ts` — solid SSR + tailwind + fileRoutes + responsiveImage +
  Nitro plugins + Vitest config
- `server/plugins/site.ts` — Nitro response hook for Umami pageview tracking
- `.output/` — Nitro production server + static assets (build), plus compiled
  `server/jaroel-site` binary (compile)
- `build.sh`, `push.sh`, `deploy.sh`, `Dockerfile` — Docker build, registry
  push, server restart

## Production notes

`vite.config.ts` sets Nitro `serveStatic: "inline"`: public assets are embedded
in the server bundle, so the compiled binary works standalone and static routes
serve from memory. `bun run compile` uses `bun compile` (experimental AOT) with
`--trim` to drop unused runtime APIs (134MB → ~60MB); smoke test routes after
changing flags. `--no-aot` falls back to the JIT bundle and supports
`--target=bun-linux-x64` cross-compilation. Docker pins builder image
`oven/bun:1.5.0`: Vite builds native on `$BUILDPLATFORM`, then a
`$TARGETPLATFORM` stage AOT-compiles `.output/server/index.mjs` (emulated on
arm64 Macs targeting amd64) and runs the standalone binary directly in distroless
`cc-debian13` without a Bun runtime install.

## Not used

solid-start, vinxi, npm/yarn/pnpm, `app.config.*`, `tailwind.config.cjs`
(Tailwind v4 config lives in CSS). Don't follow old SolidStart docs for this
repo. Formatting uses `bun fmt` with Tailwind class sorting. Keep `oxlint`/
Vitest instead of `bun lint`/`bun test`: they cover Solid v2 + Tailwind lint
rules and the Vite JSX/virtual-module pipeline. `bun check` is used for
typecheck.
