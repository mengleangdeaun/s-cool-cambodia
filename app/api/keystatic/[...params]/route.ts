import { makeRouteHandler } from "@keystatic/next/route-handler";
import config, { editorEnabled } from "@/keystatic.config";

// Built on first request: in GitHub mode makeRouteHandler throws without the runtime-only
// secrets, and `next build` loads this module while the image is built without them.
let handler: ReturnType<typeof makeRouteHandler> | undefined;
const keystatic = () => (handler ??= makeRouteHandler({ config }));
const notFound = async () => new Response("Not Found", { status: 404 });

export const GET = editorEnabled ? (req: Request) => keystatic().GET(req) : notFound;
export const POST = editorEnabled ? (req: Request) => keystatic().POST(req) : notFound;
