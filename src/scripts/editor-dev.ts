// Loads the anime.js Editor before any animation is created, under `astro dev`
// only. Every motion module imports this first. Production builds drop it.
if (import.meta.env.DEV) await import('@animatorkit/editor');

export {};
