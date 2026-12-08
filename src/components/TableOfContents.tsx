"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/toc";

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>();

  // Highlight the last heading that has scrolled past the top of the screen.
  // The 120px line must stay below where a clicked heading lands
  // (`scroll-padding-top` in globals.css, 80px).
  useEffect(() => {
    const ids = items.flatMap((i) => [i.id, ...i.children.map((c) => c.id)]);
    const headings = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    function update() {
      let current = headings[0]?.id;
      for (const h of headings) {
        if (h.getBoundingClientRect().top < 120) current = h.id;
        else break;
      }
      // At the bottom of the page the last headings can't scroll up to the top,
      // so keep the clicked one selected (or the last one).
      const page = document.documentElement;
      if (window.innerHeight + window.scrollY >= page.scrollHeight - 2) {
        const clicked = headings.find((h) => h.id === decodeURIComponent(location.hash.slice(1)));
        current =
          clicked && clicked.getBoundingClientRect().top >= 0 ? clicked.id : headings[headings.length - 1]?.id;
      }
      setActiveId(current);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, [items]);

  if (items.length === 0) return null;

  // The section containing the active heading stays expanded.
  const activeSection = items.find(
    (i) => i.id === activeId || i.children.some((c) => c.id === activeId),
  )?.id;

  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="mb-3 text-xs font-semibold tracking-wider text-zinc-500 uppercase">On this page</p>
      <ul className="space-y-1 border-l border-zinc-200 dark:border-zinc-800">
        {items.map((item) => (
          <li key={item.id}>
            <TocLink item={item} active={activeId === item.id} depth={0} />
            {item.children.length > 0 && activeSection === item.id && (
              <ul className="mt-1 mb-2 space-y-1">
                {item.children.map((child) => (
                  <li key={child.id}>
                    <TocLink item={child} active={activeId === child.id} depth={1} />
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

function TocLink({ item, active, depth }: { item: TocItem; active: boolean; depth: number }) {
  return (
    <a
      href={`#${item.id}`}
      className={`-ml-px block border-l py-1 ${depth === 0 ? "pl-4 font-medium" : "pl-7 text-[13px]"} ${
        active
          ? "border-fuchsia-600 text-fuchsia-700 dark:border-fuchsia-400 dark:text-fuchsia-300"
          : "border-transparent text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
      }`}
    >
      {item.title}
    </a>
  );
}
