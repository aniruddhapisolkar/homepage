(() => {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const story = document.querySelector(".home-story");
  if (!story || motion.matches || !window.CSS?.highlights ||
      !window.Highlight || !window.IntersectionObserver) return;

  const pending = new Highlight();
  const heading = document.querySelector(".lp-header .lp-title");
  const segmenter = window.Intl?.Segmenter ? new Intl.Segmenter() : null;

  // Hide only the unread portion of each text node. The original DOM,
  // line breaks, formatting, and accessible text stay in place.
  function textRuns(element) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const runs = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.data.trim() || node.parentElement.closest(".lp-heading-anchor")) continue;
      const characters = segmenter
        ? Array.from(segmenter.segment(node.data), ({ segment }) => segment)
        : Array.from(node.data);
      const range = new Range();
      range.selectNodeContents(node);
      pending.add(range);
      runs.push({ node, range, characters });
    }
    return runs;
  }

  const sections = new Map();
  story.querySelectorAll(".story-row").forEach((row, index) => {
    const copy = row.querySelector(".story-copy");
    const blocks = [...copy.querySelectorAll(
      ':scope > h2, :scope > p:not(:has(> a[href^="mailto:"]))'
    )];
    if (index === 0 && heading) blocks.unshift(heading);
    const runs = blocks.flatMap((block) => textRuns(block).map((run) => ({
      ...run,
      delay: block.matches("h1, h2") ? 46 : 33,
      paragraph: block.matches("p"),
    })));
    sections.set(copy, { row, runs, timer: null, started: false });
  });

  function finish(section) {
    window.clearTimeout(section.timer);
    section.runs.forEach(({ range }) => pending.delete(range));
    section.row.classList.add("story-row--revealed");
    section.started = true;
  }

  function reveal(section) {
    section.started = true;
    let runIndex = 0;
    let characterIndex = 0;
    let offset = 0;

    function typeNext() {
      const run = section.runs[runIndex];
      if (!run) {
        finish(section);
        return;
      }

      if (run.paragraph) section.row.classList.add("story-row--revealed");
      const character = run.characters[characterIndex++];
      offset += character.length;
      run.range.setStart(run.node, offset);

      if (characterIndex === run.characters.length) {
        pending.delete(run.range);
        runIndex++;
        characterIndex = 0;
        offset = 0;
      }

      const pause = /[.!?]/u.test(character) ? 100 : /[,;:]/u.test(character) ? 45 : 0;
      section.timer = window.setTimeout(typeNext, run.delay + pause);
    }

    typeNext();
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      const section = sections.get(target);
      if (isIntersecting && !section.started) {
        reveal(section);
      } else if (!isIntersecting && section.started) {
        finish(section);
        observer.unobserve(target);
      }
    }
  }, { rootMargin: "0px 0px -12% 0px" });

  CSS.highlights.set("home-story-pending", pending);
  story.classList.add("home-story--animated");
  sections.forEach((section, copy) => {
    observer.observe(copy);
    copy.addEventListener("focusin", () => {
      finish(section);
      observer.unobserve(copy);
    }, { once: true });
  });

  motion.addEventListener("change", () => {
    if (!motion.matches) return;
    observer.disconnect();
    sections.forEach(finish);
    story.classList.remove("home-story--animated");
    CSS.highlights.delete("home-story-pending");
  });
})();
