// The list of modules shown in the left sidebar, in order.
// To add a module: add an entry here and create `src/content/<slug>.mdx`.
export type Module = {
  slug: string;
  number: number;
  title: string;
  description: string;
  available: boolean;
};

export const modules: Module[] = [
  {
    slug: "intro-to-web",
    number: 1,
    title: "Introduction to the Web",
    description: "HTML, CSS and JavaScript: what each one does and how they work together.",
    available: true,
  },
  {
    slug: "html",
    number: 2,
    title: "HTML",
    description: "Structure web pages with HyperText Markup Language.",
    available: true,
  },
  {
    slug: "css",
    number: 3,
    title: "CSS",
    description: "Style web pages: colors, fonts, spacing and layout.",
    available: false,
  },
  {
    slug: "javascript",
    number: 4,
    title: "JavaScript",
    description: "Make web pages interactive.",
    available: false,
  },
];

export function getModule(slug: string) {
  return modules.find((m) => m.slug === slug);
}
