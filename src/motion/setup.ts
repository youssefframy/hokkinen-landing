// Global motion for this site: runs once on the client, before the first page initializes.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, setLoaderExit, setLoaderFormat, setTransition } from '../engine';
import { startFrequency, curtainState } from './frequency';

export function setupMotion() {
  // The loader counts in Hz: 0 → 432.
  setLoaderFormat((p) => `${Math.round(p * 4.32)} Hz`);

  // Loader exit: counter fades, the line flattens, then two lids open outward from the seam like an eyelid.
  setLoaderExit((root) => {
    const wave = root.querySelector('.loader__wave');
    return gsap.timeline()
      .to(root.querySelectorAll('[data-loader-out]'), { autoAlpha: 0, duration: 0.25, ease: 'power2.out' })
      .to(wave, { scaleY: 0.02, duration: 0.35, ease: 'power3.inOut' }, 0)
      .set(wave, { autoAlpha: 0 })
      .to(root.querySelectorAll('.loader__lid'), { scaleY: 0, duration: 0.7, ease: 'expo.inOut' }, 0.25);
  });

  // Page transition: the wave flattens into the seam as the lids close, and wakes again as they open.
  setTransition({
    leave: (c) => {
      curtainState.amp = 1;
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(c.querySelectorAll('.curtain__lid'), { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'expo.inOut' }, 0)
        .to(curtainState, { amp: 0, duration: 0.6, ease: 'power2.inOut' }, 0.1);
    },
    enter: (c) => gsap.timeline()
      .to(curtainState, { amp: 1, duration: 0.45, ease: 'power2.out' }, 0)
      .to(c.querySelectorAll('.curtain__lid'), { scaleY: 0, duration: 0.8, ease: 'expo.inOut' }, 0.3)
      .set(c, { autoAlpha: 0 }),
  });

  startFrequency();

  // Header: quiet until scrolled, steps aside going down, returns going up.
  const html = document.documentElement;
  let last = 0;
  const frame = (y: number) => {
    html.classList.toggle('is-scrolled', y > 40);
    html.classList.toggle('past-hero', y > innerHeight * 0.7);
    if (Math.abs(y - last) >= 4) {
      html.classList.toggle('frame-away', y > 160 && y > last);
      last = y;
    }
  };
  onScroll(({ y }) => frame(y));
  onPage(() => { last = 0; frame(scrollY); });

  // "What I take": the sticky stage swaps to the product in view.
  onPage(() => {
    const names = [...document.querySelectorAll<HTMLElement>('.stage__name')];
    const prods = [...document.querySelectorAll<HTMLElement>('.prod')];
    if (!names.length || names.length !== prods.length) return;
    const set = (i: number) => names.forEach((n, j) => n.classList.toggle('is-active', i === j));
    set(0);
    prods.forEach((p, i) => ScrollTrigger.create({ trigger: p, start: 'top 62%', end: 'bottom 62%', onToggle: (s) => s.isActive && set(i) }));
  });
}
