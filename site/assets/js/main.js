/* Shared behaviour: fixed header, phone menu, entries on scroll, "to be added" notes, page change. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* headlines: each word gets its own mask, so words can rise one after the other */
  $$('.hero h1, .ph h1, .au h1, h2[data-r]').forEach(h => { let n = 0; const split = p => [...p.childNodes].forEach(c => { if (c.nodeType === 1) return split(c); if (c.nodeType !== 3) return; const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t.trim()) return f.append(t); const w = document.createElement('span'), s = document.createElement('span'); w.className = 'w'; s.style.setProperty('--n', n++); s.textContent = t; w.append(s); f.append(w); }); c.replaceWith(f); }); split(h); });

  /* the opening: the finished logo flies to its place in the header. Any click, key or scroll skips it */
  const root = document.documentElement;
  if (root.classList.contains('intro')) {
    const box = $('.opening'), mk = $('.mark'), lg = $('.head__logo img').getBoundingClientRect(), r = mk.getBoundingClientRect(), w = lg.width * 46.3 / 262, cx = lg.left + lg.width * (215.54 + 23.13) / 262, cy = lg.top + lg.height / 2, h0 = mk.clientHeight || r.height;
    mk.style.setProperty('--fx', cx - innerWidth / 2 + 'px'); mk.style.setProperty('--fy', cy - innerHeight / 2 + 'px'); mk.style.setProperty('--fs', lg.height / h0); mk.style.setProperty('--fo', 1);
    const end = () => { root.classList.add('is-landed'); box.remove(); ['pointerdown', 'wheel', 'keydown', 'touchmove'].forEach(e => removeEventListener(e, skip)); };
    const skip = () => { box.getAnimations({ subtree: true }).forEach(a => a.finish()); $('.hero').getAnimations({ subtree: true }).forEach(a => { try { a.currentTime = Math.max(a.currentTime, 1250); } catch (_) {} }); end(); };
    const t = setTimeout(end, 2180); ['pointerdown', 'wheel', 'keydown', 'touchmove'].forEach(e => addEventListener(e, () => { clearTimeout(t); if (box.isConnected) skip(); }, { once: true, passive: true }));
  }

  /* header: returns when scrolling up */
  const head = $('[data-head]'); let last = scrollY, ticking = false;
  const onScroll = () => {
    ticking = false; const y = scrollY, past = y > innerHeight * .7;
    if (past !== head.classList.contains('is-fixed')) { head.classList.toggle('is-fixed', past); if (!past) head.classList.remove('is-shown'); }
    if (past && Math.abs(y - last) > 6) head.classList.toggle('is-shown', y < last || head.contains(document.activeElement) && document.activeElement.matches(':focus-visible'));
    last = y;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();
  head.addEventListener('focusin', () => head.classList.contains('is-fixed') && head.classList.add('is-shown'));

  /* mark the section being read */
  const links = $$('.head__nav a').filter(a => a.getAttribute('href')[0] === '#');
  if (links.length) {
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => { const on = l.hash === '#' + e.target.id; l.classList.toggle('is-here', on); on ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'); }); }), { rootMargin: '-45% 0px -50%' });
    $$('main section[id]').forEach(s => seen.observe(s));
  }

  /* phone menu */
  const menu = $('#menu'), openBtn = $('[data-menu-open]');
  if (menu) {
    const rest = $$('body > *').filter(e => e !== menu && e.tagName !== 'SCRIPT');
    const close = (focus = true) => { menu.classList.remove('is-open'); document.body.classList.remove('is-locked'); openBtn.setAttribute('aria-expanded', 'false'); rest.forEach(e => e.inert = false); if (focus) openBtn.focus(); setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 600); };
    openBtn.addEventListener('click', () => { menu.hidden = false; menu.offsetWidth; menu.classList.add('is-open'); document.body.classList.add('is-locked'); openBtn.setAttribute('aria-expanded', 'true'); rest.forEach(e => e.inert = true); $('[data-menu-close]').focus(); });
    $('[data-menu-close]').addEventListener('click', () => close());
    addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) close(); });
    menu.addEventListener('click', e => { if (e.target.closest('.menu__nav a')) close(false); });
    matchMedia('(min-width:1001px)').addEventListener('change', e => { if (e.matches && menu.classList.contains('is-open')) close(false); });
  }

  /* entries */
  const items = $$('[data-r], .step');
  if (!('IntersectionObserver' in window)) items.forEach(e => e.classList.add('is-in'));
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -8%' }); items.filter(e => !e.matches('.step')).forEach(e => io.observe(e)); }

  /* safety net: anything a very fast scroll jumped over appears as soon as scrolling pauses */
  let idle; addEventListener('scroll', () => { clearTimeout(idle); idle = setTimeout(() => items.forEach(e => { if (!e.matches('.step') && !e.matches('.is-in') && e.getBoundingClientRect().top < innerHeight * .92) e.classList.add('is-in'); }), 90); }, { passive: true });

  /* photos start loading two screens early, so no house opens empty */
  if ('IntersectionObserver' in window) { const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { $$('img[loading=lazy]', e.target).forEach(i => i.loading = 'eager'); near.unobserve(e.target); } }), { rootMargin: '200% 0px' }); $$('main > section, footer').forEach(x => near.observe(x)); }

  /* facts the client still has to confirm */
  const toast = $('[data-toast]'); let tt;
  window.say = text => { toast.textContent = text; toast.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('is-on'), 4200); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-soon]'); if (b) say(toast.dataset[b.dataset.soon]); });

  /* page change: the roof rises over the page, then lifts off the next one */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-page]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    if (calm.matches) return; e.preventDefault(); try { sessionStorage.setItem('roof', '1'); } catch (_) {}
    document.documentElement.classList.remove('from-roof'); document.documentElement.classList.add('leave'); setTimeout(() => location.href = a.href + (a.lang ? location.hash : ''), 480);
  });
  addEventListener('pageshow', e => { if (e.persisted) { document.documentElement.classList.remove('leave'); sessionStorage.removeItem('roof'); } });
})();
