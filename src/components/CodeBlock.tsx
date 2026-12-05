"use client";

import { useRef, type ComponentProps } from "react";
import { CopyButton } from "./CopyButton";

// Wraps every fenced code block from MDX (already highlighted by Shiki) with a copy button.
export function CodeBlock({ className, ...props }: ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);

  return (
    <div className="not-prose group relative my-6">
      <pre
        ref={ref}
        {...props}
        className={`${className ?? ""} overflow-x-auto rounded-xl border border-zinc-200 p-4 text-sm leading-relaxed dark:border-zinc-800`}
      />
      <div className="absolute top-2 right-2 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
        <CopyButton getText={() => ref.current?.textContent ?? ""} />
      </div>
    </div>
  );
}
