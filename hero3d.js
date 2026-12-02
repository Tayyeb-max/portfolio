/* Hero WebGL form: a matte vermilion shape that slowly changes shape behind
   the hero text on large screens.
   - Only loads on wide screens with a fine pointer, and never for
     prefers-reduced-motion or Save-Data. Phones get the plain text hero.
   - Waits until the page has loaded and the browser is idle, so it never
     competes with the text and fonts.
   - Pauses when the hero is off screen. If WebGL is missing it does nothing. */

const canvas = document.getElementById("hero-canvas");

const wanted = () => {
  if (!canvas) return false;
  if (!matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn = navigator.connection;
  if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ""))) return false;
  if (navigator.deviceMemory && navigator.deviceMemory < 4) return false;
  return true;
};

// Merge the duplicated vertices of a non-indexed geometry so normals are smooth.
function toIndexed(THREE, geo) {
  const src = geo.attributes.position.array;
  const map = new Map();
  const pos = [];
  const index = [];
  for (let i = 0; i < src.length; i += 3) {
    const key = `${Math.round(src[i] * 1e4)},${Math.round(src[i + 1] * 1e4)},${Math.round(src[i + 2] * 1e4)}`;
    let id = map.get(key);
    if (id === undefined) {
      id = pos.length / 3;
      map.set(key, id);
      pos.push(src[i], src[i + 1], src[i + 2]);
    }
    index.push(id);
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  out.setIndex(index);
  return out;
}

async function start() {
  const THREE = await import("/vendor/three.module.min.js");

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.z = 6;

  scene.add(new THREE.HemisphereLight(0xfff1e0, 0x40241a, 1.0));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(2.5, 3, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xff6a4a, 0.8);
  rim.position.set(-3, -1.5, -2);
  scene.add(rim);

  const RADIUS = 1;
  const geometry = toIndexed(THREE, new THREE.IcosahedronGeometry(RADIUS, 24));
  const base = geometry.attributes.position.array.slice();
  const material = new THREE.MeshStandardMaterial({ color: 0xb8301a, roughness: 0.55, metalness: 0 });
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  const pos = geometry.attributes.position;
  function displace(t) {
    const arr = pos.array;
    for (let i = 0; i < arr.length; i += 3) {
      const nx = base[i], ny = base[i + 1], nz = base[i + 2];
      const r = RADIUS +
        0.16 * Math.sin(nx * 2.6 + t * 0.7) +
        0.12 * Math.sin(ny * 3.4 - t * 0.5) +
        0.08 * Math.sin(nz * 4.2 + t * 0.9);
      arr[i] = nx * r; arr[i + 1] = ny * r; arr[i + 2] = nz * r;
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  }

  // Place the form by screen fractions so it sits in the hero's empty
  // upper-right corner at any desktop size.
  let baseY = 0;
  function place() {
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const halfW = halfH * camera.aspect;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const cx = w >= 1280 ? 0.8 : 0.84;      // centre, as a fraction of the canvas
    const cy = 0.36;
    const radiusPx = Math.min(w * 0.11, h * 0.19, 175);
    mesh.position.x = (cx * 2 - 1) * halfW;
    baseY = (1 - cy * 2) * halfH;
    mesh.position.y = baseY;
    mesh.scale.setScalar((radiusPx / (h / 2)) * halfH / 1.2);
  }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    place();
  }
  resize();
  window.addEventListener("resize", resize);

  let tx = 0, ty = 0, mx = 0, my = 0, scrollY = window.scrollY;
  window.addEventListener("mousemove", (e) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });

  let t = 0, raf = 0;
  function frame() {
    t += 0.008;
    displace(t);
    mx += (tx - mx) * 0.04;
    my += (ty - my) * 0.04;
    mesh.rotation.y += 0.002;
    mesh.rotation.x = my * 0.3;
    mesh.rotation.z = mx * 0.1;
    mesh.position.y = baseY + scrollY * 0.002;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  const play = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  displace(0);
  renderer.render(scene, camera);
  canvas.classList.add("is-ready");
  play();

  const hero = canvas.closest(".hero");
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop())).observe(hero);
  }
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()));
}

if (wanted()) {
  const go = () => {
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 300));
    idle(() => start().catch(() => { canvas.style.display = "none"; }), { timeout: 2000 });
  };
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go, { once: true });
} else if (canvas) {
  canvas.style.display = "none";
}
