# Redarc Labs Site

This is the codebase for [redarclabs.com](https://redarclabs.com), built with [Astro](https://astro.build) and [Tailwind CSS v4](https://tailwindcss.com).

## Project Structure

```text
/
├── public/
│   ├── favicon.svg, favicon-32.png, apple-touch-icon.png
│   ├── logo.svg/png, mark.svg/png, wordmark.svg   standalone brand files (for press, slides, other sites)
│   ├── fonts/           self-hosted Sentient and Switzer (woff2)
│   ├── og.png                          1200×630 social card
│   └── robots.txt
├── scripts/render-brand-assets.mjs     writes every brand file in public/ from src/lib/logo.mjs
├── src/
│   ├── components/      Logo, HeroMark, Nav, Footer, ThemeToggle, Section, Entry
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

The name carries the idea: **red** is the misalignment, the **arc** is the whole story. The mark is an arc with one stretch pushed out of line in red. The wordmark is "redarc" drawn in one stroke weight from circles and stems; "labs" is set in Switzer beside it. Standing alone the wordmark's final c is red; in the lockup it is ink.

All geometry lives in `src/lib/logo.mjs` (`MARK`, a heavier `MARK_SMALL` for anything under 24 px, and `WORDMARK`). `src/components/Logo.astro` and `HeroMark.astro` draw it inline, so it follows the light/dark theme: ink parts use `currentColor`, the red segment uses `--color-red`. Don't use `public/logo.svg` on the site itself; it exists for use elsewhere.

- Brand red: `#B83228` (light), `#EE7466` (dark)
- Type: Sentient (headings) and Switzer (text and UI), both from Fontshare and self-hosted in `public/fonts/`, declared in `src/fonts.css`
- Motion: anime.js, in three places only: the homepage mark drawing in, the nav logo nudge on hover, and the curriculum arc. All respect reduced motion.

**Mascot: Stray.** The logo's red segment, walked off on its own, with dot eyes and thin ink limbs. Poses live in `src/lib/mascot.mjs` (stand, wave, walk, shrug, cheer, point, sit, sleep) and `src/components/Stray.astro` draws one: `<Stray pose="wave" size={88} />`. It belongs on teaching pages, cohort material, empty states and the 404 page; keep it off the homepage and away from the papers.

If you change the logo, edit `src/lib/logo.mjs`, then run `node scripts/render-brand-assets.mjs` (needs Playwright with Chromium) to rewrite the SVGs and PNGs in `public/`.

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
