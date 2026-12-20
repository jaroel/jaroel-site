import { definePlugin } from "nitro";

// Internal Podman network bypasses nginx so X-Real-IP keeps the visitor IP.
const UMAMI_URL = process.env.UMAMI_URL ?? "http://umami:3000/api/send";
const UMAMI_WEBSITE_ID = "0b36fb62-719b-4f65-8474-7101c71d0ea0";
const UMAMI_HOSTNAME = "www.jaroel.nl";

function shouldTrackPageview(
  req: Request,
  res: Response,
  contentType: string | null,
) {
  return (
    Boolean(req.headers.get("user-agent")) &&
    req.method === "GET" &&
    req.headers.get("accept")?.includes("text/html") === true &&
    // Nitro internal request header; don't count build prerenders as
    // pageviews. Verify it still exists when upgrading Nitro.
    !req.headers.get("x-nitro-prerender") &&
    res.status === 200 &&
    contentType?.includes("text/html") === true
  );
}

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

export function handleSiteResponse(
  res: Response,
  event: { req: Request; url?: { pathname: string } },
) {
  const contentType = res.headers.get("content-type");
  if (!shouldTrackPageview(event.req, res, contentType)) return;

  const pathname = event.url?.pathname ?? new URL(event.req.url).pathname;
  void trackPageview(event.req, pathname);
}

export default definePlugin((nitroApp) => {
  if (import.meta.env?.PROD) {
    nitroApp.hooks.hook("response", handleSiteResponse);
  }
});
