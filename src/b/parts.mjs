// Parts shared by the inner pages: a photo placed in a house, the page head, form fields, the closing band.
import { PH } from './data.mjs';
export default function parts(s) {
  const { _, img, house, btn, tel, T1, T2, later, down } = s;
  // a house w design px wide. iw = width of the photo, top = where the top of the head sits, dx = move sideways. Everything in design px.
  const place = (key, w, iw, top, dx = 0) => { const [src, nw, nh, fx, fy, cut] = PH[key]; return { src, nw, nh, iw, x: +(w / 2 - fx * iw + dx).toFixed(1), y: +(top - fy * iw * nh / nw).toFixed(1), cut }; };
  const H = (key, w, wall, iw, top, o = {}, inner = '') => {
    const q = place(key, w, iw, top, o.dx), full = w * .3515 + wall;
    if (!q.cut && !o.part && (q.x > 0 || q.y > (o.band || 14) * 1.222 || q.x + iw < w || q.y + iw * q.nh / q.nw < full - .5)) console.warn('photo does not fill its house:', key, w, wall, q);
    return house({ w, wall, band: 14, rt: 28, gap: 16, eager: 'auto', cls: 'c-ink c-white', ...q, ...o }, inner);
  };
  const crumb = (list, now) => `<nav class="crumb" aria-label="${_('مسار الصفحة', 'Breadcrumb')}"><a href="../index.html" data-page>${_('الرئيسية', 'Home')}</a>${list.map(l => `<i>/</i>${Array.isArray(l) ? `<a href="${l[0]}" data-page>${l[1]}</a>` : `<span>${l}</span>`}`).join('')}<i>/</i><b aria-current="page">${now}</b></nav>`;
  const h1 = (a, b) => `<h1><span>${a}</span>${b ? ` <span>${b}</span>` : ''}</h1>`;
  const head = ({ tone, cls = '', path = [], now, h, p = '', art = '', extra = '', id = '' }) => `<section class="ph ph--${tone} ${cls}"${id ? ` id="${id}"` : ''}><div class="wrap ph__row">
  <div class="ph__t">${crumb(path, now)}${h1(...h)}${p ? `<p class="ph__p">${p}</p>` : ''}${extra}</div>
  ${art ? `<div class="ph__art">${art}</div>` : ''}
</div><div class="ph__ground"></div></section>`;
  const at = (share, html, o = 0) => `<div class="ph__h" style="--sh:${share};--o:${o}">${html}</div>`;
  const opts = l => l.map(([v, n]) => `<option value="${v}">${n}</option>`).join('');
  const opt = `<small>${_('(اختياري)', '(optional)')}</small>`;
  // one form field. req: true shows errors when empty
  let n = 0;
  const fld = ({ k, l, type = 'text', req = 1, ph = '', list, wide, auto, num }) => { const id = 'f' + ++n + '-' + k.replace(/\W/g, ''), A = `id="${id}" name="${k}"${req ? ' data-req' : ''} aria-describedby="${id}-e"`;
    const c = list ? `<span class="sel"><select ${A}><option value="">${_('اختر', 'Choose')}</option>${opts(list)}</select>${down}</span>` : type === 'area' ? `<textarea ${A} rows="4" placeholder="${ph}"></textarea>` : type === 'password' ? `<span class="pw"><input ${A} type="password" autocomplete="${auto || 'current-password'}"><button type="button" aria-pressed="false" data-show="${_('إظهار', 'Show')}" data-hide="${_('إخفاء', 'Hide')}">${_('إظهار', 'Show')}</button></span>` : `<input ${A} type="${type}"${type === 'tel' || type === 'email' || num ? ' class="lat"' : ''}${num ? ' inputmode="numeric"' : ''}${auto ? ` autocomplete="${auto}"` : ''}${ph ? ` placeholder="${ph}"` : ''}>`;
    return `<div class="fld${wide ? ' fld--full' : ''}"><label for="${id}">${l}${req ? '' : ' ' + opt}</label>${c}<p class="err" id="${id}-e" role="alert"></p></div>`; };
  const file = (k, l, req = 1) => `<div class="up"><label><input type="file" name="${k}" accept="application/pdf,image/*"${req ? ' data-req' : ''} aria-describedby="u-${k}"><b>${l}${req ? '' : ' ' + opt}</b><small data-idle="${_('PDF أو صورة، حتى ٥ ميجابايت', 'PDF or image, up to 5MB')}">${_('PDF أو صورة، حتى ٥ ميجابايت', 'PDF or image, up to 5MB')}</small><svg class="up__i" viewBox="0 0 30 26" aria-hidden="true"><path d="M3 13 15 3l12 10M15 5v18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"/></svg></label><button type="button" class="up__x" hidden>${_('إزالة الملف', 'Remove file')}</button><p class="err" id="u-${k}" role="alert"></p></div>`;
  const end = (h, a, b = '') => `<section class="end"><div class="wrap"><h2 data-r>${h}</h2><div class="end__a" data-r>${a}${b}</div></div></section>`;
  const go = (href, label, cls = 'btn--ink') => btn(label, cls, `href="${href}" data-page`);
  const call = (cls = 'btn--line-ink') => `<a class="btn ${cls} num" href="tel:+966${T1.replace(/\s/g, '').slice(1)}" dir="ltr"><span>${T1}</span></a>`;
  const list = l => `<ul>${l.map(x => `<li>${s.roofIcon}<span>${x}</span></li>`).join('')}</ul>`;
  return { place, H, head, at, fld, file, end, go, call, crumb, h1, opts, opt, list, later };
}
