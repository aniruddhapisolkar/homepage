---
title: "Hello, I'm Aniruddha."
description: "My personal corner of the internet — a home for writing, projects, and ideas."
---

<div class="home-story">
  <section class="story-row" aria-labelledby="story-home">
    <div class="story-copy">
      <p class="story-typed">This is my little corner of the internet; a space for the things I'm learning, the things I'm building, and the questions I'm still figuring out.</p>

      <h2 id="story-home">Make yourself at home</h2>
      <ul class="story-links">
        <li><a href="blog/">Blog</a><span> — long-form writing, essays, experiments, and reflections.</span></li>
        <li><a href="cookbook/">Cookbook</a><span> — things I bake and brew.</span></li>
        <li><a href="portfolio/">Portfolio</a><span> — projects, work in progress, and things I've made.</span></li>
        <li><a href="about/">About</a><span> — a little more about the person behind this site.</span></li>
      </ul>
      <p class="story-contact"><a href="mailto:aniruddha.pisolkar@gmail.com">Contact me</a></p>
    </div>
    <div class="story-visual">
      <div class="story-placeholder" role="img" aria-label="Image placeholder 1. Add a homepage image here.">
        <span class="story-placeholder__number">IMAGE 01</span>
        <span class="story-placeholder__label">Add an image here</span>
      </div>
    </div>
  </section>

  <section class="story-row" aria-labelledby="story-learning">
    <div class="story-copy">
      <h2 id="story-learning">What I'm learning</h2>
      <p class="story-typed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. I like following a question far enough to understand the ideas beneath it, then finding a way to explain what I learned.</p>
    </div>
    <div class="story-visual">
      <div class="story-placeholder" role="img" aria-label="Image placeholder 2. Add an image related to learning here.">
        <span class="story-placeholder__number">IMAGE 02</span>
        <span class="story-placeholder__label">Replace with your image</span>
      </div>
    </div>
  </section>

  <section class="story-row" aria-labelledby="story-building">
    <div class="story-copy">
      <h2 id="story-building">Things I'm building</h2>
      <p class="story-typed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. This space is for projects, experiments, and small ideas that grow into something useful after a lot of patient work.</p>
    </div>
    <div class="story-visual">
      <div class="story-placeholder" role="img" aria-label="Image placeholder 3. Add an image related to a project here.">
        <span class="story-placeholder__number">IMAGE 03</span>
        <span class="story-placeholder__label">Replace with your image</span>
      </div>
    </div>
  </section>

  <section class="story-row" aria-labelledby="story-ideas">
    <div class="story-copy">
      <h2 id="story-ideas">Ideas I'm exploring</h2>
      <p class="story-typed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Some thoughts are still rough around the edges. This is a place to collect them, connect them, and see which ones deserve more attention.</p>
    </div>
    <div class="story-visual">
      <div class="story-placeholder" role="img" aria-label="Image placeholder 4. Add an image related to an idea here.">
        <span class="story-placeholder__number">IMAGE 04</span>
        <span class="story-placeholder__label">Replace with your image</span>
      </div>
    </div>
  </section>

  <section class="story-row" aria-labelledby="story-outside">
    <div class="story-copy">
      <h2 id="story-outside">Outside the screen</h2>
      <p class="story-typed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. A good life has room for making things, asking better questions, sharing a meal, and stepping away long enough to notice the world.</p>
    </div>
    <div class="story-visual">
      <div class="story-placeholder" role="img" aria-label="Image placeholder 5. Add an image from everyday life here.">
        <span class="story-placeholder__number">IMAGE 05</span>
        <span class="story-placeholder__label">Replace with your image</span>
      </div>
    </div>
  </section>
</div>

<script>
(() => {
  const rows = [...document.querySelectorAll(".home-story .story-row")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    rows.forEach((row) => row.classList.add("story-row--image-visible"));
    return;
  }

  const typeRow = (row) => {
    const paragraphs = [...row.querySelectorAll(".story-typed")];
    if (!paragraphs.length) {
      row.classList.add("story-row--image-visible");
      return;
    }

    let remaining = paragraphs.length;
    const finishOne = () => {
      remaining -= 1;
      if (remaining === 0) row.classList.add("story-row--image-visible");
    };

    paragraphs.forEach((paragraph) => {
      const fullText = paragraph.textContent;
      const accessibleText = document.createElement("span");
      accessibleText.className = "story-screen-reader";
      accessibleText.textContent = fullText;

      const output = document.createElement("span");
      output.className = "story-typewriter-output";
      output.setAttribute("aria-hidden", "true");
      paragraph.replaceChildren(accessibleText, output);

      let position = 0;
      const typeNext = () => {
        if (position >= fullText.length) {
          finishOne();
          return;
        }
        output.textContent += fullText[position];
        const character = fullText[position];
        position += 1;
        const pause = /[.!?]/.test(character) ? 110 : /[,;:]/.test(character) ? 55 : 17;
        window.setTimeout(typeNext, pause);
      };
      typeNext();
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      typeRow(entry.target);
    });
  }, { threshold: 0.28 });

  rows.forEach((row) => observer.observe(row));
})();
</script>
