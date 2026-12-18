import './editor-dev';
import { animate } from 'animejs';

// Stray waves once on arrival, and again when pointed at.
const fig = document.querySelector<HTMLElement>('.intro-stray');
const arm = fig?.querySelector<SVGPathElement>('.stray-pose[data-name="wave"] .stray-arm-r');
if (fig && arm && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const wave = () => animate(arm, {
    id: 'Stray wave',
    rotate: [0, -22, 8, -22, 0],
    duration: 1100,
    ease: 'inOutSine',
  });
  setTimeout(wave, 500);
  fig.addEventListener('mouseenter', wave);
}
