// Small pieces every page uses: buttons, icons, the house, phone links. t = texts of one language, a = path to the site root.
export default function kit(t, a) {
  const img = a + 'site/assets/images/';
  const chev = '<svg class="chev" viewBox="-10 -13 21 26" aria-hidden="true"><path d="M5-12 10-7 .5 0 10 7 5 12-9 0z"/></svg>';
  const roofIcon = '<svg class="roof-i" viewBox="0 0 30 20" aria-hidden="true"><path d="M0 11 15 0l15 11v9L15 9 0 20z"/></svg>';
  const down = '<svg class="sel-i" viewBox="0 0 14 9" aria-hidden="true"><path d="m1 1 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const btn = (label, cls = '', attrs = 'href="#contact"', tag = 'a') => `<${tag} class="btn ${cls}" ${attrs}><span>${label}</span>${chev}</${tag}>`;
  const later = `<span class="pending">${t.later}</span>`;
  const house = (o, inner = '') => `<div class="house ${o.cls || ''}" style="--w:${o.w};--wall:${o.wall};--band:${o.band};--rt:${o.rt};--gap:${o.gap};--bb:${o.bb || 0}"><div class="house__in"><span class="house__roof"></span><div class="house__body"><div class="house__win"><img src="${img}${o.src}" alt="${o.alt || ''}" width="${o.nw}" height="${o.nh}" style="--x:${o.x};--y:${o.y};--iw:${o.iw}" ${o.eager ? `fetchpriority="${o.eager}"` : 'loading="lazy"'}>${inner}</div></div></div></div>`;
  const opts = arr => arr.map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
  const faqItem = ([id, q, ans], open) => `<div class="qa${open ? ' is-open' : ''}"><h3><button type="button" class="qa__q" id="q-${id}" aria-expanded="${open}" aria-controls="a-${id}"><span>${q}</span><i class="qa__i">${roofIcon}</i></button></h3><div class="qa__a" id="a-${id}" role="region" aria-labelledby="q-${id}"><div><p>${ans}</p></div></div></div>`;
  const ic = { phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>', mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>', pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>', clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>' };
  const icon = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg>`;
  const tel = (n, cls = '') => `<a class="num ${cls}" href="tel:+966${n.replace(/\s/g, '').slice(1)}" dir="ltr">${n}</a>`;
  const T1 = '055 601 8881', T2 = '055 658 4466', MAIL = 'alabdulaal.office2030@gmail.com';
  return { img, chev, roofIcon, down, btn, later, house, opts, faqItem, icon, tel, T1, T2, MAIL };
}
