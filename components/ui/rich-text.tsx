import Markdoc from "@markdoc/markdoc";
import * as React from "react";
import type { RichText as Tree } from "@/lib/content";

export function RichText({ content, className = "" }: { content: Tree; className?: string }) {
  return <div className={`prose-calm ${className}`}>{Markdoc.renderers.react(content, React)}</div>;
}
