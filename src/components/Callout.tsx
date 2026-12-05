import type { ReactNode } from "react";

const styles = {
  tip: { label: "Tip", className: "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10" },
  note: { label: "Note", className: "border-sky-500 bg-sky-50 dark:bg-sky-500/10" },
  warning: { label: "Watch out", className: "border-amber-500 bg-amber-50 dark:bg-amber-500/10" },
};

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof styles;
  title?: string;
  children: ReactNode;
}) {
  const style = styles[type];
  return (
    <div className={`my-6 rounded-r-lg border-l-4 px-5 py-1 ${style.className}`}>
      <p className="font-semibold">{title ?? style.label}</p>
      <div className="[&>p:first-child]:mt-0">{children}</div>
    </div>
  );
}
