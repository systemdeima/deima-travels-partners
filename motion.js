/* Deima Travels Partners · motion system
   Tokens: 160ms (hover), 320ms (UI), 600ms (reveals); one easing: cubic-bezier(.2,.7,.2,1).
   Rules: transform and opacity only; everything off with prefers-reduced-motion;
   hover effects only with a fine pointer; no scroll-jacking (sticky + native scroll only).
   Patterns adapted from smr0x/simple-website-animations (MIT): glass nav, split text,
   number counter, scroll text fill, bento stagger, tilt cards, magnetic button, marquee, image reveal. */
(function () {
  const mm = (q) => window.matchMedia && matchMedia(q).matches;
  const reduce = () => mm('(prefers-reduced-motion: reduce)');
  const fine = () => mm('(hover: hover) and (pointer: fine)');
  let io, cleanups = [];
  const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); cleanups.push(() => el.removeEventListener(ev, fn, opt)); };

  /* 15 · glass nav: frosted pill after 60px */
  const top = document.getElementById('top');
  const navState = () => top && top.classList.toggle('glass', scrollY > 60);
  addEventListener('scroll', navState, { passive: true });

  /* 12 · split text: letters rise in, 28ms apart. Words stay whole so lines never break mid-word */
  function split(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    let n = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            const word = document.createElement('span'); word.className = 'sw';
            [...w].forEach((ch) => { const s = document.createElement('span'); s.className = 'sl'; s.textContent = ch; s.style.setProperty('--d', (n++ * 28) + 'ms'); word.appendChild(s); });
            frag.appendChild(word);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
      });
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
    el.querySelectorAll('.sw').forEach((w) => w.setAttribute('aria-hidden', 'true'));
    requestAnimationFrame(() => el.classList.add('go'));
  }

  /* 13 · number counter */
  function count(el) {
    const end = +el.dataset.count, t0 = performance.now(), dur = 1600;
    const tick = (now) => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(end * e); if (p < 1) requestAnimationFrame(tick); };
    el.textContent = '0'; requestAnimationFrame(tick);
  }

  /* 2 · scroll text fill: words go from faint to full as the line passes the middle of the screen */
  function fill(el) {
    if (!el.dataset.done) {
      el.dataset.done = 1;
      const ja = document.documentElement.lang === 'ja';
      const walk = (node) => [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          const parts = ja ? c.textContent.match(/[^、。]+[、。]?/g) || [] : c.textContent.split(/(\s+)/);
          parts.forEach((w) => { if (/^\s+$/.test(w)) frag.appendChild(document.createTextNode(w)); else if (w) { const s = document.createElement('span'); s.className = 'fw'; s.textContent = w; frag.appendChild(s); } });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) walk(c);
      });
      walk(el);
    }
    const words = [...el.querySelectorAll('.fw')];
    const upd = () => {
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.45)));
      const k = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('lit', i < k));
    };
    on(window, 'scroll', upd, { passive: true }); upd();
  }

  /* 6 · tilt cards (fine pointer only) */
  function tilt(card) {
    on(card, 'pointermove', (e) => {
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-4px)`;
      card.style.setProperty('--gx', ((x + 0.5) * 100).toFixed(1) + '%'); card.style.setProperty('--gy', ((y + 0.5) * 100).toFixed(1) + '%');
    });
    on(card, 'pointerleave', () => { card.style.transform = ''; });
  }

  /* 5 · magnetic button (fine pointer only) */
  function magnet(btn) {
    on(window, 'pointermove', (e) => {
      const r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy);
      btn.style.transform = d < 160 ? `translate(${(dx * 0.28).toFixed(1)}px, ${(dy * 0.28).toFixed(1)}px)` : '';
    }, { passive: true });
  }

  function init(view) {
    cleanups.forEach((f) => f()); cleanups = [];
    if (io) io.disconnect();
    navState();
    const still = reduce();
    document.documentElement.classList.toggle('still', still);
    /* 10 · reveal + stagger */
    const items = document.querySelectorAll('[data-rv], [data-reveal]');
    if (still || !('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('in')); }
    else {
      io = new IntersectionObserver((en) => en.forEach((x) => {
        if (!x.isIntersecting) return;
        x.target.classList.add('in'); io.unobserve(x.target);
        const c = x.target.querySelector('[data-count]'); if (c) count(c);
      }), { rootMargin: '0px 0px -8% 0px' });
      items.forEach((el) => io.observe(el));
    }
    document.querySelectorAll('[data-split]').forEach((el) => { if (still) el.classList.add('go'); else split(el); });
    document.querySelectorAll('[data-fill]').forEach((el) => { if (still) el.classList.add('done'); else fill(el); });
    /* day-by-day progress line on tour pages */
    const tl = document.querySelector('.tlw');
    if (tl && !still) {
      const bar = tl.querySelector('.tlp i');
      const upd = () => { const r = tl.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height)); bar.style.transform = `scaleY(${p.toFixed(3)})`; };
      on(window, 'scroll', upd, { passive: true }); upd();
    } else if (tl) tl.querySelector('.tlp i').style.transform = 'scaleY(1)';
    if (!still && fine()) {
      document.querySelectorAll('.tc').forEach(tilt);
      document.querySelectorAll('.mag').forEach(magnet);
    }
  }
  function refresh() { document.querySelectorAll('.tpanel:not([hidden]) [data-rv]').forEach((el) => el.classList.add('in')); }
  window.DTmotion = { init, refresh, reduce, fine };
})();
