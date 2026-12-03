// THE DRIVER. One state (frequency, phase, resonance, pointer energy) → every wave on the site.
//   scroll progress  → frequency: low and slow at the top, higher the deeper you go
//   pointer / scroll velocity → local agitation (the line is "struck")
//   [data-resonate] hover/focus → resonance: amplitude and frequency swell, then settle
//   idle: phase always advances, so the line keeps breathing while nobody touches anything
// All canvases ([data-wave]) share this state, so they always agree. One clock: gsap.ticker.
import { gsap } from 'gsap';
import { onPage, onScroll, prefersReducedMotion, isMobile } from '../engine';

type Mode = 'hero' | 'band' | 'flat' | 'loader' | 'curtain';
/** Amplitude of the wave inside the page-transition curtain (tweened by the transition in setup.ts). */
export const curtainState = { amp: 1 };
let curtainItem: Item | null = null;
type Item = { el: HTMLCanvasElement; ctx: CanvasRenderingContext2D; mode: Mode; w: number; h: number; color: string; visible: boolean };

const TAU = Math.PI * 2;
const S = { progress: 0, freq: 1.1, phase: 0, res: 0, px: 0.5, energy: 0 };
let items: Item[] = [];
let io: IntersectionObserver | null = null;
let ro: ResizeObserver | null = null;
let started = false;
const reduced = () => prefersReducedMotion();
const smooth = (t: number) => t * t * (3 - 2 * t);

function size(it: Item) {
  const dpr = Math.min(devicePixelRatio || 1, isMobile() ? 1.5 : 2);
  const w = it.el.clientWidth, h = it.el.clientHeight;
  if (!w || !h) return;
  it.w = w; it.h = h;
  it.el.width = Math.round(w * dpr);
  it.el.height = Math.round(h * dpr);
  it.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  it.color = getComputedStyle(it.el).color;
  if (reduced()) draw(it, 0);
}

type Line = { a: number; alpha: number; lw: number; ph: number; f: number };
const HERO_LINES: Line[] = [
  { a: 1, alpha: 1, lw: 2.5, ph: 0, f: 1 },
  { a: 0.72, alpha: 0.34, lw: 1.5, ph: 1.7, f: 1.03 },
  { a: 0.46, alpha: 0.2, lw: 1, ph: 3.1, f: 0.97 },
];
const BAND_LINES: Line[] = [
  { a: 1, alpha: 1, lw: 2, ph: 0, f: 1 },
  { a: 0.6, alpha: 0.3, lw: 1, ph: 2.2, f: 1.04 },
];

function draw(it: Item, time: number) {
  const { ctx, w, h, mode } = it;
  if (!w) return;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = it.color;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  let amp: number, cy: number, lines: Line[], f = S.freq;
  if (mode === 'hero') {
    // desktop: threads the lower half of the name; mobile: sits behind the name, clear of the copy and buttons
    amp = isMobile() ? Math.min(h * 0.07, 60) : Math.min(h * 0.11, 125);
    cy = isMobile() ? h * 0.41 : h * 0.5;
    lines = HERO_LINES;
  }
  else if (mode === 'band') { amp = h * 0.27; cy = h * 0.5; lines = BAND_LINES; }
  else if (mode === 'loader') {
    const load = parseFloat(document.getElementById('loader')?.style.getPropertyValue('--load') || '0');
    amp = h * 0.28 * smooth(Math.min(1, load * 1.15)); cy = h * 0.5; lines = [HERO_LINES[0]]; f = 1.2 + load * 5;
  } else if (mode === 'curtain') {
    amp = h * 0.28 * curtainState.amp; cy = h * 0.5; lines = [HERO_LINES[0]]; f = 3 + S.freq * 0.4;
  } else { amp = 0; cy = h * 0.5; lines = [{ a: 1, alpha: 1, lw: 2, ph: 0, f: 1 }]; }

  const step = isMobile() ? 6 : 3;
  const breath = mode === 'flat' ? Math.sin(time * 0.9) * 0.9 : 0; // the tuned line still breathes, barely

  for (const L of lines) {
    ctx.globalAlpha = L.alpha;
    ctx.lineWidth = L.lw;
    ctx.beginPath();
    for (let x = 0; x <= w + step; x += step) {
      const nx = Math.min(1, x / w);
      let y = cy;
      if (mode === 'flat') {
        y += breath * Math.sin(nx * TAU * 0.5);
      } else {
        const env = Math.pow(Math.sin(Math.PI * nx), 0.55);
        const ph = S.phase + L.ph;
        const ff = f * L.f;
        let v = Math.sin(nx * TAU * ff + ph) + 0.32 * Math.sin(nx * TAU * ff * 2.03 - ph * 1.4);
        const bump = Math.exp(-Math.pow((nx - S.px) / 0.16, 2)) * S.energy;
        v += bump * 1.1 * Math.sin(nx * TAU * ff * 3 + S.phase * 2);
        y += v * L.a * amp * env * (1 + 1.15 * S.res);
      }
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function tick(time: number, deltaMs: number) {
  if (document.hidden) return;
  const dt = Math.min(deltaMs, 64) / 1000;
  const target = 1.1 + 6.6 * smooth(S.progress) + S.res * 2.2;
  S.freq += (target - S.freq) * 0.06;
  S.phase += dt * (0.55 + S.freq * 0.13);
  S.energy *= 0.94;
  for (const it of items) if (it.visible) draw(it, time);
  if (curtainItem && getComputedStyle(curtainItem.el).visibility === 'visible') draw(curtainItem, time);
}

function collect() {
  io?.disconnect(); ro?.disconnect();
  items = [];
  io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const it = items.find((i) => i.el === e.target);
      if (it) it.visible = e.isIntersecting;
    }
  }, { rootMargin: '80px' });
  ro = new ResizeObserver((entries) => {
    for (const e of entries) { const it = items.find((i) => i.el === e.target); if (it) size(it); }
  });
  document.querySelectorAll<HTMLCanvasElement>('canvas[data-wave]').forEach((el) => {
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const it: Item = { el, ctx, mode: el.dataset.wave as Mode, w: 0, h: 0, color: '#E0B12E', visible: false };
    items.push(it);
    size(it);
    io!.observe(el);
    ro!.observe(el);
  });
}

function resonate(on: boolean) {
  if (reduced()) return;
  gsap.to(S, on
    ? { res: 1, duration: 0.45, ease: 'power3.out', overwrite: true }
    : { res: 0, duration: 1.6, ease: 'power2.out', overwrite: true });
}

export function startFrequency() {
  if (started) return;
  started = true;

  onPage(() => {
    collect();
    if (reduced()) S.freq = 3.4; // a fixed, designed frame for reduced motion
    return () => { io?.disconnect(); ro?.disconnect(); items = []; };
  });

  if (reduced()) return;

  const cEl = document.querySelector<HTMLCanvasElement>('#curtain canvas');
  const cCtx = cEl?.getContext('2d');
  if (cEl && cCtx) {
    curtainItem = { el: cEl, ctx: cCtx, mode: 'curtain', w: 0, h: 0, color: '#E0B12E', visible: true };
    new ResizeObserver(() => size(curtainItem!)).observe(cEl);
    size(curtainItem);
  }
  gsap.ticker.add(tick);
  onScroll(({ progress, velocity }) => {
    S.progress = progress;
    S.energy = Math.max(S.energy, Math.min(1, Math.abs(velocity) / 45));
  });

  let lastX = 0.5;
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const nx = e.clientX / innerWidth;
    S.energy = Math.max(S.energy, Math.min(1, Math.abs(nx - lastX) * 14));
    S.px = nx; lastX = nx;
  }, { passive: true });

  const hit = (n: EventTarget | null) => (n as Element | null)?.closest?.('[data-resonate]') ?? null;
  document.addEventListener('pointerover', (e) => { if (hit(e.target)) resonate(true); });
  document.addEventListener('pointerout', (e) => {
    const from = hit(e.target);
    if (from && hit((e as PointerEvent).relatedTarget) !== from) resonate(false);
  });
  document.addEventListener('focusin', (e) => { if (hit(e.target)) resonate(true); });
  document.addEventListener('focusout', (e) => { if (hit(e.target)) resonate(false); });
}
