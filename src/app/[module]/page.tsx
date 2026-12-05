import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TableOfContents } from "@/components/TableOfContents";
import { getModule, modules } from "@/content/modules";
import { getToc } from "@/lib/toc";

export function generateStaticParams() {
  return modules.map((m) => ({ module: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[module]">): Promise<Metadata> {
  const { module: slug } = await params;
  return { title: getModule(slug)?.title };
}

export default async function ModulePage({ params }: PageProps<"/[module]">) {
  const { module: slug } = await params;
  const mod = getModule(slug);
  if (!mod) notFound();

  const index = modules.indexOf(mod);
  const prev = modules[index - 1];
  const next = modules[index + 1];

  let content: React.ReactNode;
  let toc: Awaited<ReturnType<typeof getToc>> = [];
  if (mod.available) {
    const { default: Content } = await import(`@/content/${slug}.mdx`);
    content = <Content />;
    toc = await getToc(slug);
  } else {
    content = <ComingSoon />;
  }

  return (
    <div className="mx-auto flex max-w-7xl gap-10 px-4 py-10 sm:px-8">
      <main className="min-w-0 flex-1">
        <p className="mb-2 text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">Module {mod.number}</p>
        <h1 className="mb-3 text-4xl font-bold tracking-tight">{mod.title}</h1>
        <p className="mb-10 text-lg text-zinc-600 dark:text-zinc-400">{mod.description}</p>

        <article className="prose prose-zinc max-w-none dark:prose-invert prose-headings:scroll-mt-20 prose-h2:mt-16 prose-h2:border-t prose-h2:border-zinc-200 prose-h2:pt-10 prose-h3:mt-10 prose-code:before:content-none prose-code:after:content-none prose-a:text-fuchsia-700 dark:prose-a:text-fuchsia-300 dark:prose-h2:border-zinc-800">
          {content}
        </article>

        <div className="mt-16 flex justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          {prev ? <PagerLink href={`/${prev.slug}`} label="Previous" title={prev.title} /> : <span />}
          {next && <PagerLink href={`/${next.slug}`} label="Next" title={next.title} align="right" />}
        </div>
      </main>

      <aside className="hidden w-60 shrink-0 xl:block">
        <div className="sticky top-10 max-h-[calc(100vh-5rem)] overflow-y-auto pb-10">
          <TableOfContents items={toc} />
        </div>
      </aside>
    </div>
  );
}

function ComingSoon() {
  return (
    <div className="not-prose rounded-xl border border-dashed border-zinc-300 p-10 text-center text-zinc-500 dark:border-zinc-700">
      This module is coming soon.
    </div>
  );
}

function PagerLink({ href, label, title, align }: { href: string; label: string; title: string; align?: "right" }) {
  return (
    <Link
      href={href}
      className={`rounded-lg border border-zinc-200 px-4 py-3 hover:border-fuchsia-400 dark:border-zinc-800 ${align === "right" ? "text-right" : ""}`}
    >
      <span className="block text-xs text-zinc-500">{label}</span>
      <span className="font-medium">{title}</span>
    </Link>
  );
}
