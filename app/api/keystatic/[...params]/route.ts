import { makeRouteHandler } from "@keystatic/next/route-handler";
import config, { editorEnabled } from "@/keystatic.config";

// Built on first request: in GitHub mode makeRouteHandler throws without the runtime-only
// secrets, and `next build` loads this module while the image is built without them.
let handler: ReturnType<typeof makeRouteHandler> | undefined;
const keystatic = () => (handler ??= makeRouteHandler({ config }));
const notFound = async () => new Response("Not Found", { status: 404 });

/**
 * Behind a proxy, request.url carries the container's bind address (https://0.0.0.0:3000), and
 * Keystatic builds the GitHub OAuth redirect_uri from it. Use the browser's host instead.
 * Spoofing these headers is harmless: GitHub only accepts redirect URIs registered on the app.
 */
function withPublicOrigin(req: Request) {
  const url = new URL(req.url);
  const first = (name: string) => req.headers.get(name)?.split(",")[0].trim();
  const proto = first("x-forwarded-proto");
  const protocol = proto === "http" || proto === "https" ? `${proto}:` : url.protocol;
  const host = first("x-forwarded-host") ?? first("host") ?? url.host;
  // Built fresh: assigning url.host without a port would keep the container's port.
  const publicUrl = new URL(`${url.pathname}${url.search}`, `${protocol}//${host}`);
  return publicUrl.href === req.url ? req : new Request(publicUrl, req);
}

export const GET = editorEnabled ? (req: Request) => keystatic().GET(withPublicOrigin(req)) : notFound;
export const POST = editorEnabled ? (req: Request) => keystatic().POST(withPublicOrigin(req)) : notFound;
