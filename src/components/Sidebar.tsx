"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { modules } from "@/content/modules";

export function Sidebar({ themeToggle }: { themeToggle: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-zinc-200 bg-white/90 px-4 py-3 backdrop-blur lg:hidden dark:border-zinc-800 dark:bg-zinc-950/90">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="rounded-md p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <Link href="/" className="font-semibold">
          Learn Web Dev
        </Link>
      </div>

      {open && (
        <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-zinc-200 bg-zinc-50 transition-transform lg:translate-x-0 dark:border-zinc-800 dark:bg-zinc-900 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 px-5 py-5">
          <span className="grid size-9 place-items-center rounded-lg bg-fuchsia-600 text-sm font-bold text-white">
            LP
          </span>
          <span className="font-semibold">Learn Web Dev</span>
        </Link>

        <nav className="flex-1 overflow-y-auto px-3">
          <p className="px-3 pb-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase">Modules</p>
          <ul className="space-y-1">
            {modules.map((m) => {
              const active = pathname === `/${m.slug}`;
              return (
                <li key={m.slug}>
                  <Link
                    href={`/${m.slug}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${
                      active
                        ? "bg-fuchsia-100 font-medium text-fuchsia-900 dark:bg-fuchsia-500/15 dark:text-fuchsia-200"
                        : "text-zinc-700 hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    }`}
                  >
                    <span
                      className={`grid size-6 shrink-0 place-items-center rounded-md text-xs font-semibold ${
                        active
                          ? "bg-fuchsia-600 text-white"
                          : "bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                      }`}
                    >
                      {m.number}
                    </span>
                    <span className="flex-1">{m.title}</span>
                    {!m.available && (
                      <span className="text-[10px] font-medium text-zinc-400 uppercase">Soon</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-zinc-200 p-3 dark:border-zinc-800">{themeToggle}</div>
      </aside>
    </>
  );
}
