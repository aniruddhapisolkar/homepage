(() => {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const story = document.querySelector(".home-story");
  if (!story || motion.matches || !window.CSS?.highlights || !window.Highlight) return;

  const pending = new Highlight();
  const title = document.querySelector(".lp-header .lp-title");
  const segmenter = window.Intl?.Segmenter ? new Intl.Segmenter() : null;

  // The ranges hide unread text in place so Markdown formatting and wrapping
  // stay intact, including inline links and emphasis.
  function textRuns(element) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const runs = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const parent = node.parentElement;
      if (!node.data.trim() || parent.closest(".lp-heading-anchor")) continue;
      const characters = segmenter
        ? Array.from(segmenter.segment(node.data), ({ segment }) => segment)
        : Array.from(node.data);
      const range = new Range();
      range.selectNodeContents(node);
      pending.add(range);
      const decorations = [parent.closest("li"), parent.closest("a")].filter(Boolean);
      decorations.forEach((element) => element.classList.add("story-text-pending"));
      runs.push({
        node,
        range,
        characters,
        decorations,
        heading: Boolean(parent.closest("h1, h2, h3, h4, h5, h6")),
      });
    }
    return runs;
  }

  const sections = [...story.querySelectorAll(".story-row")].map((row, index) => {
    const copy = row.querySelector(".story-copy");
    const runs = index === 0 && title ? [...textRuns(title), ...textRuns(copy)] : textRuns(copy);
    return { row, copy, runs, done: false };
  });
  if (!sections.length) return;

  let active = null;
  let timer = 0;
  let frame = 0;

  function finish(section) {
    if (section.done) return;
    if (active === section) {
      window.clearTimeout(timer);
      active = null;
    }
    for (const { range, decorations } of section.runs) {
      pending.delete(range);
      decorations.forEach((element) => element.classList.remove("story-text-pending"));
    }
    section.row.classList.add("story-row--revealed");
    section.done = true;
  }

  function reveal(section) {
    if (active === section) return;
    if (active) finish(active);
    if (section.done) return;
    active = section;

    let runIndex = 0;
    let characterIndex = 0;
    let offset = 0;

    function typeNext() {
      const run = section.runs[runIndex];
      if (!run) {
        finish(section);
        return;
      }

      if (!run.heading) section.row.classList.add("story-row--revealed");
      if (characterIndex === 0) {
        run.decorations.forEach((element) => element.classList.remove("story-text-pending"));
      }
      const character = run.characters[characterIndex++];
      offset += character.length;
      run.range.setStart(run.node, offset);

      if (characterIndex === run.characters.length) {
        pending.delete(run.range);
        runIndex++;
        characterIndex = 0;
        offset = 0;
      }

      const delay = run.heading ? 46 : 33;
      const pause = /[.!?]/u.test(character) ? 100 : /[,;:]/u.test(character) ? 45 : 0;
      timer = window.setTimeout(typeNext, delay + pause);
    }

    typeNext();
  }

  function revealAtScrollPosition() {
    frame = 0;
    const trigger = Math.min(window.innerHeight * 0.55, 420);
    const atBottom = window.scrollY > 0 &&
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const section = atBottom ? sections.at(-1) : sections.findLast(
      ({ copy }) => copy.getBoundingClientRect().top <= trigger
    );
    reveal(section ?? sections[0]);
  }

  function onScroll() {
    if (!frame) frame = window.requestAnimationFrame(revealAtScrollPosition);
  }

  CSS.highlights.set("home-story-pending", pending);
  story.classList.add("home-story--animated");
  sections.forEach((section) => {
    section.copy.addEventListener("focusin", () => finish(section), { once: true });
  });
  window.addEventListener("scroll", onScroll, { passive: true });
  if (window.scrollY === 0) {
    reveal(sections[0]);
  } else {
    revealAtScrollPosition();
  }

  motion.addEventListener("change", () => {
    if (!motion.matches) return;
    window.removeEventListener("scroll", onScroll);
    window.cancelAnimationFrame(frame);
    sections.forEach(finish);
    story.classList.remove("home-story--animated");
    CSS.highlights.delete("home-story-pending");
  });
})();
