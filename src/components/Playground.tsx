"use client";

import { html } from "@codemirror/lang-html";
import { githubDark, githubLight } from "@uiw/codemirror-theme-github";
import CodeMirror from "@uiw/react-codemirror";
import { useEffect, useMemo, useState } from "react";
import { useIsDark } from "@/lib/useIsDark";
import { CopyButton } from "./CopyButton";

const extensions = [html()];

// Links in examples are only examples: clicking them must not open anything.
// Links to a section inside the example (href="#id") still scroll to it.
const linkGuard = `<script>
document.addEventListener("click", function (event) {
  var link = event.target.closest && event.target.closest("a[href]");
  if (!link) return;
  event.preventDefault();
  var href = link.getAttribute("href");
  var section = href.charAt(0) === "#" && document.getElementById(href.slice(1));
  if (section) window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY);
});
</script>`;

// Added only to the preview, not to the code the student sees.
// It goes after the doctype (if any) so the doctype stays first.
function toPreview(code: string) {
  return code.replace(/^(\s*<!doctype[^>]*>)?/i, (doctype) => doctype + linkGuard);
}

// An editable HTML example. "Preview" splits it into code (left) and the live result (right).
export function Playground({
  code,
  title = "HTML",
  height = 260,
  lockCode,
}: {
  code: string;
  title?: string;
  height?: number;
  // When set, only the result is shown until the student types this code.
  // It only stops casual peeking: it can be found with the browser tools.
  lockCode?: string;
}) {
  const initial = useMemo(() => dedent(code), [code]);
  const [value, setValue] = useState(initial);
  const [rendered, setRendered] = useState(initial);
  const [showPreview, setShowPreview] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const isDark = useIsDark();

  // Update the preview shortly after the student stops typing.
  useEffect(() => {
    const t = setTimeout(() => setRendered(value), 300);
    return () => clearTimeout(t);
  }, [value]);

  const changed = value !== initial;

  if (lockCode && !unlocked) {
    return (
      <div className="not-prose my-6 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        <UnlockForm
          lockCode={lockCode}
          onUnlock={() => {
            setUnlocked(true);
            setShowPreview(true);
          }}
        />
        <div className="bg-zinc-50 px-3 py-1 text-xs text-zinc-500 dark:bg-zinc-900">Result</div>
        <iframe
          title="Preview"
          srcDoc={toPreview(initial)}
          sandbox="allow-scripts allow-modals allow-forms"
          className="w-full bg-white"
          style={{ height }}
        />
      </div>
    );
  }

  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
      <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900">
        <span className="text-xs font-semibold text-zinc-500">{title}</span>
        <span className="text-xs text-zinc-400">· editable</span>
        <div className="ml-auto flex items-center gap-2">
          {changed && (
            <button
              type="button"
              onClick={() => setValue(initial)}
              className="rounded-md px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-200 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Reset
            </button>
          )}
          <CopyButton getText={() => value} />
          <button
            type="button"
            onClick={() => setShowPreview((s) => !s)}
            className={`rounded-md px-3 py-1 text-xs font-semibold ${
              showPreview
                ? "bg-zinc-200 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-100"
                : "bg-fuchsia-600 text-white hover:bg-fuchsia-700"
            }`}
          >
            {showPreview ? "Hide preview" : "▶ Preview"}
          </button>
        </div>
      </div>

      <div className={showPreview ? "grid md:grid-cols-2" : ""}>
        <div className="min-w-0">
          <CodeMirror
            value={value}
            onChange={setValue}
            extensions={extensions}
            theme={isDark ? githubDark : githubLight}
            height={`${height}px`}
            basicSetup={{ foldGutter: false, highlightActiveLine: false }}
          />
        </div>
        {showPreview && (
          <div className="flex min-w-0 flex-col border-t border-zinc-200 md:border-t-0 md:border-l dark:border-zinc-800">
            <div className="bg-zinc-50 px-3 py-1 text-xs text-zinc-500 dark:bg-zinc-900">Result</div>
            <iframe
              title="Preview"
              srcDoc={toPreview(rendered)}
              sandbox="allow-scripts allow-modals allow-forms"
              className="w-full flex-1 bg-white"
              style={{ minHeight: height }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function UnlockForm({ lockCode, onUnlock }: { lockCode: string; onUnlock: () => void }) {
  const [entry, setEntry] = useState("");
  const [wrong, setWrong] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (entry.trim().toUpperCase() === lockCode.toUpperCase()) onUnlock();
        else setWrong(true);
      }}
      className="flex flex-wrap items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-3 py-3 dark:border-zinc-800 dark:bg-zinc-900"
    >
      <span className="mr-auto text-sm font-semibold">🔒 The code is locked</span>
      <input
        value={entry}
        onChange={(event) => {
          setEntry(event.target.value);
          setWrong(false);
        }}
        aria-label="Unlock code"
        placeholder="Unlock code"
        autoComplete="off"
        className="rounded-md border border-zinc-300 bg-white px-3 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-950"
      />
      <button type="submit" className="rounded-md bg-fuchsia-600 px-3 py-1 text-sm font-semibold text-white hover:bg-fuchsia-700">
        Unlock
      </button>
      {wrong && (
        <p role="alert" className="w-full text-right text-sm text-red-600 dark:text-red-400">
          Wrong code. Ask your teacher.
        </p>
      )}
    </form>
  );
}

// Removes the shared leading indentation so examples can be indented in MDX.
function dedent(text: string) {
  const lines = text.replace(/^\n+|\s+$/g, "").split("\n");
  const indent = Math.min(
    ...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length),
  );
  return lines.map((l) => l.slice(indent)).join("\n");
}
