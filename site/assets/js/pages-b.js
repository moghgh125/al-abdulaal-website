/* Home B: header menus (all pages) and the behaviour of the inner pages. Runs after main.js. Each block works only on the page that has its elements. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), ar = document.documentElement.lang === 'ar', _ = (a, b) => ar ? a : b;
  const D = JSON.parse($('#data')?.textContent || '{}'), dg = n => ar ? String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n), put = (s, o) => s.replace(/\{(\w)\}/g, (m, k) => dg(o[k])); // dg: every number is written the way the home page writes it. Phones, the register number and passport numbers stay as they are
  const go = (el, block = 'start') => el.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block });
  const west = s => s.replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g, c => '۰۱۲۳۴۵۶۷۸۹'.indexOf(c));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const note = t => window.say(t);
  const copy = async (text, ok, no) => { try { await navigator.clipboard.writeText(text); note(ok); } catch (e) { const i = document.createElement('textarea'); i.value = text; i.style.cssText = 'position:fixed;opacity:0'; document.body.append(i); i.select(); let done = false; try { done = document.execCommand('copy'); } catch (x) {} i.remove(); note(done ? ok : no); } };

  /* ---- arriving at a section from another page: land there at once. Safari sometimes drops its own smooth scroll and stays at the top ---- */
  const spot = location.hash.length > 1 && document.getElementById(location.hash.slice(1)), how = (performance.getEntriesByType('navigation')[0] || {}).type;
  if (spot && how === 'navigate') { let own = false; ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(e => addEventListener(e, () => own = true, { once: true, passive: true }));
    const land = () => { if (!own && Math.abs(spot.getBoundingClientRect().top - parseFloat(getComputedStyle(spot).scrollMarginTop) - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop || 0)) > 8) spot.scrollIntoView({ behavior: 'instant' }); };
    addEventListener('load', () => [0, 350, 1000].forEach(ms => setTimeout(land, ms))); }

  /* ---- header drop-downs ---- */
  const drops = $$('[data-mn]'), drop = (m, on) => { m.classList.toggle('is-open', on); $('button', m).setAttribute('aria-expanded', on); };
  drops.forEach(m => { const b = $('button', m); let t, by = 0;
    b.addEventListener('click', () => { const on = !m.classList.contains('is-open') || by; by = false; drops.forEach(x => drop(x, x === m && on)); }); // the first click on a menu that hover opened keeps it open
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) { m.addEventListener('pointerenter', () => { clearTimeout(t); if (!m.classList.contains('is-open')) by = true; drops.forEach(x => drop(x, x === m)); }); m.addEventListener('pointerleave', () => { t = setTimeout(() => drop(m, false), 180); }); }
    m.addEventListener('focusout', e => { if (e.relatedTarget && !m.contains(e.relatedTarget)) drop(m, false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('is-open')) { drop(m, false); if (m.contains(document.activeElement) || document.activeElement === document.body) b.focus(); } }); // on the page, because Safari does not focus a button that is clicked
    m.addEventListener('click', e => { if (e.target.closest('.mn__p a')) drop(m, false); }); });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('[data-mn]')) drops.forEach(m => drop(m, false)); });
  $$('[data-mg]').forEach(g => $('button', g).addEventListener('click', () => { const on = !g.classList.contains('is-open'); $$('[data-mg]').forEach(x => { x.classList.toggle('is-open', x === g && on); $('button', x).setAttribute('aria-expanded', x === g && on); }); }));

  /* ---- home: the country button opens the CV list with the country already chosen ---- */
  $('[data-go-country]')?.addEventListener('click', e => { const id = { ph: 174, id: 302, et: 300, bd: 18 }[$('.tab.is-on')?.dataset.k]; if (id) e.currentTarget.href = e.currentTarget.getAttribute('href').split('?')[0] + '?type=estqdam&nationality_id=' + id; });

  /* ---- small things ---- */
  const split = h => { let n = 0; h.querySelectorAll('span').forEach(s => { s.innerHTML = s.textContent.split(/\s+/).filter(Boolean).map(w => `<span class="w"><span style="--n:${n++}">${esc(w)}</span></span>`).join(' '); }); };
  document.addEventListener('click', e => { const b = e.target.closest('.pw button'); if (!b) return; const i = $('input', b.parentElement), on = i.type === 'password'; i.type = on ? 'text' : 'password'; b.textContent = on ? b.dataset.hide : b.dataset.show; b.setAttribute('aria-pressed', on); });
  $('[data-copy]')?.addEventListener('click', () => copy(D.copy.text, D.copy.ok, D.copy.no));
  const openQ = (q, on) => { if (on) $$('.qa.is-open', q.parentElement).forEach(o => o !== q && openQ(o, false)); q.classList.toggle('is-open', on); $('.qa__q', q).setAttribute('aria-expanded', on); };
  if (document.body.classList.contains('pg')) $$('.qa').forEach(q => $('.qa__q', q).addEventListener('click', () => openQ(q, !q.classList.contains('is-open'))));

  /* ================= fields: one set of rules for every form ================= */
  const M = { empty: _('هذا الحقل مطلوب', 'Fill in this field'), pick: _('اختر من القائمة', 'Choose from the list'), file: _('أرفق هذا الملف', 'Attach this file'), sa: _('اكتب رقم جوال سعودي يبدأ بـ 05', 'Enter a Saudi mobile number starting with 05'), int: _('اكتب الرقم مع رمز الدولة، بالأرقام فقط', 'Enter the number with its country code, digits only'), mail: _('اكتب بريدًا صحيحًا، مثل name@mail.com', 'Enter a valid email, such as name@mail.com'), num: _('اكتب أرقامًا فقط', 'Use digits only'), one: _('اكتب عددًا من ١ فأكثر', 'Enter 1 or more'), age: _('الحد الأدنى للعمر ٢١ سنة', 'The minimum age is 21'), date: _('هذا التاريخ انتهى', 'This date has passed'), same: _('كلمتا المرور غير متطابقتين', 'The passwords do not match'), big: _('حجم الملف أكبر من ٥ ميجابايت', 'The file is larger than 5MB'), kind: _('اختر ملف PDF أو صورة', 'Choose a PDF or an image') };
  const shown = i => !i.closest('[hidden]'), clean = v => west(v).replace(/[\s()-]/g, '');
  const wrong = i => {
    if (i.type === 'file') { const f = i.files[0]; return !f ? (i.hasAttribute('data-req') ? M.file : '') : !/^image\/|pdf$/.test(f.type) ? M.kind : f.size > 5 * 1024 * 1024 ? M.big : ''; }
    const v = i.value.trim(); if (!v) return i.hasAttribute('data-req') ? (i.tagName === 'SELECT' ? M.pick : M.empty) : '';
    if (i.type === 'tel') return i.placeholder[0] === '+' ? (/^\+?\d{7,15}$/.test(clean(v)) ? '' : M.int) : /^(0?5\d{8}|(\+|00)?9665\d{8})$/.test(clean(v)) ? '' : M.sa;
    if (i.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : M.mail;
    if (i.inputMode === 'numeric') { if (!/^\d+$/.test(clean(v))) return M.num; const n = +clean(v); return i.name === 'age' && n < 21 ? M.age : i.name === 'number_of_workers_required' && n < 1 ? M.one : ''; }
    if (i.type === 'date') return new Date(v) < new Date() ? M.date : '';
    if (i.name === 'password_confirmation') return v === i.form.elements.password.value ? '' : M.same;
    return '';
  };
  const test = i => { const m = wrong(i), b = i.closest('.fld,.up'); $('.err', b).textContent = m; b.classList.toggle('is-bad', !!m); m ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid'); return !m; };
  const fields = r => $$('.fld :is(input,select,textarea),.up input', r).filter(shown);
  const checkAll = r => { const bad = fields(r).filter(i => !test(i)); if (bad[0]) { const box = bad[0].closest('.fld,.up'); bad[0].focus({ preventScroll: true }); go(box, 'center'); } return bad; };
  $$('form').forEach(f => { f.addEventListener('focusout', e => { const i = e.target; if (i.closest('.fld') && i.value && i.matches('input,select,textarea')) test(i); }); f.addEventListener('input', e => { if (e.target.closest('.is-bad')) test(e.target); }); });

  /* files: choose or drop, see the name, remove */
  const size = n => n > 1048576 ? dg((n / 1048576).toFixed(1)).replace('.', ar ? '٫' : '.') + _(' ميجابايت', 'MB') : dg(Math.max(1, Math.round(n / 1024))) + _(' كيلوبايت', 'KB');
  const upShow = u => { const i = $('input', u), f = i.files[0], s = $('label small[data-idle]', u); u.classList.toggle('has', !!f); $('.up__x', u).hidden = !f; s.textContent = f ? f.name + ' (' + size(f.size) + ')' : s.dataset.idle; s.dir = f ? 'auto' : ''; };
  $$('.up').forEach(u => { const i = $('input', u); i.addEventListener('change', () => { upShow(u); if (i.files[0]) test(i); }); $('.up__x', u).addEventListener('click', () => { i.value = ''; upShow(u); test(i); if (!i.hasAttribute('data-req')) $('.err', u).textContent = ''; i.dispatchEvent(new Event('change', { bubbles: true })); i.focus(); }); ['dragenter', 'dragover'].forEach(e => i.addEventListener(e, () => u.classList.add('is-over'))); ['dragleave', 'drop', 'dragend'].forEach(e => i.addEventListener(e, () => u.classList.remove('is-over'))); });

  /* ================= request forms with the live summary ================= */
  const svc = $('[data-form-b=service]');
  if (svc) {
    const tk = $('.tk'), W = D.fw, warn = $('.fm__warn'), ok = $('.fm__ok'), secs = $$('.fs', svc), face = $('[data-face]'), blank = face?.innerHTML, crew = $('[data-crew]'); let url, was = 0;
    const full = i => i.type === 'file' ? !!i.files[0] && !wrong(i) : !!i.value.trim() && !wrong(i);
    const man = c => `<svg class="${c}" viewBox="0 0 20 44" aria-hidden="true"><circle cx="10" cy="7" r="6"/><path d="M1 44V24a9 9 0 0 1 18 0v20z"/></svg>`;
    const update = () => {
      let a = 0, b = 0;
      secs.forEach(s => { const all = fields(s), req = all.filter(i => i.hasAttribute('data-req')), n = req.filter(full).length, any = all.filter(full).length, l = $(`.tk__s a[href="#${s.id}"]`), done = req.length ? n === req.length : any === all.length; a += n; b += req.length; l.classList.toggle('is-full', done); $('b', l).textContent = done ? W.done : req.length ? put(W.of, { a: n, b: req.length }) : any ? put(W.of, { a: any, b: all.length }) : W.opt; });
      $$('[data-live]', tk).forEach(o => { const k = o.dataset.live, i = svc.elements[k]; let v = '';
        if (k === 'files') { const f = $$('.up input', svc); v = put(W.of, { a: f.filter(full).length, b: f.length }); } else if (i.tagName === 'SELECT') v = i.value ? i.selectedOptions[0].text : ''; else v = i.value.trim() && (i.inputMode !== 'numeric' || !wrong(i)) ? i.inputMode === 'numeric' && k !== 'visa_number' ? dg(i.value.trim()) : i.value.trim() : '';
        const none = !v; o.classList.toggle('is-none', none); o.textContent = none ? o.dataset.none : v + (o.dataset.unit || ''); if (k === 'nationality_id' && !none) o.insertAdjacentHTML('afterbegin', `<img src="${D.img}flags/${D.flags[i.value]}.webp" width="24" height="16" alt="">`); });
      if (crew) { const i = svc.elements.number_of_workers_required, n = wrong(i) ? 0 : +clean(i.value); if (crew.dataset.n !== '' + n) { crew.dataset.n = n; crew.innerHTML = n ? Array.from({ length: Math.min(n, n > 14 ? 13 : 14) }, () => man('')).join('') + (n > 14 ? `<b class="num">+${dg(n - 13)}</b>` : '') : man('off').repeat(4); } }
      tk.style.setProperty('--p', b ? a / b : 0); tk.classList.toggle('is-full', a === b); $('[data-total]', tk).textContent = a === b ? W.all : put(W.some, { a, b });
      if (!$('.is-bad', svc)) warn.textContent = ''; was = a;
    };
    svc.addEventListener('input', update); svc.addEventListener('change', e => { if (face && e.target.name === 'worker_personal_photo') { if (url) URL.revokeObjectURL(url); const f = e.target.files[0]; url = f && /^image/.test(f.type) && !wrong(e.target) ? URL.createObjectURL(f) : 0; face.innerHTML = url ? `<img src="${url}" alt="">` : blank; } update(); });
    svc.addEventListener('submit', e => { e.preventDefault(); const bad = checkAll(svc); warn.textContent = bad.length ? put(W.left, { n: bad.length }) : ''; if (bad.length) return; svc.hidden = true; ok.hidden = false; ok.focus({ preventScroll: true }); go(ok, 'center'); });
    $('[data-restart]').addEventListener('click', () => { svc.reset(); $$('.up', svc).forEach(upShow); $$('.is-bad', svc).forEach(b => { b.classList.remove('is-bad'); $('.err', b).textContent = ''; }); if (face) face.innerHTML = blank; ok.hidden = true; svc.hidden = false; update(); fields(svc)[0].focus({ preventScroll: true }); go($('.fm')); });
    update();
  }
  /* message: answers on the page, like the other forms */
  $('[data-form-b=mail]')?.addEventListener('submit', e => { e.preventDefault(); const f = e.target, n = $('.note', f); n.classList.remove('is-on'); if (checkAll(f).length) return; n.textContent = D.mail.ok; n.classList.add('is-on'); go(n, 'center'); });
  $('[data-form-b=account]')?.addEventListener('submit', e => { e.preventDefault(); const f = e.target, n = $('.note', f); n.classList.remove('is-on'); if (checkAll(f).length) return; n.textContent = f.dataset.done; n.classList.add('is-on'); });

  /* ================= questions: search and topics ================= */
  const find = $('.ask input'); // not by id: the home page has a section called "find"
  if (find) { const flat = s => west(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^\p{L}\p{N}\s]/gu, ' '), qs = $$('.fqs .qa').map(q => [q, flat(q.textContent)]);
    const run = () => { const words = flat(find.value).split(/\s+/).filter(Boolean).map(w => ar ? w.replace(/^(ال|وال|بال)(?=.{3})/, '') : w); let n = 0; qs.forEach(([q, t]) => { const on = words.every(w => t.includes(w)); q.hidden = !on; n += on; }); $$('.fg').forEach(g => g.hidden = !$('.qa:not([hidden])', g)); $('.fg__no').hidden = !!n; $$('.toc a').forEach(a => a.hidden = !!$(a.hash)?.hidden); $('#found').textContent = words.length ? (n ? put(D.fq.n, { n }) : D.fq.none) : ''; };
    find.addEventListener('input', run); find.form.addEventListener('submit', e => { e.preventDefault(); run(); go($('.fqs')); }); }
  const toc = $('.toc');
  if (toc) { const as = $$('a', toc), at = as.map(a => $(a.hash)); let now, t;
    const mark = () => { t = 0; let i = 0; at.forEach((s, n) => { if (!s.hidden && s.getBoundingClientRect().top < innerHeight * .38) i = n; }); if (innerHeight + scrollY > document.documentElement.scrollHeight - 4) i = as.length - 1; if (i === now) return; now = i; as.forEach((a, n) => { a.classList.toggle('is-at', n === i); n === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); if (toc.scrollWidth > toc.clientWidth + 2) { const r = as[i].getBoundingClientRect(), b = toc.getBoundingClientRect(); toc.scrollBy({ left: r.left + r.width / 2 - b.left - b.width / 2, behavior: calm.matches ? 'auto' : 'smooth' }); } };
    addEventListener('scroll', () => { t ||= requestAnimationFrame(mark); }, { passive: true }); addEventListener('resize', mark); mark();
    as.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); go(at[i]); try { history.replaceState(null, '', a.hash); } catch (x) {} })); }

  /* ================= Musaned: scrolling draws the line of roofs ================= */
  const line = $('[data-line]');
  if (line) { const li = $$('li', line), wide = matchMedia('(min-width:701px)'); let best = 0, t;
    if (calm.matches) { line.style.setProperty('--draw', 1); li.forEach(x => x.classList.add('is-in')); }
    else { const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && !wide.matches && e.target.classList.add('is-in')), { threshold: .25 }); li.forEach(x => io.observe(x));
      const draw = () => { t = 0; if (!wide.matches) return; const p = Math.max(0, Math.min(1, (innerHeight * .8 - line.getBoundingClientRect().top) / (innerHeight * .42))); if (p <= best) return; best = p; line.style.setProperty('--draw', p); li.forEach((x, i) => p >= .24 + i * .13 && x.classList.add('is-in')); };
      addEventListener('scroll', () => { t ||= requestAnimationFrame(draw); }, { passive: true }); addEventListener('resize', draw); draw(); } }

  /* ================= CV list and CV page ================= */
  if (!D.workers) return;
  const W = D.w, sep = ar ? '، ' : ', ', q = () => new URLSearchParams(location.search), male = w => [5, 7].includes(w.job), exp = w => w.exp ? (male(w) ? W.e1m : W.e1) : W.e0, no = w => W.cv + ' ' + dg(String(w.id).padStart(2, '0'));
  const SC = { maid: 1.62, nanny: 1.5, driver: 3.1, cook: 1.7, tray: 1.62, calm: 1.66, care: 1.66 }; // width of the photo compared with the house, so all faces are about the same size
  const man = '<svg viewBox="0 0 86 110" aria-hidden="true"><circle cx="43" cy="30" r="24"/><path d="M4 110V98a39 39 0 0 1 78 0v12z"/></svg>';
  const house = (w, W0, wall, top, o = {}) => { let pic = `<span class="nopic">${man}<span class="pending">${W.nopic}</span></span>`;
    if (w.pic) { const [src, nw, nh, fx, fy] = D.ph[w.pic], iw = W0 * SC[w.pic]; pic = `<img src="${D.img}${src}" alt="${esc(put(W.photo, { n: w.name }))}" width="${nw}" height="${nh}" style="--x:${(W0 / 2 - fx * iw).toFixed(1)};--y:${(top - fy * iw * nh / nw).toFixed(1)};--iw:${iw.toFixed(1)}"${o.first ? ' fetchpriority="high"' : ' loading="lazy"'}>`; }
    return `<div class="house ${o.cls || 'c-ink c-white'}" style="--w:${W0};--wall:${wall};--band:${o.band || 10};--rt:${o.rt || 22};--gap:${o.gap || 12};--bb:0"><div class="house__in"><span class="house__roof"></span><div class="house__body"><div class="house__win">${pic}</div></div></div></div>`; };
  const flag = w => `<img src="${D.img}flags/${D.nations[w.nation].f}.webp" width="26" height="17" alt="">`;
  const card = (w, type, i, first) => `<li class="cv" style="--i:${i}">${house(w, 300, 190, 62, { first })}<div class="cv__h"><h3><a href="worker.html?id=${w.id}&amp;type=${type}" data-page>${esc(w.name)}</a></h3><span>${no(w)}</span></div><p class="cv__j">${flag(w)}<span>${D.jobs[w.job]}${sep}${D.nations[w.nation].n}</span></p><dl><div><dt>${W.age}</dt><dd>${dg(w.age)} ${W.y}</dd></div><div><dt>${W.exp}</dt><dd>${exp(w)}</dd></div><div><dt>${D.types[type].cost}</dt><dd><span class="pending">${D.later}</span></dd></div></dl><span class="cv__o" aria-hidden="true">${W.open}${D.chev}</span></li>`;
  const lang = () => $$('a[data-page][lang]').forEach(a => { a.href = a.getAttribute('href').split('?')[0] + location.search; });
  const keep = u => { try { sessionStorage.setItem('list', u); } catch (e) {} };

  const list = $('#list');
  if (list) {
    const form = $('#filters'), E = form.elements, PER = 6, keys = ['job', 'nationality_id', 'experience_status', 'age'], head = $('#head'), top = $('[data-head]'), tone = { teal: 'on-teal', slate: 'on-slate', ink: 'on-dark' }; let S, sheet = false;
    const read = () => { const p = q(), o = { type: D.types[p.get('type')] ? p.get('type') : 'estqdam', page: Math.max(1, +p.get('page') || 1) }; keys.forEach(k => { const v = p.get(k) || ''; o[k] = $$(`[name=${k}]`, form).some(i => i.tagName === 'SELECT' ? [...i.options].some(x => x.value === v) : i.value === v) ? v : ''; }); return o; };
    const url = o => '?' + new URLSearchParams([['type', o.type], ...keys.map(k => [k, o[k]]), ['page', o.page > 1 ? o.page : '']].filter(x => x[1]));
    const match = o => D.workers.filter(w => w.types.includes(o.type) && (!o.job || w.job == o.job) && (!o.nationality_id || w.nation == o.nationality_id) && (!o.experience_status || !!w.exp === (o.experience_status === 'has_experience')) && (!o.age || (([a, b]) => w.age >= a && w.age <= b)(o.age.split('_').map(Number))));
    const headFor = type => { const T = D.types[type]; head.className = head.className.replace(/ph--(teal|slate|ink)/, 'ph--' + T.tone); top.classList.remove('on-teal', 'on-slate', 'on-dark'); top.classList.add(tone[T.tone]); const h = $('h1', head); h.innerHTML = `<span>${T.h[0]}</span> <span>${T.h[1]}</span>`; split(h); $('.ph__p', head).textContent = T.p; $('.crumb [aria-current]', head).textContent = T.n; $$('.ty', head).forEach(a => { const on = a.dataset.type === type; a.classList.toggle('is-on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); document.title = T.n + ' | ' + D.site; };
    const draw = first => {
      if (draw.type !== S.type) headFor(S.type); draw.type = S.type; E.type.value = S.type; E.job.value = S.job; keys.slice(1).forEach(k => $$(`[name=${k}]`, form).forEach(i => i.checked = i.value === S[k]));
      const all = match(S), pages = Math.max(1, Math.ceil(all.length / PER)); S.page = Math.min(S.page, pages); const from = (S.page - 1) * PER, some = all.slice(from, from + PER), used = keys.filter(k => S[k]).length, last = S.page === pages;
      const ask = (h, p, i) => `<li class="ask-c" style="--i:${i}"><h3>${h}</h3><p>${p}</p><a class="btn btn--teal" href="contact.html" data-page><span>${W.ask}</span>${D.chev}</a></li>`;
      list.innerHTML = some.map((w, i) => card(w, S.type, i, first && i < 3)).join('') + (!all.length ? ask(W.noH, W.noP, 0) : last ? ask(W.askH, W.askP, some.length) : ''); list.classList.toggle('is-none', !all.length);
      $('#count').textContent = all.length ? put(W.count, { a: from + 1, b: from + some.length, n: all.length }) : W.none;
      $('#pages').innerHTML = pages > 1 ? Array.from({ length: pages }, (x, i) => `<a href="${url({ ...S, page: i + 1 })}" data-p="${i + 1}" aria-label="${put(W.page, { n: i + 1 })}"${i + 1 === S.page ? ' aria-current="page"' : ''}>${dg(i + 1)}</a>`).join('') : '';
      $('[data-clear]').hidden = !used; const b = $('[data-sheet] b'); b.hidden = !used; b.textContent = dg(used); $('[data-sheet-go] span').textContent = put(W.show, { n: all.length }); lang(); keep('workers.html' + url(S));
    };
    const set = (o, push = true) => { S = { ...S, ...o }; draw(); try { history[push ? 'pushState' : 'replaceState'](null, '', url(S)); } catch (e) {} lang(); };
    form.addEventListener('change', () => set({ job: E.job.value, ...Object.fromEntries(keys.slice(1).map(k => [k, $(`[name=${k}]:checked`, form)?.value || ''])), page: 1 }));
    form.addEventListener('submit', e => e.preventDefault());
    $('[data-clear]').addEventListener('click', () => { set({ ...Object.fromEntries(keys.map(k => [k, ''])), page: 1 }); E.job.focus({ preventScroll: true }); });
    $('#pages').addEventListener('click', e => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey) return; e.preventDefault(); set({ page: +a.dataset.p }); go($('#results')); $('.cv a', list)?.focus({ preventScroll: true }); });
    $('.types').addEventListener('click', e => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey) return; e.preventDefault(); if (a.dataset.type !== S.type) set({ type: a.dataset.type, page: 1 }); });
    addEventListener('popstate', () => { S = read(); draw(); });
    /* phones: the options open as a sheet from below */
    const rest = [$('.head'), $('.ph'), $('.res__main'), $('.foot')], open = on => { sheet = on; form.classList.toggle('is-open', on); document.body.classList.toggle('is-locked', on); rest.forEach(x => x.inert = on); $('[data-sheet]').setAttribute('aria-expanded', on); (on ? $('[data-sheet-close]') : $('[data-sheet]')).focus({ preventScroll: true }); };
    $('[data-sheet]').addEventListener('click', e => { e.stopPropagation(); open(true); }); $('[data-sheet-close]').addEventListener('click', () => open(false)); $('[data-sheet-go]').addEventListener('click', () => { open(false); go($('#results')); });
    document.addEventListener('click', e => { if (sheet && !e.target.closest('#filters')) open(false); }); addEventListener('keydown', e => { if (sheet && e.key === 'Escape') open(false); }); matchMedia('(min-width:1001px)').addEventListener('change', e => { if (e.matches && sheet) open(false); });
    S = read(); draw.type = 'estqdam'; draw(true);
  }

  const prof = $('#profile');
  if (prof) {
    const p = q(), w = D.workers.find(x => x.id == p.get('id')) || D.workers[0], type = w.types.includes(p.get('type')) ? p.get('type') : w.types[0], T = D.types[type], rent = type === 'egar', F = { name: w.name, cv: no(w), job: D.jobs[w.job], nation: flag(w) + D.nations[w.nation].n, age: dg(w.age) + ' ' + W.y, exp: exp(w), type: T.n, cost: T.cost, act: T.act };
    $$('[data-f]').forEach(e => { const v = F[e.dataset.f]; if (e.dataset.f === 'nation') e.innerHTML = v; else e.textContent = v; }); const h = $('h1', prof); h.innerHTML = `<span>${esc(w.name)}</span>`; split(h); document.title = `${w.name}${sep}${F.job} | ${D.site}`;
    $('.pf__flag img').src = `${D.img}flags/stage-${D.nations[w.nation].f}.webp`; $('.pf__h').innerHTML = house(w, 420, 316, 92, { first: true, band: 16, rt: 28, gap: 16, cls: 'c-teal c-white' });
    let back = 'workers.html?type=' + type; try { const s = sessionStorage.getItem('list'); if (s?.includes('type=' + type)) back = s; } catch (e) {} $('[data-back]').href = back;
    if (rent) $$('[data-buy]').forEach(x => x.remove());
    $('#facts').innerHTML = [[W.job, F.job], [W.nation, D.nations[w.nation].n], [W.age, F.age], [W.faith, w.faith], [W.status, w.status], [W.kids, dg(w.kids)], [W.edu, w.edu], [W.tall, dg(w.tall) + ' ' + W.cm], [W.kg, dg(w.kg) + ' ' + W.kgs]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    $('#skills').innerHTML = w.skills.map(s => `<li>${s}</li>`).join(''); $('#past').innerHTML = w.past.length ? w.past.map(([a, j, y]) => `<li><b>${j}</b>${a}${sep}${y}</li>`).join('') : `<li>${W.nopast}</li>`;
    const near = x => (x.job === w.job) * 2 + (x.nation === w.nation), other = D.workers.filter(x => x !== w && x.types.includes(type)).sort((a, b) => near(b) - near(a)).slice(0, 4); $('#more').innerHTML = other.map((x, i) => card(x, type, i)).join(''); if (!other.length) $('.also').hidden = true;
    $('[data-print]').addEventListener('click', () => print()); $('[data-share]').addEventListener('click', async () => { const o = { title: document.title, url: location.href }; if (navigator.share && matchMedia('(pointer:coarse)').matches) try { return await navigator.share(o); } catch (e) { return; } copy(location.href, W.copied, W.nocopy); }); lang();

    /* the request: one step at a time, in a window over the page */
    const dlg = $('#book'), f = $('form', dlg), flow = rent ? 'rent' : 'buy', panes = $$(`.pane[data-flow=${flow}]`, dlg), done = $('.pane--ok', dlg), marks = $('[data-marks]', dlg), prev = $('[data-prev-step]', dlg), next = $('[data-next-step]', dlg); let at = 0;
    $$('.pane[data-flow]', dlg).forEach(x => { if (x.dataset.flow !== flow) x.remove(); }); f.elements.maid_id.value = w.id; f.elements.service_type.value = type; marks.innerHTML = panes.map(x => `<li>${x.dataset.title}</li>`).join('');
    const step = (i, focus) => { at = i; const end = i >= panes.length; panes.forEach((x, n) => x.hidden = n !== i); done.hidden = !end; prev.hidden = !i || end; $('span', next).textContent = end ? W.close : panes[i].dataset.next; $$('li', marks).forEach((l, n) => { l.className = n < i ? 'is-did' : n === i ? 'is-now' : ''; n === i ? l.setAttribute('aria-current', 'step') : l.removeAttribute('aria-current'); }); $('.book__b', dlg).scrollTop = 0; if (focus) end ? done.focus() : $('input:not([type=hidden])', panes[i])?.focus();
      const s = !end && $('[data-sum]', panes[i]); if (s) { const val = k => f.elements[k].value.trim(), man = f.elements.address_mode.value === 'manual'; s.innerHTML = [[W.who, w.name], [W.period, $('[name=package_id]:checked', f).nextElementSibling.querySelector('b').textContent], [W.address, man ? val('address[title]') + sep + val('address[address]') : W.later2]].map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join(''); if (man) { f.elements.name.value ||= val('address[name]'); f.elements.phone.value ||= val('address[phone]'); } } };
    const modes = () => { const a = $('[data-addr]', f); if (a) a.hidden = f.elements.address_mode.value === 'skip'; if (f.elements.account) $$('[data-new]', f).forEach(x => x.hidden = f.elements.account.value !== 'new'); };
    f.addEventListener('change', modes); $('[data-book]').addEventListener('click', () => { if (at >= panes.length) f.reset(); modes(); step(at >= panes.length ? 0 : at); dlg.showModal(); document.body.classList.add('is-locked'); $('[data-close]', dlg).focus(); });
    dlg.addEventListener('close', () => { document.body.classList.remove('is-locked'); $('[data-book]').focus({ preventScroll: true }); }); $('[data-close]', dlg).addEventListener('click', () => dlg.close()); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    prev.addEventListener('click', () => step(at - 1, true)); f.addEventListener('submit', e => { e.preventDefault(); if (at >= panes.length) return dlg.close(); if (!checkAll(panes[at]).length) step(at + 1, true); });
  }
})();
