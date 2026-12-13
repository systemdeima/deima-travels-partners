/* Deima Travels Partners · 3D island hero
   Loads three.js only after the page has painted, and only on a desktop-size screen with WebGL,
   no reduced-motion setting and no data-saver. Otherwise the photo slider stays (it is in the HTML).
   The headline and buttons are plain HTML, so they are readable before any of this runs. */
(function () {
  const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
  let live = null, threeP = null;

  function capable() {
    if (!matchMedia('(min-width: 900px)').matches) return false;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const c = navigator.connection; if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return false;
    try { const cv = document.createElement('canvas'); return !!(cv.getContext('webgl2') || cv.getContext('webgl')); } catch (e) { return false; }
  }
  const idle = (fn) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 2500 }) : setTimeout(fn, 900));

  function unmount() { if (live) { live.stop(); live = null; } }

  function mount(D, tr) {
    unmount();
    const host = document.getElementById('isl3d'), stage = document.getElementById('stage');
    if (!host || !stage || !capable()) return;
    const start = () => {
      threeP = threeP || import(THREE_URL);
      threeP.then((THREE) => {
        if (!document.body.contains(host)) return;
        try { live = build(THREE, D, tr, host, stage); } catch (e) { stage.classList.remove('is3d'); }
      }).catch(() => { /* no network for the library: the photo slider stays */ });
    };
    if (document.readyState === 'complete') idle(start); else addEventListener('load', () => idle(start), { once: true });
  }

  function build(THREE, D, tr, host, stage) {
    const pr = (lon, lat) => [(lon - 79.55) * 110, (9.95 - lat) * 110];
    const pts = D.map.outline.replace(/[MZ]/g, '').trim().split(/\s*L\s*|\s+/).filter(Boolean).map((p) => p.split(',').map(Number));
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    pts.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, DEPTH = 16;
    const P = (x, y) => new THREE.Vector2(x - cx, -(y - cy));

    const shape = new THREE.Shape(pts.map(([x, y]) => P(x, y)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: true, bevelThickness: 2.5, bevelSize: 2, bevelSegments: 3, curveSegments: 4 });
    const top = new THREE.MeshStandardMaterial({ color: 0x2f6fe4, roughness: 0.55, metalness: 0.08 });
    const side = new THREE.MeshStandardMaterial({ color: 0x0c2c72, roughness: 0.8 });
    const isl = new THREE.Mesh(geo, [top, side]);

    const group = new THREE.Group(); group.add(isl);
    const world = new THREE.Group(); world.add(group); world.rotation.x = -Math.PI / 2.35;

    // soft shadow disc under the island
    const sh = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28 }));
    sh.scale.set((x1 - x0) * 0.62, (y1 - y0) * 0.52, 1); sh.position.z = -14; group.add(sh);

    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x071e4a, 1.25));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(-160, 260, 320); scene.add(sun);
    const rim = new THREE.DirectionalLight(0xe8c46a, 0.55); rim.position.set(220, -80, 120); scene.add(rim);
    scene.add(world);

    const camera = new THREE.PerspectiveCamera(30, 1, 1, 4000);
    camera.position.set(0, -40, 900); camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.innerHTML = ''; host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    const labels = document.createElement('div'); labels.className = 'isl-lb'; host.appendChild(labels);

    // route: gold arcs + pins + HTML labels
    const routeG = new THREE.Group(); group.add(routeG);
    const gold = new THREE.MeshBasicMaterial({ color: 0xe8c46a }), white = new THREE.MeshBasicMaterial({ color: 0xffffff });
    let tags = [];
    function setRoute(x) {
      routeG.children.slice().forEach((c) => { routeG.remove(c); c.geometry && c.geometry.dispose(); });
      labels.innerHTML = ''; tags = [];
      const stops = x.route.filter((r) => D.map.places[r]);
      const at = (r) => { const [lon, lat] = D.map.places[r]; const [px, py] = pr(lon, lat); const v = P(px, py); return new THREE.Vector3(v.x, v.y, DEPTH + 2.5); };
      for (let i = 0; i < stops.length - 1; i++) {
        const a = at(stops[i]), b = at(stops[i + 1]); if (a.distanceTo(b) < 1) continue;
        const m = a.clone().add(b).multiplyScalar(0.5); m.z += Math.max(26, a.distanceTo(b) * 0.42);
        const curve = new THREE.QuadraticBezierCurve3(a, m, b);
        routeG.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 1.4, 6, false), gold));
      }
      const seen = new Set();
      stops.forEach((r) => {
        if (seen.has(r)) return; seen.add(r);
        const p = at(r), home = r === 'Colombo';
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 22, 6), home ? gold : white); stem.rotation.x = Math.PI / 2; stem.position.set(p.x, p.y, p.z + 11); routeG.add(stem);
        const head = new THREE.Mesh(new THREE.SphereGeometry(home ? 5 : 4, 16, 12), home ? gold : white); head.position.set(p.x, p.y, p.z + 24); routeG.add(head);
        const el = document.createElement('span'); el.textContent = (D.places[r] ? D.places[r][{ en: 0, ko: 1, ja: 2 }[document.documentElement.lang] || 0] : r) || r;
        if (home) el.className = 'home';
        labels.appendChild(el); tags.push([el, head]);
      });
    }
    setRoute(tr);
    const onRoute = (e) => setRoute(e.detail);
    addEventListener('dt-route', onRoute);

    // drag to turn (limited), gentle float
    let rotY = -0.28, rotX = 0, tY = -0.28, tX = 0, drag = null;
    const cv = renderer.domElement;
    const down = (e) => { drag = { x: e.clientX, y: e.clientY, ry: tY, rx: tX }; cv.setPointerCapture(e.pointerId); };
    const move = (e) => { if (!drag) return; tY = Math.max(-0.9, Math.min(0.9, drag.ry + (e.clientX - drag.x) / 260)); tX = Math.max(-0.25, Math.min(0.3, drag.rx + (e.clientY - drag.y) / 500)); };
    const up = () => { drag = null; };
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

    function size() {
      const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      const need = (y1 - y0) * 1.25; camera.position.z = need / 2 / Math.tan((camera.fov * Math.PI) / 360) * (w / h < 0.8 ? 1.25 : 1);
      camera.updateProjectionMatrix();
    }
    const ro = new ResizeObserver(size); ro.observe(host); size();

    let visible = true, raf = 0, t0 = performance.now();
    const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible && !raf) loop(); }, { threshold: 0 }); io.observe(host);
    const v = new THREE.Vector3();
    function loop() {
      raf = 0; if (!visible || document.hidden) return;
      const t = (performance.now() - t0) / 1000;
      rotY += (tY - rotY) * 0.08; rotX += (tX - rotX) * 0.08;
      group.rotation.z = rotY + Math.sin(t * 0.35) * 0.04;
      world.rotation.x = -Math.PI / 2.35 + rotX;
      world.position.y = Math.sin(t * 0.8) * 4;
      renderer.render(scene, camera);
      const w = host.clientWidth, h = host.clientHeight;
      tags.forEach(([el, head]) => { head.getWorldPosition(v); v.project(camera); el.style.transform = `translate(${((v.x + 1) / 2 * w + 10).toFixed(1)}px, ${((1 - v.y) / 2 * h - 9).toFixed(1)}px)`; });
      raf = requestAnimationFrame(loop);
    }
    const vis = () => { if (!document.hidden && !raf) loop(); };
    document.addEventListener('visibilitychange', vis);
    stage.classList.add('is3d');
    loop();

    return {
      stop() {
        cancelAnimationFrame(raf); raf = 0; io.disconnect(); ro.disconnect();
        removeEventListener('dt-route', onRoute); document.removeEventListener('visibilitychange', vis);
        scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
        [top, side, gold, white, sh.material].forEach((m) => m.dispose());
        renderer.dispose(); host.innerHTML = ''; stage.classList.remove('is3d');
      }
    };
  }
  window.DTisland = { mount, unmount };
})();
