import Link from "next/link";
import { modules } from "@/content/modules";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-8">
      <h1 className="mb-4 text-4xl font-bold tracking-tight">Learn Web Development</h1>
      <p className="mb-12 text-lg text-zinc-600 dark:text-zinc-400">
        Start with Module 1 and go in order. Each module builds on the one before it.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {modules.map((m) => (
          <Link
            key={m.slug}
            href={`/${m.slug}`}
            className="rounded-xl border border-zinc-200 p-5 transition hover:border-fuchsia-400 hover:shadow-sm dark:border-zinc-800"
          >
            <p className="mb-1 text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">
              Module {m.number}
              {!m.available && <span className="ml-2 text-zinc-400">· Coming soon</span>}
            </p>
            <h2 className="mb-1 text-lg font-semibold">{m.title}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{m.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
