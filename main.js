/* Tayyeb Aslam · portfolio interactions
   Smooth scrolling, line reveals, a scroll progress bar, a marquee that
   reacts to scroll speed, and the current-section state in the nav.
   Everything is optional: without JS the page is fully readable, and
   prefers-reduced-motion turns the motion off. */

(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const topbar = document.querySelector(".topbar");
  const headerOffset = () => (topbar ? topbar.offsetHeight + 8 : 0);

  /* ---------- smooth scroll (Lenis, vendored) ---------- */
  let lenis = null;
  if (!reduceMotion && typeof window.Lenis === "function") {
    lenis = new window.Lenis({ lerp: 0.12, smoothWheel: true });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (ev) => {
      const href = a.getAttribute("href");
      const target = href === "#top" ? 0 : document.querySelector(href);
      if (target === null) return;
      if (lenis) {
        ev.preventDefault();
        lenis.scrollTo(target, { offset: target === 0 ? 0 : -headerOffset(), duration: 1.1 });
        if (href !== "#top") history.replaceState(null, "", href);
      }
    });
  });

  /* ---------- reveals ---------- */
  const revealEls = Array.from(document.querySelectorAll(".reveal, .mask"));
  const immediate = new Set(document.querySelectorAll("[data-reveal-now] .mask, .hero .reveal"));
  requestAnimationFrame(() => immediate.forEach((el) => el.classList.add("in-view")));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("in-view"));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => { if (!immediate.has(el)) io.observe(el); });
  }

  /* ---------- scroll progress ---------- */
  const bar = document.querySelector(".scroll-progress");
  let ticking = false;
  let lastY = window.scrollY;
  let velocity = 0;
  const onFrame = () => {
    ticking = false;
    const y = window.scrollY;
    const docH = root.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = `scaleX(${docH > 0 ? Math.min(1, y / docH) : 0})`;
  };
  onFrame();
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    velocity = y - lastY;
    lastY = y;
    if (!ticking) { ticking = true; requestAnimationFrame(onFrame); }
  }, { passive: true });

  /* ---------- marquee: drifts on its own, leans and speeds up while scrolling ---------- */
  const track = document.querySelector(".marquee__track");
  if (track && !reduceMotion) {
    track.classList.add("is-driven");
    let half = track.scrollWidth / 2, offset = 0, skew = 0, visible = true;
    window.addEventListener("resize", () => { half = track.scrollWidth / 2; });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(track);
    }
    const drive = () => {
      if (visible) {
        const targetSkew = Math.max(-10, Math.min(10, velocity * 0.45));
        skew += (targetSkew - skew) * 0.1;
        velocity *= 0.9;
        offset -= 0.5 + Math.abs(skew) * 0.15;
        if (half && -offset >= half) offset += half;
        track.style.transform = `translate3d(${offset.toFixed(2)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
      }
      requestAnimationFrame(drive);
    };
    requestAnimationFrame(drive);
  }

  /* ---------- current section in the nav ---------- */
  const navLinks = new Map(
    Array.from(document.querySelectorAll(".nav a")).map((a) => [a.getAttribute("href"), a])
  );
  if ("IntersectionObserver" in window && navLinks.size) {
    const navIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const link = navLinks.get("#" + entry.target.id);
          navLinks.forEach((l) => l.classList.remove("is-current"));
          if (link) link.classList.add("is-current");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["work", "projects", "stack", "about", "contact"].forEach((id) => {
      const s = document.getElementById(id);
      if (s) navIo.observe(s);
    });
  }
})();
