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
  const sliceCount = 20;
  const faceScale = 0.82;
  const fullBend = 1.2; // Total sweep in radians for a card one slot off center.
  const dragFollowTau = 14;
  const wheelFollowTau = 62;
  const coastTau = 320;
  const settleTau = 160;
  const wheelIdleMs = 85;
  const wheelTailMs = 45;
  const nudgeThreshold = 0.2;
  const svgNS = "http://www.w3.org/2000/svg";

  const surfaces = copies.map((copy, i) => {
    const fragment = document.createDocumentFragment();
    const shell = document.createElementNS(svgNS, "svg");
    const outline = document.createElementNS(svgNS, "path");
    shell.classList.add("arc-card-shell");
    shell.setAttribute("aria-hidden", "true");
    shell.append(outline);
    fragment.append(shell);

    const slicesWrap = document.createElement("div");
    slicesWrap.className = "arc-card-slices";
    slicesWrap.setAttribute("aria-hidden", "true");
    const slices = [];

    // All strips show a different window of the same full-width Markdown.
    // The original remains available for links, focus and screen readers.
    for (let strip = 0; strip < sliceCount; strip++) {
      const slice = document.createElement("div");
      slice.className = "arc-card-slice";
      slice.style.setProperty("--slice-width", String(1 / sliceCount));
      const face = copy.cloneNode(true);
      face.inert = true;
      face.removeAttribute("id");
      face.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
      face.style.setProperty("--slice-offset", String(-strip / sliceCount));
      slice.append(face);
      slicesWrap.append(slice);
      slices.push({ slice, face });
    }
    fragment.append(slicesWrap);

    cards[i].append(fragment);
    copy.addEventListener("scroll", () => {
      const scrollTop = copy.scrollTop;
      slices.forEach(({ face }) => { face.scrollTop = scrollTop; });
    }, { passive: true });

    return {
      outline,
      slicesWrap,
      slices,
      visible: true,
      lastSlot: NaN,
      lastBend: NaN,
      lastLayoutVersion: -1,
    };
  });

  const pagination = document.createElement("nav");
  pagination.className = "arc-pagination";
  pagination.setAttribute("aria-label", "Choose a homepage card");
  const dots = cards.map((card, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "arc-dot";
    const label = card.querySelector("h2")?.textContent.trim() || `Card ${i + 1}`;
    dot.setAttribute("aria-label", `Show ${label}`);
    dot.addEventListener("click", () => {
      const anchor = mode === "settle" ? Math.round(target) : Math.round(position);
      const distance = wrap(i - anchor + count / 2) - count / 2;
      goTo(anchor + distance);
    });
    pagination.append(dot);
    return dot;
  });
  carousel.append(pagination);

  let position = 0;
  let target = 0;
  let velocity = 0; // Cards per millisecond.
  let activeSettleTau = settleTau;
  let mode = "idle"; // "idle" | "drag" | "wheel" | "coast" | "settle"
  let selected = -1;
  let frame = 0;
  let previousTime = 0;
  let layoutVersion = 0;

  let cardWidth = 0;
  let pitch = 0;
  let cardHeight = 0;
  let centerX = 0;
  let centerY = 0;
  let dragDistance = 0;
  let samplePositions = [];
  let cornerInsets = [];

  let drag = null;
  let suppressClick = false;
  let wheelStartPos = 0;
  let wheelTarget = 0;
  let lastWheelTime = 0;

  const wrap = (index) => ((index % count) + count) % count;
  const ease = (value) => value * value * (3 - 2 * value);

  function stepSpring(pos, vel, targetPos, tau, dt) {
    const offset = pos - targetPos;
    const decay = Math.exp(-dt / tau);
    const slope = vel + offset / tau;
    return {
      pos: targetPos + (offset + slope * dt) * decay,
      vel: (vel - (slope * dt) / tau) * decay,
    };
  }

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
    dots.forEach((dot, i) => {
      if (i === index) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  // Project a strip's plane into the stage. Its left and right edges share
  // the exact same projected coordinates as the adjoining strips.
  function projectStrip(left, right, width) {
    const dx = (right.x - left.x) / width;
    const dw = (right.w - left.w) / width;
    return `matrix3d(${dx + centerX * dw}, ${centerY * dw}, 0, ${dw}, 0, 1, 0, 0, 0, 0, 1, 0, ${left.x + centerX * left.w}, ${centerY * left.w - cardHeight / 2}, 0, ${left.w})`;
  }

  function sample(across, curvature, slot) {
    const u = across / cardWidth - 0.5;
    const half = curvature / 2;
    const offset = half ? Math.sin(u * curvature) / (2 * Math.sin(half)) : u;
    const x = slot * pitch + offset * cardWidth * faceScale;
    // Project the row onto one shallow drum profile.
    const edge = Math.min(1.25, Math.abs(x / centerX));
    const depth = (curvature / fullBend) * 0.135 * edge * edge;
    const w = 1 / (faceScale * (1 + depth));
    return { x: x * w, w };
  }

  function render() {
    if (!cardWidth || !cardHeight) return;
    const stripWidth = cardWidth / sliceCount;
    const visibleLimit = (centerX + (cardWidth * faceScale) / 2 + 8) / pitch;

    cards.forEach((card, i) => {
      const slot = wrap(i - position + count / 2) - count / 2;
      const distance = Math.abs(slot);
      const visible = distance < visibleLimit;
      const surface = surfaces[i];

      if (!visible) {
        if (surface.visible) {
          card.style.visibility = "hidden";
          surface.visible = false;
        }
        return;
      }

      if (!surface.visible) {
        card.style.visibility = "visible";
        surface.visible = true;
      }

      const emphasis = 1 - ease(Math.min(1, distance / 0.85));
      const ink = 0.25 + 0.75 * emphasis;
      const bend = fullBend * ease(Math.min(1, distance));
      const live = 1 - ease(Math.min(1, Math.max(0, (bend - 0.004) / 0.024)));

      card.style.zIndex = String(Math.max(0, Math.round(100 - distance * 10)));

      const geomChanged =
        surface.lastLayoutVersion !== layoutVersion ||
        Math.abs(slot - surface.lastSlot) > 1e-5 ||
        Math.abs(bend - surface.lastBend) > 1e-5;

      if (geomChanged) {
        const top = [];
        const bottom = [];
        for (let k = 0; k < samplePositions.length; k++) {
          const { x, w } = sample(samplePositions[k], bend, slot);
          const px = (centerX + x / w).toFixed(2);
          const halfY = (cardHeight / 2 - cornerInsets[k]) / w;
          top.push(`${px},${(centerY - halfY).toFixed(2)}`);
          bottom.push(`${px},${(centerY + halfY).toFixed(2)}`);
        }
        bottom.reverse();
        surface.outline.setAttribute("d", `M${top.join(" L")} L${bottom.join(" L")} Z`);
      }

      const copy = copies[i];
      if (live > 0) {
        copy.style.visibility = "visible";
        copy.style.opacity = (live * ink).toFixed(4);
        copy.style.pointerEvents = live > 0.98 && i === selected ? "auto" : "none";
        if (geomChanged) {
          const tx = centerX + slot * pitch - (cardWidth * faceScale) / 2;
          const ty = centerY - (cardHeight * faceScale) / 2;
          copy.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${faceScale})`;
        }
      } else {
        copy.style.visibility = "hidden";
        copy.style.opacity = "0";
        copy.style.pointerEvents = "none";
      }

      if (live < 1) {
        surface.slicesWrap.style.visibility = "visible";
        surface.slicesWrap.style.opacity = ((1 - live) * ink).toFixed(4);
        if (geomChanged) {
          let left = sample(0, bend, slot);
          surface.slices.forEach(({ slice }, j) => {
            const right = sample((j + 1) * stripWidth, bend, slot);
            slice.style.transform = projectStrip(left, right, stripWidth);
            left = right;
          });
        }
      } else {
        surface.slicesWrap.style.visibility = "hidden";
        surface.slicesWrap.style.opacity = "0";
      }

      surface.lastSlot = slot;
      surface.lastBend = bend;
      surface.lastLayoutVersion = layoutVersion;
    });
  }

  function enterSettle(next, speed) {
    target = next;
    velocity = speed;
    const dist = Math.abs(target - position);
    const absSpeed = Math.abs(speed);
    activeSettleTau = absSpeed > 0.0006 && dist > 0.05
      ? Math.max(140, Math.min(200, dist / absSpeed))
      : settleTau;
    mode = "settle";
  }

  function pickNudgeTarget(startPos, movedDelta, speed, leadMs) {
    const origin = Math.round(startPos);
    let dest = Math.round(position + speed * leadMs);
    if (dest === origin && Math.abs(movedDelta) >= nudgeThreshold) {
      dest = origin + Math.sign(movedDelta);
    }
    return dest;
  }

  function finishWheel() {
    const totalMove = wheelTarget - wheelStartPos;
    if (Math.abs(velocity) > 0.0022) {
      mode = "coast";
      return;
    }
    goTo(pickNudgeTarget(wheelStartPos, totalMove, velocity, 210), velocity);
  }

  function animate(now) {
    const elapsed = previousTime ? Math.max(1, Math.min(now - previousTime, 48)) : 16;

    if (reducedMotion.matches) {
      if (mode === "drag" && drag?.started) {
        position = drag.target;
      } else if (mode === "wheel") {
        position = wheelTarget;
      } else if (mode === "settle") {
        position = target;
      } else if (mode === "coast") {
        position = Math.round(position + velocity * coastTau);
      }
      velocity = 0;
      if (mode !== "drag") mode = "idle";
    } else if (mode === "drag" && drag?.started) {
      const prev = position;
      position += (drag.target - position) * (1 - Math.exp(-elapsed / dragFollowTau));
      velocity = (position - prev) / elapsed;
    } else if (mode === "wheel") {
      ({ pos: position, vel: velocity } = stepSpring(position, velocity, wheelTarget, wheelFollowTau, elapsed));
      const idleFor = now - lastWheelTime;
      const tailSettled = idleFor >= wheelTailMs &&
        Math.abs(wheelTarget - position) < 0.02 &&
        Math.abs(velocity) < 0.0006;
      if (idleFor >= wheelIdleMs || tailSettled) {
        finishWheel();
      }
    } else if (mode === "coast") {
      const decay = Math.exp(-elapsed / coastTau);
      position += velocity * coastTau * (1 - decay);
      velocity *= decay;
      if (Math.abs(velocity) <= 0.0017) {
        const candidate = Math.round(position + velocity * 240);
        const ahead = (candidate - position) * velocity >= -0.02 * Math.abs(velocity);
        if (ahead || Math.abs(velocity) <= 0.0006) {
          enterSettle(candidate, velocity);
        }
      }
    } else if (mode === "settle") {
      ({ pos: position, vel: velocity } = stepSpring(position, velocity, target, activeSettleTau, elapsed));
      if (Math.abs(position - target) < 0.0004 && Math.abs(velocity) < 0.000008) {
        position = target;
        velocity = 0;
        mode = "idle";
      }
    }

    setCurrent(wrap(Math.round(position)));
    render();

    const dragMoving = mode === "drag" && drag?.started && Math.abs(drag.target - position) >= 0.0001;
    const keepGoing = !reducedMotion.matches &&
      (dragMoving || mode === "wheel" || mode === "coast" || mode === "settle");

    if (keepGoing) {
      previousTime = now;
      frame = requestAnimationFrame(animate);
    } else {
      previousTime = 0;
      frame = 0;
    }
  }

  function scheduleFrame() {
    if (!frame) {
      previousTime = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }

  function layout() {
    const stageWidth = stage.clientWidth;
    const stageHeight = stage.clientHeight;
    if (!stageWidth || !stageHeight) return;

    const narrow = stageWidth < 640;
    const width = Math.min(narrow ? stageWidth * 1.08 : stageWidth * 0.48, 860);
    const height = Math.min(width * 1.72, stageHeight * 0.96);
    cardWidth = width;
    pitch = width * faceScale + Math.max(9, Math.min(22, stageWidth * 0.015));
    cardHeight = height;
    centerX = stageWidth / 2;
    centerY = Math.max((height * faceScale) / 2 + 16, stageHeight * 0.5);
    dragDistance = Math.min(width * 0.58, stageWidth * 0.62);

    const cornerRadius = Math.min(20 / faceScale, width / 2, height / 2);
    const cornerSteps = 6;
    const cornerOffsets = Array.from(
      { length: cornerSteps + 1 },
      (_, step) => (cornerRadius * step) / cornerSteps,
    );
    const stripWidth = width / sliceCount;
    samplePositions = [
      ...cornerOffsets,
      ...Array.from({ length: sliceCount - 1 }, (_, j) => (j + 1) * stripWidth)
        .filter((across) => across > cornerRadius && across < width - cornerRadius),
      ...cornerOffsets.map((across) => width - across).reverse(),
    ];
    cornerInsets = samplePositions.map((across) => {
      const inset = Math.max(0, cornerRadius - Math.min(across, width - across));
      return cornerRadius - Math.sqrt(Math.max(0, cornerRadius ** 2 - inset ** 2));
    });
    layoutVersion += 1;

    stage.style.setProperty("--arc-width", `${width}px`);
    stage.style.setProperty("--arc-height", `${height}px`);
    stage.style.setProperty("--arc-radius", `${cornerRadius}px`);
    render();
  }

  function goTo(next, speed = velocity) {
    enterSettle(next, speed);
    scheduleFrame();
  }

  function step(direction) {
    const base = mode === "settle" ? Math.round(target) : Math.round(position);
    goTo(base + direction);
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
      startPos: position,
      target: position,
      samples: [{ pos: position, time: performance.now() }],
      started: false,
    };
  });

  stage.addEventListener("pointermove", (event) => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (!drag.started) {
      if (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(event.clientY - drag.y)) return;
      drag.startPos = position;
      drag.started = true;
      mode = "drag";
      stage.setPointerCapture(event.pointerId);
      stage.classList.add("is-dragging");
    }
    const now = performance.now();
    drag.target = drag.startPos - dx / dragDistance;
    drag.samples.push({ pos: drag.target, time: now });
    const cutoff = now - 110;
    while (drag.samples.length > 2 && drag.samples[0].time < cutoff) {
      drag.samples.shift();
    }
    scheduleFrame();
  });

  function endDrag(event) {
    if (drag?.id !== event.pointerId) return;
    const released = drag;
    drag = null;
    if (!released.started) return;

    const now = performance.now();
    const cutoff = now - 90;
    const recent = released.samples.filter((s) => s.time >= cutoff);
    let speed = 0;
    if (event.type === "pointerup" && recent.length >= 2 && now - recent[recent.length - 1].time < 65) {
      const first = recent[0];
      const last = recent[recent.length - 1];
      const span = last.time - first.time;
      if (span >= 8) {
        speed = (last.pos - first.pos) / span;
      }
    }
    speed = Math.max(-0.02, Math.min(0.02, speed));

    suppressClick = true;
    stage.classList.remove("is-dragging");

    if (Math.abs(speed) > 0.0022) {
      velocity = speed;
      mode = "coast";
      scheduleFrame();
      return;
    }

    goTo(pickNudgeTarget(released.startPos, position - released.startPos, speed, 220), speed);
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
    if (index < 0 || (index === selected && mode === "idle")) return;
    const anchor = mode === "settle" ? Math.round(target) : Math.round(position);
    const distance = wrap(index - anchor + count / 2) - count / 2;
    goTo(anchor + distance);
  });

  stage.addEventListener("wheel", (event) => {
    if (event.ctrlKey || drag?.started) return;
    const vertical = Math.abs(event.deltaY) > Math.abs(event.deltaX);
    const delta = vertical ? event.deltaY : event.deltaX;
    if (!delta) return;

    const scrollable = event.target.closest(".is-current .arc-card-copy");
    if (vertical && scrollable && (delta > 0
      ? scrollable.scrollTop + scrollable.clientHeight < scrollable.scrollHeight - 1
      : scrollable.scrollTop > 0)) return;

    event.preventDefault();
    const pixels = delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientWidth : 1);
    const scale = Math.max(260, Math.min(dragDistance * 1.05, 360));
    const movement = Math.max(-0.9, Math.min(0.9, pixels / scale));

    if (mode !== "wheel") {
      wheelStartPos = position;
      wheelTarget = position;
      mode = "wheel";
    }
    wheelTarget += movement;
    lastWheelTime = performance.now();
    scheduleFrame();
  }, { passive: false });

  window.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const targetEl = event.target instanceof Element ? event.target : null;
    if (targetEl?.closest("input, textarea, select, [contenteditable], .lp-search-overlay, .lp-nav")) return;
    event.preventDefault();
    step(event.key === "ArrowRight" ? 1 : -1);
  });

  stage.tabIndex = 0;
  stage.setAttribute("aria-label", "Drag or use the left and right arrow keys to browse cards");
  carousel.classList.add("is-ready");
  setCurrent(0);
  layout();
  new ResizeObserver(layout).observe(stage);
})();
