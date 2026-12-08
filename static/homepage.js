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
  const cornerRadius = 20;
  const svgNS = "http://www.w3.org/2000/svg";
  const surfaces = copies.map((copy, i) => {
    const stripWidth = 100 / sliceCount;
    const fragment = document.createDocumentFragment();
    const shell = document.createElementNS(svgNS, "svg");
    const outline = document.createElementNS(svgNS, "path");
    shell.classList.add("arc-card-shell");
    shell.setAttribute("aria-hidden", "true");
    shell.append(outline);
    fragment.append(shell);
    const slices = [];

    // All strips show a different window of the same full-width Markdown.
    // The original remains available for links, focus and screen readers.
    for (let strip = 0; strip < sliceCount; strip++) {
      const slice = document.createElement("div");
      slice.className = "arc-card-slice";
      slice.setAttribute("aria-hidden", "true");
      slice.style.setProperty("--slice-width", `${stripWidth}%`);
      const face = copy.cloneNode(true);
      face.inert = true;
      face.removeAttribute("id");
      face.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
      face.style.setProperty("--slice-offset", String(-strip / sliceCount));
      slice.append(face);
      fragment.append(slice);
      slices.push({ slice, face });
    }

    cards[i].append(fragment);
    copy.addEventListener("scroll", () => {
      const scrollTop = copy.scrollTop;
      slices.forEach(({ face }) => { face.scrollTop = scrollTop; });
    }, { passive: true });
    return { outline, slices, focus: i === 0 ? 1 : 0 };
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
  let cardHeight = 0;
  let centerX = 0;
  let centerY = 0;
  let perspective = 0;
  let outlineSamples = [];
  let dragDistance = 0;
  let drag = null;
  let suppressClick = false;
  let wheelTimer = null;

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

  const ease = (value) => value * value * (3 - 2 * value);

  // Project a strip's plane into the stage. Its left and right edges share
  // the exact same projected coordinates as the adjoining strips.
  function projectStrip(left, right, width) {
    const dx = (right.x - left.x) / width;
    const dw = (right.w - left.w) / width;
    return `matrix3d(${dx + centerX * dw}, ${centerY * dw}, 0, ${dw}, 0, 1, 0, 0, 0, 0, 1, 0, ${left.x + centerX * left.w}, ${centerY * left.w - cardHeight / 2}, 0, ${left.w})`;
  }

  function render() {
    const stripWidth = cardWidth / sliceCount;
    cards.forEach((card, i) => {
      const angle = (wrap(i - position + count / 2) - count / 2) * angleStep;
      const distance = Math.abs(angle);
      const visible = distance < visibleAngle;
      card.style.visibility = visible ? "visible" : "hidden";
      if (!visible) return;

      const radians = angle * degreesToRadians;
      const sin = Math.sin(radians);
      const cos = Math.cos(radians);
      const x = radius * sin;
      const z = depth - radius * cos;
      const { focus, outline, slices } = surfaces[i];
      const bend = fullBend * ease(Math.min(1, distance / angleStep)) * (1 - focus);
      const live = 1 - ease(Math.min(1, bend / 0.016));

      function sample(across, curvature) {
        const u = across - cardWidth / 2;
        const theta = u / cardWidth * curvature;
        const localX = curvature ? cardWidth / curvature * Math.sin(theta) : u;
        const localZ = curvature ? 2 * cardWidth / curvature * Math.sin(theta / 2) ** 2 : 0;
        return {
          x: x + cos * localX - sin * localZ,
          w: 1 - (z + sin * localX + cos * localZ) / perspective,
        };
      }

      card.style.zIndex = String(Math.round((visibleAngle - distance) * 10));
      card.style.opacity = String(Math.min(1, (visibleAngle - distance) / 12));
      const points = outlineSamples.map((across) => {
        const { x: pointX, w } = sample(across, bend);
        const corner = Math.max(0, cornerRadius - Math.min(across, cardWidth - across));
        const top = cardHeight / 2 - cornerRadius + Math.sqrt(cornerRadius ** 2 - corner ** 2);
        return { x: centerX + pointX / w, y: top / w };
      });
      const top = points.map((point) => `${point.x.toFixed(2)},${(centerY - point.y).toFixed(2)}`);
      const bottom = points.reverse().map((point) => `${point.x.toFixed(2)},${(centerY + point.y).toFixed(2)}`);
      outline.setAttribute("d", `M${top.join(" L")} L${bottom.join(" L")} Z`);

      const copy = copies[i];
      copy.style.opacity = String(live);
      copy.style.pointerEvents = live > 0.98 && i === selected ? "auto" : "none";
      copy.style.transform = projectStrip(sample(0, 0), sample(cardWidth, 0), cardWidth);

      let left = sample(0, bend);
      slices.forEach(({ slice }, j) => {
        slice.style.opacity = String(1 - live);
        if (live === 1) return;
        const right = sample((j + 1) * stripWidth, bend);
        slice.style.transform = projectStrip(left, right, stripWidth);
        left = right;
      });
    });
  }

  function animate(now) {
    const elapsed = previousTime ? Math.min(now - previousTime, 48) : 16;
    const offset = position - target;
    const still = Math.abs(offset) < 0.0005 && Math.abs(velocity) < 0.00001;
    if (drag?.started || reducedMotion.matches || still) {
      position = target;
      velocity = 0;
    } else {
      const decay = Math.exp(-elapsed / responseTime);
      const slope = velocity + offset / responseTime;
      position = target + (offset + slope * elapsed) * decay;
      velocity = (velocity - slope * elapsed / responseTime) * decay;
    }
    setCurrent(wrap(Math.round(position)));

    // Flatten the closest card in place as the carousel comes to rest.
    const rest = drag?.started || wheelTimer !== null
      ? 0
      : 1 - ease(Math.min(1, Math.abs(velocity) / 0.002 + Math.abs(target - position) * 2));
    let focusMoving = false;
    surfaces.forEach((surface, i) => {
      const focus = i === selected ? rest : 0;
      const change = focus - surface.focus;
      if (Math.abs(change) < 0.002 || reducedMotion.matches) {
        surface.focus = focus;
      } else {
        surface.focus += change * (1 - Math.exp(-elapsed / 100));
        focusMoving = true;
      }
    });

    const moving = !drag?.started && !reducedMotion.matches && !still;
    previousTime = moving || focusMoving ? now : 0;
    frame = moving || focusMoving ? requestAnimationFrame(animate) : 0;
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
    cardHeight = height;
    centerX = stageWidth / 2;
    centerY = stageHeight / 2;
    perspective = radius * 1.32;
    const corners = [0, 2, 5, 9, 14, cornerRadius];
    outlineSamples = [
      ...corners,
      ...Array.from({ length: sliceCount - 1 }, (_, i) => (i + 1) * width / sliceCount)
        .filter((u) => u > cornerRadius && u < width - cornerRadius),
      ...corners.map((u) => width - u).reverse(),
    ];
    dragDistance = Math.min(width * 0.58, stageWidth * 0.62);

    stage.style.setProperty("--arc-width", `${width}px`);
    stage.style.setProperty("--arc-height", `${height}px`);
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
    const destination = target + speed * coastTime;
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
    if (wheelTimer === null) target = position;
    clearWheel();
    follow(target + movement, velocity, wheelFollowTime);
    wheelTimer = setTimeout(() => {
      wheelTimer = null;
      const carry = Math.max(-0.4, Math.min(0.4, velocity * 95));
      goTo(target + carry);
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
