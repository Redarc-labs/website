# Redarc Labs Site

This is the codebase for [redarclabs.com](https://redarclabs.com), built with [Astro](https://astro.build) and [Tailwind CSS v4](https://tailwindcss.com).

## Project Structure

```text
/
├── public/
│   ├── favicon.svg, favicon-32.png, apple-touch-icon.png
│   ├── logo.svg, mark.svg, mark.png    standalone brand files (for press, slides, other sites)
│   ├── og.png                          1200×630 social card
│   └── robots.txt
├── scripts/render-brand-assets.mjs     re-renders the PNGs in public/ from the SVGs
├── src/
│   ├── components/      Logo, HeroMark, Nav, Footer, ThemeToggle, Section, Entry, Arrow
│   ├── content/         markdown collections: curriculum, workshops, talks, research-log
│   ├── content.config.ts
│   ├── layouts/Base.astro
│   ├── lib/date.ts
│   ├── pages/           index, community, curriculum/, workshops/, talks, research-log/
│   └── index.css
├── docs/superpowers/    design spec and implementation plan for the 2026-09 rebrand
└── astro.config.mjs
```

## Brand

The mark is an open red arc around a triangle with a central point, a reduced form of the earlier yantra logo. On the site it is drawn inline by `src/components/Logo.astro` (mark + live Inter wordmark), so it follows the light/dark theme through CSS variables: the triangle uses `currentColor`, the arc and point use `--color-red`. Don't use `public/logo.svg` on the site itself; it exists for use elsewhere.

- Brand red: `#B83228` (light), `#E55B50` (dark)
- Type: Inter for text, JetBrains Mono for labels

If you change the mark, update the SVGs in `public/` and `Logo.astro` together, then run `node scripts/render-brand-assets.mjs` (needs Playwright with Chromium) to regenerate the PNGs.

## Page building blocks

- `Section.astro`: the standard section, a label column (eyebrow + title) beside the content. Put `first` on a page's opening section so it clears the nav and renders an `<h1>`.
- `Entry.astro`: the layout for a single curriculum module, cohort, or research-log entry.
- Shared classes live in `src/index.css` (`.meta`, `.lede`, `.body`, `.card`, `.ruled`, `.arrow-link`, `.tags`, …). Use them instead of inline styles.

## Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |

## Deployment

The site is statically generated (`output: 'static'`) and built with the Cloudflare adapter.

To deploy on Cloudflare Pages:

1. Connect your GitHub repository to Cloudflare Pages.
2. Set the framework preset to **Astro**.
3. **Build command:** `npm run build`
4. **Build output directory:** `dist`
