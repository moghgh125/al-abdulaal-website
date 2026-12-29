/* Home page behaviour. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), rtl = document.documentElement.dir === 'rtl';
  const go = el => el.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });

  /* ---- depth: scroll and mouse ---- */
  const hero = $('[data-hero]'), scenes = [hero, $('[data-countries]')], crew = $('.about__scene');
  const zoom = $$('.svc__img, .sv .house__win>img, .step .house__win>img, .faq__h .house__win>img, .contact__h .house__win>img'); 
  if (!calm.matches) {
    zoom.forEach(i => i.dataset.z = ''); const clamp = v => Math.max(0, Math.min(1, v)); let q;
    const depth = () => { q = 0; const vh = innerHeight, y = scrollY;
      const zs = zoom.map(i => { const r = i.closest('.house__body').getBoundingClientRect(); return clamp((vh - r.top) / (vh * .62)); }), sz = crew?.getBoundingClientRect(), on = y > 0 && y < hero.offsetHeight;
      zoom.forEach((i, n) => i.style.setProperty('--z', zs[n].toFixed(3))); crew?.style.setProperty('--sz', clamp((vh - (sz?.top || 0)) / (vh * .85)).toFixed(3)); hero.classList.toggle('is-moving', on); if (on) hero.style.setProperty('--sc', y); };
    addEventListener('scroll', () => { q ||= requestAnimationFrame(depth); }, { passive: true }); addEventListener('resize', depth); depth();
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) scenes.forEach(s => { let goal = 0, now = 0, run; const step = () => { now += (goal - now) * .09; s.style.setProperty('--mx', now.toFixed(3)); run = Math.abs(goal - now) > .002 ? requestAnimationFrame(step) : 0; }; s.addEventListener('pointermove', e => { goal = e.clientX / innerWidth * 2 - 1; run ||= requestAnimationFrame(step); }); s.addEventListener('pointerleave', () => { goal = 0; run ||= requestAnimationFrame(step); }); });
  }

  /* ---- services: one house open at a time ---- */
  const svcs = $$('.svc');
  const openSvc = (s, focus) => { svcs.forEach(x => { const on = x === s; x.classList.toggle('is-open', on); $('.svc__cap', x).setAttribute('aria-expanded', on); }); if (focus) setTimeout(() => $('.svc__panel', s).focus({ preventScroll: true }), 60); };
  svcs.forEach(s => $('.svc__cap', s).addEventListener('click', () => openSvc(s, true)));
  $$('[data-open-service]').forEach(a => a.addEventListener('click', () => openSvc($('.svc--' + a.dataset.openService))));

  /* ---- countries ---- */
  const root = $('[data-countries]'), tabs = $$('.tab', root), flags = $$('.stage__flags img', root), people = $$('.stage__people img', root), list = $('.dock__tabs', root), scroller = $('.dock__scroll', root), nameEl = $('[data-name]', root), fromEl = $('[data-from-title]', root), count = $('[data-count]', root);
  let cur = +root.dataset.start, busy;
  /* the large flag really waves: the picture is redrawn in thin strips that ride a moving wave.
     Changing country sweeps the next flag in behind a roof-shaped edge. */
  const wave = (() => {
    const cv = $('.stage__wave', root), box = cv.parentElement, x = cv.getContext && cv.getContext('2d'); if (!x || calm.matches) return null;
    let W, H, k, on = false, raf, from = null, at = cur, t0 = 0, dir = 1; const size = () => { k = Math.min(devicePixelRatio || 1, 1.5); W = box.clientWidth; H = box.clientHeight; cv.width = W * k; cv.height = H * k; };
    const flag = (img, t) => { if (!img.naturalWidth) return; const amp = Math.min(20, W * .018) + 3, pad = amp + 4, h = H + pad * 2, w = Math.max(W, h * 2), ih = w / 2, sx0 = (w - W) * (W < 600 ? img.dataset.fxp : img.dataset.fx), sy0 = (ih - h) / 2, u = img.naturalWidth / w, px = cv.width, sw = Math.max(4, Math.round(8 * k)), n = Math.ceil(px / sw), s = sw / k;
      for (let i = 0; i < n; i++) { const p = i * sw / px, a = p * 7.4 - t * 1.9, g = .3 + p * .7, y = (Math.sin(a) * .72 + Math.sin(a * 1.9 + 1.3) * .28) * amp * g; x.drawImage(img, (sx0 + i * s) * u, sy0 * u, s * u, h * u, i * sw, (y - pad) * k, sw, h * k); const l = Math.cos(a) * .15 * g; x.fillStyle = l > 0 ? 'rgba(255,255,255,' + l.toFixed(3) + ')' : 'rgba(6,14,22,' + (-l * 1.25).toFixed(3) + ')'; x.fillRect(i * sw, 0, sw, H * k); } };
    const draw = now => { raf = on ? requestAnimationFrame(draw) : 0; const t = now / 1000; x.setTransform(1, 0, 0, 1, 0, 0); let p = from === null ? 1 : Math.min(1, (now - t0) / 950); p = 1 - Math.pow(1 - p, 3);
      if (p < 1) { flag(flags[from], t); const tip = W * .24, e = -tip + (W + tip) * p, X = v => (dir > 0 ? v : W - v) * k; x.save(); x.beginPath(); x.moveTo(X(-9), 0); x.lineTo(X(e), 0); x.lineTo(X(e + tip), H * k / 2); x.lineTo(X(e), H * k); x.lineTo(X(-9), H * k); x.closePath(); x.clip(); flag(flags[at], t); x.restore(); } else { from = null; flag(flags[at], t); } };
    size(); addEventListener('resize', size); const start = () => { if (on || !flags[at].naturalWidth) return; on = true; root.classList.add('is-waving'); raf = requestAnimationFrame(draw); };
    new IntersectionObserver(es => { if (es[0].isIntersecting) flags[at].complete && flags[at].naturalWidth ? start() : flags[at].addEventListener('load', start, { once: true }); else { on = false; cancelAnimationFrame(raf); } }, { rootMargin: '80px' }).observe(box);
    return { to(i, d) { from = at; at = i; dir = d; t0 = performance.now(); if (!flags[i].naturalWidth) { root.classList.remove('is-waving'); on = false; flags[i].addEventListener('load', start, { once: true }); } } };
  })();
  const num = n => String(n).replace(/\d/g, d => root.dataset.digits[d]);
  const centre = smooth => { if (scroller.scrollWidth <= scroller.clientWidth + 1) return; const t = tabs[cur].getBoundingClientRect(), s = scroller.getBoundingClientRect(); scroller.scrollBy({ left: t.left + t.width / 2 - s.left - s.width / 2, behavior: smooth && !calm.matches ? 'smooth' : 'auto' }); };
  const show = (i, dir) => {
    i = (i + tabs.length) % tabs.length; if (i === cur) return; const old = cur; cur = i; $('.scene', root).classList.add('is-in', 'is-set');
    tabs.forEach((t, n) => { const on = n === i; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    clearTimeout(busy);
    [flags, people].forEach(set => set.forEach((m, n) => { m.classList.remove('is-new', 'is-old', 'is-back', 'is-on'); m.offsetWidth; if (n === i) m.classList.add('is-on', 'is-new'); if (n === old) m.classList.add('is-old'); if (n === i && dir < 0) m.classList.add('is-back'); }));
    busy = setTimeout(() => [...flags, ...people].forEach(m => m.classList.remove('is-new', 'is-old', 'is-back')), 1100);
    wave?.to(i, dir);
    nameEl.textContent = $('.tab__n', tabs[i]).textContent; fromEl.textContent = tabs[i].dataset.from; [nameEl, fromEl].forEach(e => { e.classList.remove('is-new'); e.offsetWidth; e.classList.add('is-new'); });
    count.textContent = `${num(i + 1)} ${root.dataset.of} ${num(tabs.length)}`; $('#country').setAttribute('aria-labelledby', tabs[i].id);
    centre(true);
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => show(i, i > cur ? 1 : -1)));
  $('[data-next]', root).addEventListener('click', () => show(cur + 1, 1)); $('[data-prev]', root).addEventListener('click', () => show(cur - 1, -1));
  list.addEventListener('keydown', e => { const f = rtl ? 'ArrowLeft' : 'ArrowRight', b = rtl ? 'ArrowRight' : 'ArrowLeft'; const to = e.key === f ? cur + 1 : e.key === b ? cur - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null; if (to === null) return; e.preventDefault(); show(to, e.key === b || e.key === 'Home' ? -1 : 1); tabs[cur].focus({ preventScroll: true }); });
  let sx, sy; const stage = $('.stage', root);
  stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { const d = (dx > 0) === rtl ? 1 : -1; show(cur + d, d); } }, { passive: true });
  const place = () => centre(false);
  place(); addEventListener('resize', place); document.fonts?.ready.then(place);

  /* ---- steps: scrolling draws the line; each roof settles once the line has drawn its house ---- */
  const steps = $('[data-steps]'); if (steps) { const scene = $('.steps__scene', steps), els = $$('.step', steps), path = $('.steps__line path', steps), tip = $('.steps__tip', steps), wide = matchMedia('(min-width:701px)'); let best = 0;
  if (calm.matches) { els.forEach(s => s.classList.add('is-in')); path.style.setProperty('--draw', 1); }
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !wide.matches) e.target.classList.add('is-in'); }), { threshold: .2 }); els.forEach(s => io.observe(s));
    const total = path.getTotalLength(), start = 715 / total, end = 1 - 711 / total, marks = [.2, .53, .9];
    const draw = () => {
      if (!wide.matches) return; const r = scene.getBoundingClientRect(), h = innerHeight, p = Math.max(0, Math.min(1, (h * .62 - r.top) / (h * .52)));
      if (p <= best && best) return; best = p; const at = start + (end - start) * p; path.style.setProperty('--draw', p >= 1 ? 1 : p ? at : 0); const c = path.getPointAtLength(at * total); tip.setAttribute('cx', c.x); tip.setAttribute('cy', c.y); tip.classList.toggle('is-on', p > .01 && p < 1); els.forEach((s, i) => p >= marks[i] && s.classList.add('is-in'));
    };
    let t; addEventListener('scroll', () => { if (!t) { t = 1; requestAnimationFrame(() => { t = 0; draw(); }); } }, { passive: true }); addEventListener('resize', draw); draw();
  } }

  /* ---- questions: one open per column ---- */
  const openQ = (qa, on) => { if (on) $$('.qa.is-open', qa.parentElement).forEach(o => o !== qa && openQ(o, false)); qa.classList.toggle('is-open', on); $('.qa__q', qa).setAttribute('aria-expanded', on); };
  $$('.qa').forEach(qa => $('.qa__q', qa).addEventListener('click', () => openQ(qa, !qa.classList.contains('is-open'))));
  if (matchMedia('(max-width:700px)').matches) $$('.faq__col:last-child .qa.is-open').forEach(q => openQ(q, false));
  $$('[data-faq]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const q = $('#q-' + a.dataset.faq); openQ(q.closest('.qa'), true); q.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'center' }); q.focus({ preventScroll: true }); }));

  /* ---- request form ---- */
  const form = $('[data-form]'), F = form.elements, d = form.dataset, body = $('.form__body', form), ok = $('.form__ok', form), sum = $('.form__sum', form);
  const west = s => s.replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g, c => '۰۱۲۳۴۵۶۷۸۹'.indexOf(c));
  const mobile = s => { let n = west(s).replace(/[^\d+]/g, '').replace(/^(\+|00)/, ''); if (n.startsWith('966')) n = n.slice(3); return n.replace(/^5/, '05'); };
  const check = { name: v => v.trim().length > 1 ? '' : d.eName, mobile: v => !v.trim() ? d.eMobile : /^05\d{8}$/.test(mobile(v)) ? '' : d.eMobile2, service: v => v ? '' : d.eService };
  const test = k => { const m = check[k](F[k].value), box = F[k].closest('.fld'); $('.err', box).textContent = m; box.classList.toggle('is-bad', !!m); m ? F[k].setAttribute('aria-invalid', 'true') : F[k].removeAttribute('aria-invalid'); return !m; };
  Object.keys(check).forEach(k => { F[k].addEventListener('blur', () => F[k].value && test(k)); F[k].addEventListener('input', () => { if (F[k].closest('.is-bad')) test(k); if (!$('.is-bad', form)) sum.hidden = true; }); });
  form.addEventListener('submit', e => {
    e.preventDefault(); const bad = Object.keys(check).filter(k => !test(k)); sum.hidden = !bad.length; sum.textContent = bad.length ? d.eSum : '';
    if (bad.length) return F[bad[0]].focus(); body.hidden = true; ok.hidden = false; ok.focus({ preventScroll: true }); go(form);
  });
  $('[data-again]', form).addEventListener('click', () => { ok.hidden = true; body.hidden = false; F.name.focus({ preventScroll: true }); });
  const fill = o => { ok.hidden = true; body.hidden = false; if (o.service) { F.service.value = o.service; test('service'); } if (o.nat !== undefined) F.nat.value = o.nat; if (o.msg && (!F.msg.value || F.msg.dataset.auto === F.msg.value)) { F.msg.value = o.msg; F.msg.dataset.auto = o.msg; } };
  $$('[data-service]').forEach(a => a.addEventListener('click', () => fill({ service: a.dataset.service, nat: a.hasAttribute('data-country-btn') ? tabs[cur].dataset.k : undefined })));
  /* Home A: the search card and the country button open the CV list. Numbers are the ids the office system uses */
  const NAT = { ph: 174, id: 302, et: 300, bd: 18 }, listUrl = (page, o) => page + '?' + new URLSearchParams(Object.entries({ type: 'estqdam', ...o }).filter(x => x[1]));
  const openList = (page, o) => { const a = document.createElement('a'); a.href = listUrl(page, o); a.dataset.page = ''; a.hidden = true; document.body.append(a); a.click(); };
  $('[data-country-go]')?.addEventListener('click', e => { e.currentTarget.href = listUrl('workers.html', { nationality_id: NAT[tabs[cur].dataset.k] }); });
  $('[data-finder]').addEventListener('submit', e => { e.preventDefault(); const f = e.target.elements; if (e.target.dataset.go) return openList(e.target.dataset.go, { job: [1, 2, 5][f.job.selectedIndex], nationality_id: NAT[f.nat.value], experience_status: ['', 'has_experience', 'no_experience'][f.exp.selectedIndex] }); fill({ service: 'recruit', nat: f.nat.value, msg: d.pre.replace('{j}', f.job.value).replace('{e}', f.exp.value) }); go($('#contact')); });
})();
