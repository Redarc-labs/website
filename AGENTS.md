<!-- BEGIN:animejs-editor-rules -->
Before writing animation code, read node_modules/@animatorkit/editor/docs/agents.md and follow its rules.
<!-- END:animejs-editor-rules -->

## Motion on this site

- Animation code lives in `src/scripts/*.ts`, one module per page or component, imported from a `<script>` tag in the `.astro` file. The editor saves only into JS/TS files, never into `.astro` files.
- Every motion module imports `./editor-dev` first. It loads the anime.js Editor under `astro dev` only; production builds drop it.
- To tune motion visually, run `npm run dev` and `npm run editor` side by side, then open the dev site. The editor's Vite plugin does not work under Astro, so the save server runs on its own (port 7348).
- Every `animate()`, `utils.set()`, timeline and timeline child has a literal id written like a short title, such as `'Logo nudge'`.
- Honour `prefers-reduced-motion` in every module, as the existing ones do.
- Brand motion rules (red segment, Stray) are in PRODUCT.md.

## Pages and content

- Papers, thesis claims, focus areas, open questions and people live in `src/data/research.ts`. The homepage, `/papers`, `/research` and `/team` all read from it.
- Blog posts are Markdown files in `src/content/blog/`. `how-to-write-a-post.md` is a draft template that never appears on the live site.
- The homepage forwards old section links (`/#papers`, `/#team`, `/#steered-affect` and so on) to their new pages; keep that map in `src/pages/index.astro` in step with any new section ids.
