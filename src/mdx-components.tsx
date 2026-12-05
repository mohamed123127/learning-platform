import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/Callout";
import { CodeBlock } from "@/components/CodeBlock";
import { Playground } from "@/components/Playground";
import { WebLayersDemo } from "@/components/WebLayersDemo";

// Components available in every .mdx file without importing them.
const components: MDXComponents = {
  pre: CodeBlock,
  Callout,
  Playground,
  WebLayersDemo,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
