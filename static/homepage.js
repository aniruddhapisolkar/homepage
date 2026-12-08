(() => {
  "use strict";

  const carousel = document.querySelector(".arc-carousel");
  if (!carousel) return;

  const stage = carousel.querySelector(".arc-wave-stage");
  const drum = carousel.querySelector(".arc-wave-drum");
  const cards = [...drum.querySelectorAll(".arc-card")];
  const copies = cards.map((card) => card.querySelector(".arc-card-copy"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const count = cards.length;
  const angleStep = 360 / count;
  const degreesToRadians = Math.PI / 180;
  const visibleAngle = 64;
  const wheelFollowTime = 52;
  const settleTime = 145;
  const coastTime = 160;
  const sliceCount = 20;
  const fullBend = 1.2; // Total sweep in radians for a card one slot off center.
  const surfaces = copies.map((copy, i) => {
    const stripWidth = 100 / sliceCount;
    const fragment = document.createDocumentFragment();
    const slices = [];

    // All strips show a different window of the same full-width Markdown.
    // The original remains available for links, focus and screen readers.
    for (let strip = 0; strip < sliceCount; strip++) {
      const slice = document.createElement("div");
      slice.className = "arc-card-slice";
      slice.setAttribute("aria-hidden", "true");
      slice.style.left = `${strip * stripWidth}%`;
      slice.style.setProperty("--slice-width", `${stripWidth}%`);
      const face = copy.cloneNode(true);
      face.inert = true;
      face.removeAttribute("id");
      face.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
      face.style.setProperty("--slice-offset", String(-strip / sliceCount));
      slice.append(face);
      fragment.append(slice);
      slices.push({ slice, face, across: (strip + 0.5) / sliceCount - 0.5 });
    }

    cards[i].append(fragment);
    copy.addEventListener("scroll", () => {
      const scrollTop = copy.scrollTop;
      slices.forEach(({ face }) => { face.scrollTop = scrollTop; });
    }, { passive: true });
    return slices;
  });

  let position = 0;
  let target = 0;
  let velocity = 0; // Cards per millisecond.
  let responseTime = settleTime;
  let selected = -1;
  let frame = 0;
  let previousTime = 0;
  let radius = 0;
  let depth = 0;
  let cardWidth = 0;
  let dragDistance = 0;
  let drag = null;
  let suppressClick = false;
  let wheelTimer = null;
  let wheelStart = 0;

  const wrap = (index) => ((index % count) + count) % count;

  function setCurrent(index) {
    if (index === selected) return;
    if (cards[selected]?.contains(document.activeElement)) stage.focus({ preventScroll: true });
    selected = index;
    cards.forEach((card, i) => {
      const current = i === index;
      card.classList.toggle("is-current", current);
      card.setAttribute("aria-hidden", String(!current));
      copies[i].inert = !current;
      copies[i].tabIndex = current && !card.classList.contains("arc-card--empty") ? 0 : -1;
    });
  }

  function render() {
    cards.forEach((card, i) => {
      const angle = (wrap(i - position + count / 2) - count / 2) * angleStep;
      const distance = Math.abs(angle);
      const visible = distance < visibleAngle;
      card.style.visibility = visible ? "visible" : "hidden";
      if (!visible) return;

      const radians = angle * degreesToRadians;
      const x = radius * Math.sin(radians);
      const z = depth - radius * Math.cos(radians);
      card.style.transform = `translate3d(${x}px, 0, ${z}px) translate(-50%, -50%) rotateY(${-angle}deg)`;
      card.style.setProperty("--face-opacity", String(Math.min(1, (visibleAngle - distance) / 12)));

      const flat = distance < 0.4;
      card.classList.toggle("is-flat", flat);
      if (flat) return;

      // Place each strip tangent to a cylindrical arc. Ease the cylinder's
      // curvature down to zero as the card approaches the center.
      const progress = Math.min(1, distance / angleStep);
      const bend = fullBend * progress * progress * (3 - 2 * progress);
      const bendRadius = cardWidth / bend;
      for (const { slice, across } of surfaces[i]) {
        const theta = across * bend;
        const dx = bendRadius * Math.sin(theta) - across * cardWidth;
        const dz = 2 * bendRadius * Math.sin(theta / 2) ** 2;
        slice.style.transform =
          `translate3d(${dx}px, 0, ${dz}px) rotateY(${-theta / degreesToRadians}deg)`;
      }
    });
  }

  function animate(now) {
    const elapsed = previousTime ? Math.min(now - previousTime, 48) : 16;
    const offset = position - target;
    if (drag?.started || reducedMotion.matches ||
        (Math.abs(offset) < 0.0005 && Math.abs(velocity) < 0.00001)) {
      position = target;
      velocity = 0;
      frame = 0;
      previousTime = 0;
    } else {
      // A critically damped spring keeps both speed and position continuous.
      const decay = Math.exp(-elapsed / responseTime);
      const slope = velocity + offset / responseTime;
      position = target + (offset + slope * elapsed) * decay;
      velocity = (velocity - slope * elapsed / responseTime) * decay;
      previousTime = now;
      frame = requestAnimationFrame(animate);
    }
    setCurrent(wrap(Math.round(position)));
    render();
  }

  function scheduleFrame() {
    if (!frame) frame = requestAnimationFrame(animate);
  }

  function layout() {
    const stageWidth = stage.clientWidth;
    const stageHeight = stage.clientHeight;
    if (!stageWidth || !stageHeight) return;

    const narrow = stageWidth < 640;
    const width = Math.min(narrow ? stageWidth * 1.13 : stageWidth * 0.67, 780);
    const height = Math.min(width * 1.18, stageHeight * 1.14);
    const gap = Math.max(18, width * 0.075);
    radius = (width + gap) / (2 * Math.tan(Math.PI / count));
    depth = radius * 0.56;
    cardWidth = width;
    dragDistance = Math.min(width * 0.58, stageWidth * 0.62);

    stage.style.setProperty("--arc-width", `${width}px`);
    stage.style.setProperty("--arc-height", `${height}px`);
    stage.style.setProperty("--arc-perspective", `${radius * 1.32}px`);
    render();
  }

  function follow(next, speed, time) {
    target = next;
    responseTime = time;
    const distance = target - position;
    const direction = Math.sign(distance);
    // This range allows a coast into the target without overshooting it.
    velocity = direction * Math.max(0, Math.min(direction * speed, Math.abs(distance) / time));
    scheduleFrame();
  }

  function clearWheel() {
    if (wheelTimer === null) return;
    clearTimeout(wheelTimer);
    wheelTimer = null;
  }

  function goTo(next, speed = velocity) {
    clearWheel();
    follow(next, speed, settleTime);
  }

  function coastDestination(rest, projected, start) {
    const destination = Math.round(projected);
    const origin = Math.round(start);
    const delta = rest - start;
    return destination === origin && Math.abs(delta) >= 0.24
      ? origin + Math.sign(delta)
      : destination;
  }

  function step(direction) {
    goTo(Math.round(target) + direction);
  }

  stage.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || !event.isPrimary) return;
    suppressClick = false;
    if (event.target.closest("a, button, input, select, textarea") ||
        (event.pointerType === "mouse" && event.target.closest("pre"))) return;
    drag = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      position,
      lastPosition: position,
      lastTime: performance.now(),
      velocity: 0,
      started: false,
    };
  });

  stage.addEventListener("pointermove", (event) => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (!drag.started) {
      if (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(event.clientY - drag.y)) return;
      clearWheel();
      drag.position = position;
      drag.lastPosition = position;
      drag.started = true;
      stage.setPointerCapture(event.pointerId);
      stage.classList.add("is-dragging");
    }
    target = drag.position - dx / dragDistance;
    const now = performance.now();
    const elapsed = Math.max(now - drag.lastTime, 8);
    const speed = (target - drag.lastPosition) / elapsed;
    drag.velocity = 0.5 * drag.velocity + 0.5 * speed;
    drag.lastPosition = target;
    drag.lastTime = now;
    scheduleFrame();
  });

  function endDrag(event) {
    if (drag?.id !== event.pointerId) return;
    const released = drag;
    drag = null;
    if (!released.started) return;

    const speed = event.type === "pointerup" && performance.now() - released.lastTime < 85
      ? Math.max(-0.008, Math.min(0.008, released.velocity))
      : 0;
    const destination = coastDestination(target, target + speed * coastTime, released.position);
    suppressClick = true;
    stage.classList.remove("is-dragging");
    goTo(destination, speed);
  }

  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  stage.addEventListener("click", (event) => {
    if (suppressClick) {
      event.preventDefault();
      suppressClick = false;
      return;
    }
    const index = cards.indexOf(event.target.closest(".arc-card"));
    if (index < 0 || index === selected) return;
    const current = Math.round(position);
    const distance = wrap(index - current + count / 2) - count / 2;
    goTo(current + distance);
  });

  stage.addEventListener("wheel", (event) => {
    if (event.ctrlKey || drag?.started) return;
    const vertical = Math.abs(event.deltaY) > Math.abs(event.deltaX);
    const delta = vertical ? event.deltaY : event.deltaX;
    if (!delta) return;
    const copy = event.target.closest(".is-current .arc-card-copy");
    if (vertical && copy && (delta > 0
      ? copy.scrollTop + copy.clientHeight < copy.scrollHeight - 1
      : copy.scrollTop > 0)) return;

    event.preventDefault();
    const pixels = delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientWidth : 1);
    const movement = Math.max(-0.9, Math.min(0.9, pixels / Math.min(dragDistance, 340)));
    if (wheelTimer === null) {
      wheelStart = position;
      target = position;
    }
    clearWheel();
    follow(target + movement, velocity, wheelFollowTime);
    wheelTimer = setTimeout(() => {
      wheelTimer = null;
      const carry = Math.max(-0.4, Math.min(0.4, velocity * 95));
      goTo(coastDestination(target, target + carry, wheelStart));
    }, 105);
  }, { passive: false });

  carousel.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }
  });

  stage.tabIndex = 0;
  stage.setAttribute("aria-label", "Drag or use the left and right arrow keys to browse cards");
  carousel.classList.add("is-ready");
  setCurrent(0);
  layout();
  new ResizeObserver(layout).observe(stage);
})();
