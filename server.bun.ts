// Production server: static client assets plus one import — the built server
// bundle's `handleRequest`, an adapter-agnostic web `Request -> Response`
// handler that streams the SSR render, resolves hashed client assets through
// the build manifest, and (with serverFunctions enabled) serves the
// `/_server` endpoint too. Bun.serve is web-native, so the handler is used
// directly — no node <-> web plumbing. Static assets are served first from
// the same build. Nothing comes from node:* — `Bun.file`, `Bun.serve` and
// `import.meta.dir` are the whole platform.
import { handleRequest } from "./dist/server/server.js";

const port = Number(process.env.PORT) || 3000;
const clientRoot = `${import.meta.dir}/dist/client`;

// Internal Podman network bypasses nginx so X-Real-IP keeps the visitor IP.
const UMAMI_URL = process.env.UMAMI_URL ?? "http://umami:3000/api/send";
const UMAMI_WEBSITE_ID = "0b36fb62-719b-4f65-8474-7101c71d0ea0";
const UMAMI_HOSTNAME = "www.jaroel.nl";

async function trackPageview(req: Request, pathname: string) {
  const userAgent = req.headers.get("user-agent");
  if (!userAgent) return;

  const realIp = req.headers.get("x-real-ip");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "User-Agent": userAgent,
  };
  if (realIp) headers["X-Real-IP"] = realIp;

  await fetch(UMAMI_URL, {
    method: "POST",
    signal: AbortSignal.timeout(2000),
    headers,
    body: JSON.stringify({
      type: "event",
      payload: {
        website: UMAMI_WEBSITE_ID,
        hostname: UMAMI_HOSTNAME,
        url: pathname,
        title: pathname === "/resume" ? "Resumé - jaroel.nl" : "jaroel.nl",
      },
    }),
  }).catch(() => {});
}

Bun.serve({
  port,
  async fetch(req) {
    const url = new URL(req.url);

    // Static client assets first. `Bun.file` is a lazy, file-backed
    // Response body; `.type` is inferred from the file extension.
    if (url.pathname !== "/" && !url.pathname.includes("..")) {
      const file = Bun.file(clientRoot + url.pathname);
      if (await file.exists()) {
        // Hashed build assets never change under the same URL.
        const headers = url.pathname.startsWith("/assets/")
          ? { "Cache-Control": "public, max-age=31536000, immutable" }
          : undefined;
        return new Response(file, { headers });
      }
    }

    try {
      // The `options.event` seam: extra fields spread into the request event,
      // conventionally the platform's raw request as `nativeEvent`. Here Bun's
      // Request *is* web-native, so it doubles as nativeEvent and app code
      // reads it back via getRequestEvent().
      const response = await handleRequest(req, {
        event: { nativeEvent: req },
      });

      if (
        req.method === "GET" &&
        response.status === 200 &&
        req.headers.get("accept")?.includes("text/html")
      ) {
        void trackPageview(req, url.pathname);
      }

      return response;
    } catch (e) {
      console.error(e);
      return new Response(
        e instanceof Error ? e.message : "Internal Server Error",
        {
          status: 500,
        },
      );
    }
  },
});

console.log(`Server running at http://localhost:${port}`);
