import './editor-dev';
import { animate, stagger } from 'animejs';

const arc = document.querySelector<SVGSVGElement>('.course-arc');
if (arc) {
  const paths = [...arc.querySelectorAll<SVGPathElement>('path')];
  const byId = new Map(paths.map(p => [p.dataset.module, p]));

  // Hovering or focusing a module lights its stretch of the arc.
  document.querySelectorAll<HTMLElement>('.module').forEach(row => {
    const seg = byId.get(row.dataset.module);
    if (!seg) return;
    const on = () => seg.classList.add('on');
    const off = () => seg.classList.remove('on');
    row.addEventListener('mouseenter', on);
    row.addEventListener('mouseleave', off);
    row.addEventListener('focus', on);
    row.addEventListener('blur', off);
  });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    animate(paths, {
      id: 'Course arc in',
      opacity: { from: 0, to: 1 },
      translateY: { from: 6, to: 0 },
      delay: stagger(70, { start: 150 }),
      duration: 420,
      ease: 'outQuad',
    });
  }
}
