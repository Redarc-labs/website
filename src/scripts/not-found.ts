import './editor-dev';
import { animate, createTimeline } from 'animejs';

const wrap = document.querySelector<HTMLElement>('.nf-stray');
const svg = wrap?.querySelector<SVGSVGElement>('.stray');
if (wrap && svg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // Walk in from the right, swapping leg frames, then stop and shrug.
  wrap.style.opacity = '0';
  let step = 0;
  svg.dataset.pose = 'walkA';
  const swap = setInterval(() => { svg.dataset.pose = step++ % 2 ? 'walkA' : 'walkB'; }, 160);
  const shrug = () => { clearInterval(swap); svg.dataset.pose = 'shrug'; };

  const arrive = createTimeline({ id: 'Stray arrives', delay: 300 });
  arrive.add(wrap, { id: 'Walk in', translateX: { from: 160, to: 0 }, duration: 1400, ease: 'outQuad' });
  arrive.add(wrap, { id: 'Step bob', translateY: [0, -4, 0, -4, 0], duration: 1400, ease: 'inOutSine' }, '<<');
  arrive.call({ id: 'Shrug pose', callback: shrug });
  arrive.add(wrap, { id: 'Shrug hop', translateY: [0, -6, 0], duration: 360, ease: 'outQuad' });
  arrive.init();
  animate(wrap, { id: 'Stray fade in', opacity: { from: 0, to: 1 }, duration: 300, delay: 300 });
}
