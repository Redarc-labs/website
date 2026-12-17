// "Stray": the red segment of the logo, walked off on its own.
// Body = the logo's red segment (same curve and weight as MARK), with dot eyes
// and thin ink limbs. Coordinates: the body's midpoint is at (0, 0).
// Used by src/components/Stray.astro.

const R = 114, HALF = 17;
const f = (n) => Number(n.toFixed(2));
const p = (deg) => {
  const a = (deg * Math.PI) / 180;
  return `${f(R * Math.cos(a))} ${f(R - R * Math.sin(a))}`;
};

export const BODY = {
  d: `M${p(90 + HALF)}A${R} ${R} 0 0 1 ${p(90 - HALF)}`,
  stroke: 28,
};

// Shoulders sit on the body's ends; hips under its middle.
const SL = [-32, 4], SR = [32, 4], HL = [-9, 15], HR = [9, 15];
const seg = ([x, y], ...pts) => `M${x} ${y}` + pts.map(([a, b]) => `L${a} ${b}`).join('');

/**
 * Each pose: arms and legs as polylines (absolute points), eye style,
 * and a body tilt in degrees.
 */
export const POSES = {
  stand: {
    eyes: 'dot',
    armL: seg(SL, [-42, 16]), armR: seg(SR, [42, 16]),
    legL: seg(HL, [-11, 34]), legR: seg(HR, [11, 34]),
  },
  wave: {
    eyes: 'dot',
    armL: seg(SL, [-42, 16]), armR: seg(SR, [42, -6], [46, -20]),
    legL: seg(HL, [-11, 34]), legR: seg(HR, [11, 34]),
  },
  walkA: {
    eyes: 'dot', look: [2, 0],
    armL: seg(SL, [-40, 15]), armR: seg(SR, [44, 10]),
    legL: seg(HL, [-18, 33]), legR: seg(HR, [16, 33]),
  },
  walkB: {
    eyes: 'dot', look: [2, 0],
    armL: seg(SL, [-44, 10]), armR: seg(SR, [40, 15]),
    legL: seg(HL, [-4, 34]), legR: seg(HR, [4, 34]),
  },
  shrug: {
    eyes: 'dot', look: [0, -1],
    armL: seg(SL, [-44, 8], [-50, -4]), armR: seg(SR, [44, 8], [50, -4]),
    legL: seg(HL, [-11, 34]), legR: seg(HR, [11, 34]),
  },
  cheer: {
    eyes: 'happy',
    armL: seg(SL, [-42, -8], [-46, -20]), armR: seg(SR, [42, -8], [46, -20]),
    legL: seg(HL, [-16, 33]), legR: seg(HR, [16, 33]),
  },
  point: {
    eyes: 'dot', look: [2, 0],
    armL: seg(SL, [-42, 16]), armR: seg(SR, [52, 2]),
    legL: seg(HL, [-11, 34]), legR: seg(HR, [11, 34]),
  },
  sit: {
    eyes: 'dot',
    armL: seg(SL, [-40, 18]), armR: seg(SR, [40, 18]),
    legL: seg(HL, [-14, 26], [-12, 36]), legR: seg(HR, [6, 26], [8, 36]),
  },
  sleep: {
    eyes: 'closed',
    armL: '', armR: '', legL: '', legR: '',
  },
};
