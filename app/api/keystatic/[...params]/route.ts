import { makeRouteHandler } from "@keystatic/next/route-handler";
import config, { editorEnabled } from "@/keystatic.config";

const handler = makeRouteHandler({ config });
const notFound = () => new Response("Not Found", { status: 404 });

export const GET = editorEnabled ? handler.GET : notFound;
export const POST = editorEnabled ? handler.POST : notFound;
