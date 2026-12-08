<img src="assets/icon.svg" width="64" height="64" alt="">

# learning-platform

Created in [T3 Code](https://t3.codes).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

## Adding content

- Modules (left sidebar) are listed in `src/content/modules.ts`.
- Each module's lesson is `src/content/<slug>.mdx`. Set `available: true` in `modules.ts` once the file exists.
- `##` headings become the big titles in the right sidebar and `###` headings their subtitles.
- Components you can use in any `.mdx` file without importing them:
  - ``<Playground code={`...html...`} height={260} />``: editable code with a **Preview** button (code left, result right). Add `lockCode="..."` to show only the result until that code is typed.
  - `<Callout type="tip | note | warning" title="...">...</Callout>`
  - `<WebLayersDemo />`: the HTML / CSS / JavaScript layers demo.
- Fenced code blocks tagged `html`, `css` or `js` are highlighted and get a Copy button.
