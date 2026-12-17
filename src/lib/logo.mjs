// Single source of truth for the Redarc Labs logo geometry.
// Used by Logo.astro, HeroMark.astro and scripts/render-brand-assets.mjs.
//
// The mark: the whole story drawn as an arc, with the one stretch that went
// out of line in red. Red = misalignment, arc = the whole story.
// The wordmark: "redarc" drawn from circles and stems in one stroke weight.

const f = (n) => Number(n.toFixed(2));
const pt = (cx, cy, r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [f(cx + r * Math.cos(a)), f(cy - r * Math.sin(a))];
};
// Clockwise arc (decreasing angle) from a0 to a1 degrees.
const arc = (cx, cy, r, a0, a1) => {
  const [x0, y0] = pt(cx, cy, r, a0);
  const [x1, y1] = pt(cx, cy, r, a1);
  return `M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}`;
};

function buildMark({ stroke, r, shift, gap, half }) {
  const cx = 128, cy = 182;
  return {
    stroke,
    shift,
    ink: [arc(cx, cy, r, 180, 90 + half + gap), arc(cx, cy, r, 90 - half - gap, 0)],
    red: arc(cx, cy, r + shift, 90 + half, 90 - half),
    // Where the red segment would sit if it were in line (for animation).
    redInLine: arc(cx, cy, r, 90 + half, 90 - half),
    viewBox: `${cx - r - stroke / 2 - 2} ${f(cy - r - shift - stroke / 2 - 4)} ${2 * r + stroke + 4} ${f(r + shift + stroke / 2 + 4)}`,
  };
}

/** Standard mark, for 24 px and up. */
export const MARK = buildMark({ stroke: 28, r: 90, shift: 24, gap: 6, half: 17 });
/** Heavier cut for favicons and anything under 24 px. */
export const MARK_SMALL = buildMark({ stroke: 40, r: 84, shift: 30, gap: 9, half: 21 });

function buildWordmark() {
  const s = 16, R = 43, cy = 150, base = 200, xh = 100;
  const ink = [];
  let red = '';
  const r_ = (x) => {
    const sx = x + s / 2;
    ink.push(`M${sx} ${base}V${xh}`);
    ink.push(`M${sx} ${cy - 6}A${R - 7} ${R - 7} 0 0 1 ${sx + R - 7} ${xh + s / 2}`);
    return sx + R - 7;
  };
  const e_ = (x) => {
    const cx = x + R + s / 2, a = (38 * Math.PI) / 180;
    ink.push(`M${cx - R} ${cy}H${cx + R}A${R} ${R} 0 1 0 ${f(cx + R * Math.cos(a))} ${f(cy + R * Math.sin(a))}`);
    return cx + R + s / 2;
  };
  const bowlStem = (x, top) => {
    const cx = x + R + s / 2;
    ink.push(`M${cx - R} ${cy}A${R} ${R} 0 1 0 ${cx + R} ${cy}A${R} ${R} 0 1 0 ${cx - R} ${cy}`);
    ink.push(`M${cx + R} ${top}V${base}`);
    return cx + R + s / 2;
  };
  const c_ = (x) => {
    const cx = x + R + s / 2, a = (42 * Math.PI) / 180;
    red = `M${f(cx + R * Math.cos(a))} ${f(cy - R * Math.sin(a))}A${R} ${R} 0 1 0 ${f(cx + R * Math.cos(a))} ${f(cy + R * Math.sin(a))}`;
    return cx + R * Math.cos(a) + s / 2;
  };
  let x = 8;
  x = r_(x) + 12; x = e_(x) + 16; x = bowlStem(x, 40) + 16; x = bowlStem(x, xh) + 16; x = r_(x) + 12; x = c_(x);
  const width = Math.ceil(x + 8);
  // Box runs from the ascender (y 40) to just under the baseline, with room for overshoot.
  return { stroke: s, ink, red, width, viewBox: `0 32 ${width} 178` };
}

/** "redarc" wordmark. In the lockup the c is ink; standing alone it is red. */
export const WORDMARK = buildWordmark();
