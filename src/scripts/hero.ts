import './editor-dev';
import { createDrawable, createTimeline, utils } from 'animejs';

const root = document.documentElement;
const mark = document.querySelector<SVGSVGElement>('.hero-mark');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (mark && !reduce) {
  const seg = mark.querySelector<SVGPathElement>('.hm-seg')!;
  // How far the red segment sits out of line, in viewBox units; set in the markup.
  const shift = Number(seg.dataset.shift ?? 24);
  const ink = createDrawable(mark.querySelectorAll('.hm-ink'));
  // Start: nothing drawn, segment sitting in line with the arc.
  utils.set(ink, { id: 'Mark hidden', draw: '0 0', opacity: 0 });
  utils.set(seg, { id: 'Segment in line', translateY: shift, opacity: 0 });
  root.classList.add('hm-ready');

  const intro = createTimeline({ id: 'Hero mark', delay: 250 });
  intro.set(ink, { id: 'Ink show', opacity: 1 }, 0);
  intro.add(ink, { id: 'Arc draw', draw: ['0 0', '0 1'], duration: 900, ease: 'inOutQuart' }, 1);
  intro.add(seg, { id: 'Segment fade', opacity: { from: 0, to: 1 }, duration: 250, ease: 'linear' }, '-=200');
  // The stretch that went wrong slides out of line.
  intro.add(seg, { id: 'Segment lift', translateY: { from: shift, to: 0 }, duration: 700, ease: 'outBack(1.6)' }, '+=250');
  intro.init();
} else {
  root.classList.add('hm-ready');
}
