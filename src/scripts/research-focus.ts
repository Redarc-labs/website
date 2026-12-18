import './editor-dev';
import { animate } from 'animejs';

document.querySelectorAll<HTMLElement>('.rf').forEach((root) => {
  const angles: number[] = JSON.parse(root.dataset.angles!);
  const cx = +root.dataset.cx!, cy = +root.dataset.cy!, r = +root.dataset.r!, k = +root.dataset.k!;
  const g = root.querySelector<SVGGElement>('.rf-stray')!;
  const stray = g.querySelector<SVGSVGElement>('.stray')!;
  const items = [...root.querySelectorAll<HTMLElement>('.rf-item')];
  const marks = [...root.querySelectorAll<SVGElement>('.rf-stop')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = window.matchMedia('(width >= 1024px)');

  // Stray stands on the outside of the arc and leans half the slope, so it
  // reads as walking over the curve rather than sliding off it.
  const state = { a: 90, face: 1 };
  const place = () => {
    const t = (state.a * Math.PI) / 180;
    const x = cx + r * Math.cos(t), y = cy - r * Math.sin(t);
    const lean = (90 - state.a) * 0.5;
    g.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${lean.toFixed(2)}) scale(${(state.face * k).toFixed(2)} ${k})`);
  };

  const select = (i: number) => {
    items.forEach((el, j) => el.classList.toggle('on', j === i));
    marks.forEach((m) => m.classList.toggle('on', Number(m.dataset.i) === i));
  };

  let target = 90;
  let walk: ReturnType<typeof animate> | null = null;
  let legs = 0;
  const rest = (pose: string) => { clearInterval(legs); state.face = 1; place(); stray.dataset.pose = pose; };

  // Walk to angle `a`; `sel` is the area to emphasise (-1 for none).
  const go = (a: number, sel: number, speed = 22, done?: () => void) => {
    select(sel);
    if (a === target && !walk) { done?.(); return; }
    target = a;
    walk?.pause(); walk = null;
    clearInterval(legs);
    if (reduce) { state.a = a; rest('stand'); done?.(); return; }
    state.face = a < state.a ? 1 : -1;
    let frame = 0;
    stray.dataset.pose = 'walkA';
    legs = window.setInterval(() => { stray.dataset.pose = frame++ % 2 ? 'walkA' : 'walkB'; }, 140);
    walk = animate(state, {
      id: 'Stray walk',
      a,
      duration: Math.max(450, Math.abs(a - state.a) * speed),
      ease: 'inOutSine',
      onUpdate: place,
      onComplete: () => { walk = null; rest(sel < 0 ? 'stand' : 'wave'); done?.(); },
    });
  };

  place();
  stray.dataset.pose = 'stand';

  if (wide.matches) {
    // Desktop: pointing at or focusing an area sends Stray there; leaving the
    // list brings it back to the middle.
    let touring = false;
    const stopTour = () => { touring = false; };
    root.addEventListener('pointerenter', stopTour);
    root.addEventListener('focusin', stopTour);
    items.forEach((el, i) => {
      el.addEventListener('pointerenter', () => go(angles[i], i, 14));
      el.addEventListener('focusin', () => go(angles[i], i, 14));
    });
    root.querySelector('.rf-list')!.addEventListener('pointerleave', () => go(90, -1, 14));

    if (!reduce) {
      // First view: a short tour of the three stops, then back to the middle.
      state.a = 150; place();
      const tour = (i: number) => {
        if (!touring) return;
        if (i >= angles.length) { go(90, -1); touring = false; return; }
        go(angles[i], i, 16, () => setTimeout(() => tour(i + 1), 900));
      };
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { io.disconnect(); touring = true; tour(0); }
      }, { threshold: 0.6 });
      io.observe(root);
    }
  } else {
    // Phones: Stray walks to whichever area is in the middle of the screen.
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { const i = items.indexOf(e.target as HTMLElement); go(angles[i], i, 14); }
      }
    }, { rootMargin: '-45% 0px -45% 0px' });
    items.forEach((el) => io.observe(el));
  }
});
