/* Tayyeb Aslam portfolio: portrait parallax, scramble type, reveals. Content works without this file. */
(function () {
  "use strict";
  var doc = document.documentElement;
  window.__motionReady = true;
  var motion = doc.classList.contains("motion");
  var finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var desk = matchMedia("(min-width: 1001px) and (hover: hover) and (pointer: fine)").matches;

  /* ------------------------------------------------------------ portrait: subtle pointer parallax (desktop) */
  var pic = document.querySelector(".hero__img");
  if (pic && motion && finePointer) {
    var hero0 = document.querySelector(".hero"), tx = 0, ty = 0, cx = 0, cy = 0, praf = 0;
    var step = function () {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      pic.style.translate = cx.toFixed(2) + "px " + cy.toFixed(2) + "px";
      praf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.05 ? requestAnimationFrame(step) : 0;
    };
    hero0.addEventListener("pointermove", function (e) {
      tx = (e.clientX / innerWidth - 0.5) * -14; ty = (e.clientY / innerHeight - 0.5) * -8;
      if (!praf) praf = requestAnimationFrame(step);
    });
    hero0.addEventListener("pointerleave", function () { tx = 0; ty = 0; if (!praf) praf = requestAnimationFrame(step); });
  }

  /* ------------------------------------------------------------ scramble type */
  var GLYPHS = "#%&*+=/<>_01{}[]$";
  function rnd() { return GLYPHS.charAt((Math.random() * GLYPHS.length) | 0); }
  function escapeHTML(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function scrambleHero(el, dur, delay) {
    var text = el.textContent, n = text.length, t0 = 0;
    el.style.minHeight = el.offsetHeight + "px";
    function frame(now) {
      if (!t0) t0 = now + (delay || 0);
      var p = Math.max(0, Math.min(1, (now - t0) / dur));
      var at = Math.floor(p * n), out = escapeHTML(text.slice(0, at));
      if (p < 1) {
        var blk = "";
        for (var i = at; i < Math.min(n, at + 3); i++) blk += text.charAt(i) === " " ? " " : rnd();
        var rest = "";
        for (var q = at + 3; q < n; q++) rest += text.charAt(q) === " " ? " " : (Math.random() < 0.5 ? rnd() : text.charAt(q));
        out += "<mark>" + escapeHTML(blk) + '</mark><span class="ghost">' + escapeHTML(rest) + "</span>";
        el.innerHTML = out;
        requestAnimationFrame(frame);
      } else {
        el.textContent = text;
        el.style.minHeight = "";
      }
    }
    requestAnimationFrame(frame);
  }

  function scrambleNodes(el, dur) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], orig = [], total = 0, node;
    while ((node = walker.nextNode())) { nodes.push(node); orig.push(node.nodeValue); total += node.nodeValue.length; }
    var t0 = 0;
    function frame(now) {
      if (!t0) t0 = now;
      var p = Math.min(1, (now - t0) / dur), at = Math.floor(p * total), base = 0;
      for (var a = 0; a < nodes.length; a++) {
        var s = orig[a], o = "";
        for (var i = 0; i < s.length; i++) {
          var g = base + i, ch = s.charAt(i);
          o += g < at || ch === " " ? ch : (g < at + 6 ? rnd() : ch);
        }
        nodes[a].nodeValue = o; base += s.length;
      }
      if (p < 1) requestAnimationFrame(frame);
      else for (var b = 0; b < nodes.length; b++) nodes[b].nodeValue = orig[b];
    }
    requestAnimationFrame(frame);
  }

  if (motion) {
    var heroLine = document.querySelector('[data-scramble="hero"]');
    if (heroLine && finePointer) scrambleHero(heroLine, 1100, 120);
  }

  /* ------------------------------------------------------------ reveals */
  if (motion && "IntersectionObserver" in window) {
    var sel = ".card, .row, .layer, .job, .job__notes, .also__head, .also__worked, .sechead__note, .exp__about, .contact__row, .contact__links, .pager__link, .case__visual, .case__body, .case__gallery figure";
    var els = Array.prototype.slice.call(document.querySelectorAll(sel));
    var vh = window.innerHeight;
    els.forEach(function (el) { if (el.getBoundingClientRect().top > vh * 0.92) el.classList.add("rv"); });
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, i = n++;
        el.style.setProperty("--i", i);
        el.classList.add("in");
        io.unobserve(el);
        setTimeout(function () { el.classList.remove("rv", "in"); el.style.removeProperty("--i"); }, 1300 + i * 70);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (el) { if (el.classList.contains("rv")) io.observe(el); });

    var heads = document.querySelectorAll("[data-scramble]:not([data-scramble='hero'])");
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { scrambleNodes(e.target, 750); io2.unobserve(e.target); } });
    }, { threshold: 0.6 });
    Array.prototype.forEach.call(heads, function (h) { io2.observe(h); });
  }

  /* ------------------------------------------------------------ desktop extras (GSAP + ScrollTrigger) */
  function load(src) {
    return new Promise(function (ok, bad) { var s = document.createElement("script"); s.src = src; s.async = false; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
  }
  if (motion && desk) {
    load("/vendor/gsap.min.js").then(function () { return load("/vendor/ScrollTrigger.min.js"); }).then(function () {
      var gsap = window.gsap, ST = window.ScrollTrigger;
      if (!gsap || !ST) return;
      gsap.registerPlugin(ST);
      var hero = document.querySelector(".hero");
      if (hero) {
        gsap.to(".hero__portrait", { yPercent: 10, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero__in", { yPercent: -8, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero__img", { opacity: 0.25, ease: "none", scrollTrigger: { trigger: hero, start: "30% top", end: "bottom top", scrub: true } });
      }
      var marq = Array.prototype.slice.call(document.querySelectorAll(".marquee ul"));
      if (marq.length && marq[0].getAnimations) {
        var anims = [];
        marq.forEach(function (u) { anims = anims.concat(u.getAnimations()); });
        var settle;
        ST.create({ start: 0, end: "max", onUpdate: function (s) {
          var v = Math.min(5, 1 + Math.abs(s.getVelocity()) / 400);
          anims.forEach(function (a) { a.playbackRate = v; });
          clearTimeout(settle);
          settle = setTimeout(function () { anims.forEach(function (a) { a.playbackRate = 1; }); }, 160);
        } });
      }
      var ct = document.querySelector(".contact__title");
      if (ct) gsap.fromTo(ct, { xPercent: -3 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "top 35%", scrub: true } });
    }).catch(function () {});
  }
})();
