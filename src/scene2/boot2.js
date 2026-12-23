// Scene two's lifecycle — the live, pointer-reactive universe.
//
// This brings back the procedural WebGL room (universe.js, cards.js,
// ribbon.js, particles.js, shaders2.js) in place of a baked film, so the
// twelve tool cards are Hamza's real stack and the whole room answers the
// cursor. The section is 190svh with a sticky pin: the extra travel dollies
// the camera, while the entrance itself stays time-based so a fast flick can
// never skip the materialisation.

import { createGL } from '../gl/renderer.js';
import { Universe } from './universe.js';
import { T2 } from './timeline2.js';

export async function initUniverse() {
  const section = document.getElementById('universe');
  const canvas = document.getElementById('uniStage');
  if (!section || !canvas) return null;

  const gl = createGL(canvas);
  if (!gl) { section.classList.add('is-fallback'); return null; }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const uni = new Universe(canvas, gl);
  await uni.load();

  const state = { started: 0, running: false, visible: false, raf: 0, last: 0 };

  const place = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    uni.resize(window.innerWidth, window.innerHeight, dpr);
  };
  place();
  let rid;
  window.addEventListener('resize', () => { clearTimeout(rid); rid = setTimeout(place, 140); });

  section.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    const px = e.clientX - r.left, py = e.clientY - r.top;
    uni.pointer.tx = (px / r.width) * 2 - 1;
    uni.pointer.ty = (py / r.height) * 2 - 1;
    uni.pointer.inside = true;
    uni.hovered = uni.pick(px, py);
    section.style.cursor = uni.hovered >= 0 ? 'pointer' : '';
  }, { passive: true });
  section.addEventListener('pointerleave', () => { uni.pointer.inside = false; uni.hovered = -1; });

  const progress = () => {
    const r = section.getBoundingClientRect();
    const travel = Math.max(1, r.height - window.innerHeight);
    return Math.max(0, Math.min(1, -r.top / travel));
  };

  const frame = (now) => {
    if (!state.running) return;
    const dt = Math.min(0.05, (now - state.last) / 1000 || 0.016);
    state.last = now;
    const t = reduced ? T2.alive + 2 : (now - state.started) / 1000;
    uni.render(t, dt, progress());
    if (t > T2.rise) section.classList.add('is-on');
    state.raf = requestAnimationFrame(frame);
  };
  const start = () => {
    if (state.running) return;
    state.running = true;
    state.last = performance.now();
    if (!state.started) state.started = performance.now();
    state.raf = requestAnimationFrame(frame);
  };
  const stop = () => { state.running = false; cancelAnimationFrame(state.raf); };

  new IntersectionObserver((entries) => {
    for (const e of entries) {
      state.visible = e.isIntersecting;
      if (e.isIntersecting) start(); else stop();
    }
  }, { threshold: 0.15 }).observe(section);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') stop();
    else if (state.visible) start();
  });

  window.__uni = uni;
  return { uni, section };
}
