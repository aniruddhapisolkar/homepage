import { createRenderer } from './renderer.js';

const scene = document.querySelector('.night-scene');
const poster = scene.querySelector('.night-scene__poster');
const canvas = scene.querySelector('.night-scene__canvas');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const FRAME_INTERVAL = 1000 / 30;

let renderer;
let unavailable = false;
let contextLost = false;
let inView = false;
let frame = 0;
let lastFrame = 0;
let time = 0;
let nextMeteor = 30 + Math.random() * 25;
let meteorStart = -1;
let meteorX = 0;
let meteorY = 0;
let resize = true;
let textureSource = '';
let rect;
let x = 0;
let y = 0;
let targetX = 0;
let targetY = 0;

function resetPointer() {
  targetX = 0;
  targetY = 0;
}

function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  lastFrame = 0;
  resetPointer();
  scene.classList.remove('is-live');
}

function canAnimate() {
  return inView && !document.hidden && !reducedMotion.matches && !unavailable && !contextLost
    && poster.complete && poster.naturalWidth > 0;
}

function sync() {
  if (canAnimate()) {
    if (!frame) frame = requestAnimationFrame(tick);
  } else {
    stop();
  }
}

function tick(now) {
  frame = 0;
  if (!canAnimate()) {
    stop();
    return;
  }
  if (lastFrame && now - lastFrame < FRAME_INTERVAL - 2) {
    frame = requestAnimationFrame(tick);
    return;
  }

  const delta = lastFrame ? Math.min((now - lastFrame) / 1000, 0.08) : 0;
  lastFrame = now;
  time += delta;

  try {
    renderer ??= createRenderer(canvas);
    if (!renderer) {
      unavailable = true;
      return;
    }
    if (textureSource !== poster.currentSrc) {
      renderer.upload(poster);
      textureSource = poster.currentSrc;
      resize = true;
    }
    if (resize) {
      rect = scene.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const style = getComputedStyle(scene);
      const positionX = parseFloat(style.getPropertyValue('--scene-x')) / 100;
      const positionY = parseFloat(style.getPropertyValue('--scene-y')) / 100;
      renderer.resize(rect.width, rect.height, poster, positionX, positionY);
      resize = false;
    }
  } catch (error) {
    unavailable = true;
    scene.classList.remove('is-live');
    console.warn('The lakeside scene is using its still image.', error);
    return;
  }

  if (time >= nextMeteor) {
    meteorStart = time;
    meteorX = Math.random();
    meteorY = Math.random();
    nextMeteor = time + 52 + Math.random() * 47;
  }

  const smoothing = 1 - Math.exp(-delta * 6);
  x += (targetX - x) * smoothing;
  y += (targetY - y) * smoothing;
  if (!renderer.draw(time, x, y, time - meteorStart, meteorX, meteorY)) {
    stop();
    return;
  }
  if (!scene.classList.contains('is-live')) scene.classList.add('is-live');
  frame = requestAnimationFrame(tick);
}

window.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || !frame || !rect) return;
  targetX = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
  targetY = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1));
}, { passive: true });
document.documentElement.addEventListener('pointerleave', resetPointer);
window.addEventListener('blur', resetPointer);

function invalidateLayout() {
  resize = true;
  sync();
}

new ResizeObserver(invalidateLayout).observe(scene);
window.addEventListener('resize', invalidateLayout, { passive: true });
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting && entry.intersectionRatio > 0;
  sync();
}).observe(scene);

poster.addEventListener('load', invalidateLayout);
document.addEventListener('visibilitychange', sync);
reducedMotion.addEventListener('change', sync);
canvas.addEventListener('webglcontextlost', event => {
  event.preventDefault();
  contextLost = true;
  sync();
});
canvas.addEventListener('webglcontextrestored', () => {
  contextLost = false;
  unavailable = false;
  renderer = null;
  textureSource = '';
  invalidateLayout();
});
