import { createRenderer } from './renderer.js';

const scene = document.querySelector('.night-scene');
const poster = scene.querySelector('.night-scene__poster');
const canvas = scene.querySelector('.night-scene__canvas');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const FRAME_INTERVAL = 1000 / 24;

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

function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  lastFrame = 0;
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
    if (!renderer) {
      renderer = createRenderer(canvas, poster);
      if (!renderer) {
        unavailable = true;
        return;
      }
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

  if (!renderer.draw(time, time - meteorStart, meteorX, meteorY)) {
    stop();
    return;
  }
  if (!scene.classList.contains('is-live')) scene.classList.add('is-live');
  frame = requestAnimationFrame(tick);
}

new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting && entry.intersectionRatio > 0;
  sync();
}).observe(scene);

poster.addEventListener('load', sync);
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
  sync();
});
