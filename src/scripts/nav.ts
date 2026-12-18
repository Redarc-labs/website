import './editor-dev';
import { animate } from 'animejs';

const btn = document.getElementById('mobile-menu-btn');
const drawer = document.getElementById('mobile-menu-drawer');
const iconClosed = document.getElementById('menu-icon-closed');
const iconOpen = document.getElementById('menu-icon-open');
let isOpen = false;

function toggleMenu() {
  isOpen = !isOpen;
  drawer?.classList.toggle('hidden', !isOpen);
  iconClosed?.classList.toggle('hidden', isOpen);
  iconOpen?.classList.toggle('hidden', !isOpen);
  btn?.setAttribute('aria-expanded', String(isOpen));
}
btn?.addEventListener('click', () => {
  toggleMenu();
  if (isOpen) drawer?.querySelector<HTMLElement>('a, button')?.focus();
});
// Escape closes the menu and returns focus to its button.
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isOpen) { toggleMenu(); btn?.focus(); }
});
document.querySelectorAll('.mobile-menu-link').forEach((a) =>
  a.addEventListener('click', () => { if (isOpen) toggleMenu(); }),
);

// Hovering the logo slips the red segment back into line, then out again.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const home = document.querySelector('.nav-home');
const seg = home?.querySelector<SVGPathElement>('.logo-seg');
if (home && seg && !reduce) {
  // How far the segment sits out of line, in px; set in the logo's CSS.
  const shift = parseFloat(getComputedStyle(seg).getPropertyValue('--shift')) || 24;
  let busy = false;
  home.addEventListener('mouseenter', () => {
    if (busy) return;
    busy = true;
    animate(seg, {
      id: 'Logo nudge',
      translateY: [0, shift, 0],
      duration: 900,
      ease: 'inOutQuad',
      onComplete: () => { busy = false; },
    });
  });
}
