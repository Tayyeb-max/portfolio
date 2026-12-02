(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = document.getElementById("nav");

  // Reveal on scroll
  const items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    items.forEach((el) => io.observe(el));
  }

  // Tilted browsers straighten as they reach the middle of the screen
  const stages = Array.from(document.querySelectorAll(".stage"));
  let ticking = false;
  const update = () => {
    ticking = false;
    nav.classList.toggle("is-scrolled", window.scrollY > 12);
    if (reduce) return;
    const vh = window.innerHeight;
    for (const s of stages) {
      const r = s.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      const center = r.top + r.height / 2;
      const d = Math.min(1, Math.abs(center - vh / 2) / (vh * 0.75)); // 0 at middle, 1 far away
      s.style.setProperty("--k", (0.3 + 0.7 * d).toFixed(3));
    }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();

  // Hero collage follows the pointer a little
  const collage = document.getElementById("collage");
  if (collage && !reduce && window.matchMedia("(hover: hover) and (min-width: 1101px)").matches) {
    const hero = document.querySelector(".hero");
    hero.addEventListener("pointermove", (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      collage.style.setProperty("--cry", (-18 + x * 8).toFixed(2) + "deg");
      collage.style.setProperty("--crx", (12 - y * 6).toFixed(2) + "deg");
    });
    hero.addEventListener("pointerleave", () => {
      collage.style.removeProperty("--cry");
      collage.style.removeProperty("--crx");
    });
  }
})();
