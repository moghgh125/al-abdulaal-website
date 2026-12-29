import fs from 'node:fs';
// Home page template. Every {t.*} string comes from src/lang/*.json (these become lang/ar and lang/en in Laravel).
// All house measurements are design pixels taken from the approved Figma page.
const START_COUNTRY = 'ph'; // the country shown first, as in Figma "concept B (featured flag)"

// the logo mark, split into its real parts so the opening can build it
const logo = fs.readFileSync(new URL('../site/assets/images/logo-white.svg', import.meta.url), 'utf8');
const [roofD, houseD, peopleD, handD] = [...logo.matchAll(/<path[^>]* d="([^"]*)"/g)].slice(0, 4).map(m => m[1]);
const parts = peopleD.split(/(?=M)/).filter(Boolean).map(d => ({ d, x: Math.min(...[...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m => +m[1])) + 30 }));
const people = [[0, 760], [760, 860], [860, 2000]].map(([l, r]) => parts.filter(p => p.x > l && p.x <= r).map(p => p.d).join(' '));
const mark = `<svg class="mark" viewBox="572 368 472 654" aria-hidden="true"><defs><mask id="draw" maskUnits="userSpaceOnUse" x="560" y="470" width="500" height="480"><path pathLength="1" d="M609 935V657L813 512 1017 657V890" fill="none" stroke="#fff" stroke-width="64"/></mask></defs><path class="mark__house" mask="url(#draw)" d="${houseD}"/><g class="mark__people">${people.map((d, i) => `<path style="--i:${[1, 0, 2][i]}" d="${d}"/>`).join('')}</g><path class="mark__hand" d="${handD}"/><path class="mark__roof" d="${roofD}"/></svg>`;

// v: 'b' = Home B (index.html), 'a' = the same page opening with the Home A hero (home-a.html)
export default function home(t, a, v = 'b') {
  const A = v === 'a';
  if (A) t = { ...t, otherHref: t.otherHref.replace('index.html', 'home-a.html') };
  const img = a + 'site/assets/images/';
  const chev = '<svg class="chev" viewBox="-10 -13 21 26" aria-hidden="true"><path d="M5-12 10-7 .5 0 10 7 5 12-9 0z"/></svg>';
  const roofIcon = '<svg class="roof-i" viewBox="0 0 30 20" aria-hidden="true"><path d="M0 11 15 0l15 11v9L15 9 0 20z"/></svg>';
  const down = '<svg class="sel-i" viewBox="0 0 14 9" aria-hidden="true"><path d="m1 1 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const btn = (label, cls = '', attrs = 'href="#contact"', tag = 'a') => `<${tag} class="btn ${cls}" ${attrs}><span>${label}</span>${chev}</${tag}>`;
  const later = `<span class="pending">${t.later}</span>`;
  const house = (o, inner = '') => `<div class="house ${o.cls || ''}" style="--w:${o.w};--wall:${o.wall};--band:${o.band};--rt:${o.rt};--gap:${o.gap};--bb:${o.bb || 0}"><div class="house__in"><span class="house__roof"></span><div class="house__body"><div class="house__win"><img src="${img}${o.src}" alt="${o.alt || ''}" width="${o.nw}" height="${o.nh}" style="--x:${o.x};--y:${o.y};--iw:${o.iw}" ${o.eager ? `fetchpriority="${o.eager}"` : 'loading="lazy"'}>${inner}</div></div></div></div>`;
  const nav = Object.entries(t.nav).map(([k, v]) => `<a href="#${k}">${v}</a>`).join('');
  // fx: which part of the flag stays visible when the stage is narrower than the flag (0 = its left edge); fxp: the same on phones
  const C = [
    { k: 'ph', src: 'worker-ph-towels', w: 408, h: 850, fx: 0, fxp: .34 }, { k: 'id', src: 'worker-id', w: 471, h: 938, fx: .5, fxp: .5 },
    { k: 'et', src: 'worker-et', w: 301, h: 877, fx: .5, fxp: .5 }, { k: 'bd', src: 'worker-bd', w: 422, h: 954, fx: .4, fxp: .4 }];
  const num = n => String(n).replace(/\d/g, d => t.countries.digits[d]);
  const start = C.findIndex(c => c.k === START_COUNTRY);
  const opts = arr => arr.map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
  const natOpts = opts(C.map(c => [c.k, t.countries[c.k]]));
  const hero = [
    { slot: 'out', lift: 34, w: 200, wall: 220, x: -362, y: 6.3, iw: 691, src: 'hero-driver.webp', nw: 1152, nh: 928, alt: t.hero.aDriver, cap: t.hero.driver },
    { slot: 'side', lift: 42, w: 230, wall: 270, x: -112, y: -18.2, iw: 464, src: 'hero-nanny.webp', nw: 928, nh: 1152, alt: t.hero.aNanny, cap: t.hero.nanny },
    { slot: 'mid', lift: 84, w: 330, wall: 300, x: -111, y: -11, iw: 691, src: 'hero-family.webp', nw: 1152, nh: 928, alt: t.hero.aFamily },
    { slot: 'side', lift: 46, w: 230, wall: 270, x: -112, y: -61.2, iw: 464, src: 'hero-housekeeper.webp', nw: 928, nh: 1152, alt: t.hero.aMaid, cap: t.hero.maid },
    { slot: 'out', lift: 28, w: 200, wall: 220, x: -58, y: -35.7, iw: 316, src: 'hero-arrival.webp', nw: 700, nh: 869, alt: t.hero.aArrival, cap: t.hero.arrival }];
  // Home A / Hero (Figma 35:12): first in the list = the side the page starts from (right in Arabic). k: order in which the running line reaches each house
  const heroA = [
    { slot: 'side', k: 2, lift: 52, w: 300, wall: 360, x: -123, y: -13.6, iw: 556.8, src: 'hero-nanny.webp', nw: 928, nh: 1152, alt: t.hero.aNanny, cap: t.hero.nanny, cls: 'c-ink l-teal' },
    { slot: 'mid', k: 1, lift: 0, w: 420, wall: 300, x: -66.5, y: -109.4, iw: 691.2, src: 'hero-family.webp', nw: 1152, nh: 928, alt: t.hero.aFamily, cls: 'c-teal l-ink' },
    { slot: 'side', k: 0, lift: 60, w: 300, wall: 360, x: -123, y: -64.6, iw: 556.8, src: 'hero-housekeeper.webp', nw: 928, nh: 1152, alt: t.hero.aMaid, cap: t.hero.maid, cls: 'c-teal l-slate' }];
  const svcImg = { recruit: ['service-recruitment', 1264, 848], rent: ['service-rental', 928, 1152], transfer: ['service-transfer', 928, 1152] };
  const stepH = [
    { w: 340, wall: 246.5, x: -154, y: -62, iw: 645, src: 'step-1.webp', nw: 1264, nh: 998 },
    { w: 420, wall: 358.4, x: -132, y: -22, iw: 670, src: 'step-2.webp', nw: 1264, nh: 998 },
    { w: 456, wall: 485.7, x: -130, y: -60, iw: 735, src: 'step-3.webp', nw: 1114, nh: 1152 }];
  const aboutH = [[338, 362, 'slate'], [604, 306, 'teal'], [870, 306, 'teal'], [1136, 362, 'slate']];
  const faqItem = ([id, q, ans], open) => `<div class="qa${open ? ' is-open' : ''}"><h3><button type="button" class="qa__q" id="q-${id}" aria-expanded="${open}" aria-controls="a-${id}"><span>${q}</span><i class="qa__i">${roofIcon}</i></button></h3><div class="qa__a" id="a-${id}" role="region" aria-labelledby="q-${id}"><div><p>${ans}</p></div></div></div>`;
  const F = t.faq.items, ct = t.contact;
  const ic = { phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>', mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>', pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>', clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>' };
  const icon = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg>`;
  const tel = (n, cls = '') => `<a class="num ${cls}" href="tel:+966${n.replace(/\s/g, '').slice(1)}" dir="ltr">${n}</a>`;
  const T1 = '055 601 8881', T2 = '055 658 4466', MAIL = 'alabdulaal.office2030@gmail.com';

  return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${t.title}</title>
<meta name="description" content="${t.desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${A ? '#ffffff' : '#4CB7AF'}">
<link rel="icon" type="image/svg+xml" href="${img}favicon.svg">
<script>(function(d,s){var r=0;try{r=s.getItem('roof');s.removeItem('roof')}catch(e){}var n=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0]||{}).type;d.className='js'+(r?' from-roof':location.hash||n==='back_forward'||matchMedia('(prefers-reduced-motion: reduce)').matches?'':' intro')})(document.documentElement,sessionStorage)</script>
<link rel="stylesheet" href="${a}site/assets/css/main.css">
<link rel="stylesheet" href="${a}site/assets/css/home.css">${A ? `
<link rel="stylesheet" href="${a}site/assets/css/hero-a.css">` : ''}
</head>
<body${A ? ' class="home-a"' : ''}>
<div class="opening" aria-hidden="true"><div class="opening__bg"></div>${mark}</div>
<a class="skip" href="#main">${t.skip}</a>
<header class="head" data-head>
  <div class="wrap head__row">
    <a class="head__logo" href="#top">${A ? `<img class="on-light" src="${img}logo-color.svg" width="262" height="64" alt="${t.logoAlt}"><img class="on-dark" src="${img}logo-white.svg" width="262" height="64" alt="${t.logoAlt}">` : `<img src="${img}logo-white.svg" width="262" height="64" alt="${t.logoAlt}">`}</a>
    <nav class="head__nav" aria-label="${t.navLabel}">${nav}</nav>
    <a class="head__lang" href="${t.otherHref}" lang="${t.otherLang}" hreflang="${t.otherLang}" data-page>${t.other}</a>
    <button type="button" class="head__menu" aria-expanded="false" aria-controls="menu" data-menu-open><span class="sr">${t.menu}</span><i></i><i></i></button>
  </div>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="${t.navLabel}" hidden>
  <div class="menu__top"><img src="${img}logo-white.svg" width="205" height="50" alt=""><button type="button" class="menu__x" data-menu-close><span class="sr">${t.close}</span><i></i><i></i></button></div>
  <nav class="menu__nav" aria-label="${t.navLabel}">${nav}</nav>
  <div class="menu__foot">${tel(T1)}${tel(T2)}<a href="${t.otherHref}" lang="${t.otherLang}" data-page>${t.other}</a></div>
</div>

<main id="main">
${A ? `<div class="start" data-run>
<section class="hero hero--a" id="top" data-hero><div class="hero__first">
  <div class="wrap hero__copy">
    <h1>${t.hero.h}</h1>
    <p>${t.hero.p}</p>
    <div class="hero__act">${btn(t.hero.cta, 'btn--teal')}${btn(`<span class="lg">${t.hero.wa}</span><span class="sm">${t.hero.waShort}</span>`, 'btn--line', 'type="button" data-soon="wa"', 'button')}</div>
  </div>
  <div class="hero__street"><div class="hero__row">${heroA.map((h, i) => `<div class="hero__h hero__h--${h.slot} hero__h--k${h.k}" style="--g:${h.w};--o:${Math.abs(i - 1)};--k:${h.k};--full:${(h.w * .3515 + h.wall).toFixed(1)};--lift:${h.lift}">${house({ ...h, band: 14, rt: 34.2, gap: 18, eager: h.slot === 'mid' ? 'high' : 'auto' }, h.cap ? `<span class="tag">${h.cap}</span>` : '')}</div>`).join('')}</div></div></div>
  <div class="hero__ground"><span class="run__bar" data-run-from></span></div>
</section>` : `<section class="hero" id="top" data-hero><div class="hero__first">
  <div class="wrap hero__copy">
    <h1>${t.hero.h}</h1>
    <p>${t.hero.p}</p>
    <div class="hero__act">${btn(t.hero.cta, 'btn--ink')}${btn(`<span class="lg">${t.hero.wa}</span><span class="sm">${t.hero.waShort}</span>`, 'btn--line', 'type="button" data-soon="wa"', 'button')}</div>
  </div>
  <div class="hero__street"><div class="hero__row">${hero.map((h, i) => `<div class="hero__h hero__h--${h.slot}" style="--g:${h.w};--o:${Math.abs(i - 2)};--s:${i - 2};--full:${(h.w * .3515 + h.wall).toFixed(1)};--lift:${h.lift}">${house({ ...h, band: 12, rt: 26.9, gap: 16, cls: 'c-ink c-white', eager: h.slot === 'mid' ? 'high' : 'auto' }, h.cap ? `<span class="tag">${h.cap}</span>` : '')}</div>`).join('')}</div></div></div>
  <div class="hero__ground"></div>
</section>`}

<section class="find" id="find">
  <form class="wrap finder" data-r data-finder>
      <div class="finder__t"><h2>${t.finder.h}</h2><p>${t.finder.p}</p></div>
      <label class="f"><span>${t.finder.job}</span><span class="sel"><select name="job">${opts(t.finder.jobs.map(j => [j, j]))}</select>${down}</span></label>
      <label class="f"><span>${t.finder.nat}</span><span class="sel"><select name="nat"><option value="">${t.finder.allNat}</option>${natOpts}</select>${down}</span></label>
      <label class="f"><span>${t.finder.exp}</span><span class="sel"><select name="exp">${opts(t.finder.exps.map(j => [j, j]))}</select>${down}</span></label>
      ${btn(t.finder.btn, 'btn--teal', 'type="submit"', 'button')}
  </form>
${A ? `  <span class="run__bar" data-run-to></span>
` : ''}</section>${A ? `
<svg class="run" aria-hidden="true"><path/><circle class="run__dot"/><circle class="run__tip"/></svg>
</div>` : ''}

<section class="services on-ink" id="services">
  <div class="wrap sec-top"><h2 data-r>${t.services.h}</h2><p data-r>${t.services.p}</p></div>
  <div class="wrap services__row" data-services>${t.services.items.map((s, i) => `
    <article class="svc svc--${s.id}${i ? '' : ' is-open'}" data-r="house" style="--d:${i}">
      <div class="house c-teal c-white svc__house"><div class="house__in"><span class="house__roof"></span><div class="house__body"><div class="house__win">
        <img class="svc__img" src="${img}${svcImg[s.id][0]}.webp" width="${svcImg[s.id][1]}" height="${svcImg[s.id][2]}" alt="${s.a}" loading="lazy">
        <span class="svc__shade"></span>
        <button type="button" class="svc__cap" aria-expanded="${!i}" aria-controls="svc-${s.id}"><b>${s.s}</b><span>${t.services.open}</span></button>
        <div class="svc__panel" id="svc-${s.id}" tabindex="-1"><h3>${s.t}</h3><p>${s.d}</p>${btn(s.b, 'btn--teal', `href="#contact" data-service="${s.id}"`)}</div>
      </div></div></div></div>
    </article>`).join('')}
  </div>
</section>

<section class="countries" id="countries" data-countries data-start="${start}" data-digits="${t.countries.digits}" data-of="${t.countries.of}">
  <div class="wrap">
    <div class="sec-top"><h2 data-r>${t.countries.h}</h2><p data-r>${t.countries.p}</p></div>
    <div class="scene" data-r="scene">
      <div class="stage">
        <div class="stage__flags">${C.map((c, i) => `<img class="${i === start ? 'is-on' : ''}" data-fx="${c.fx}" data-fxp="${c.fxp}" style="--fx:${c.fx * 100}%;--fxp:${c.fxp * 100}%" src="${img}flags/stage-${c.k}.webp" width="1920" height="960" alt="" loading="lazy">`).join('')}<canvas class="stage__wave" aria-hidden="true"></canvas><span class="stage__shade"></span></div>
        <div class="stage__people"><div>${C.map((c, i) => `<img class="${i === start ? 'is-on' : ''}" src="${img}people/${c.src}.webp" width="${c.w}" height="${c.h}" alt="${t.countries.alt.replace('{n}', t.countries[c.k])}" loading="lazy">`).join('')}</div></div>
      </div>
      <div class="dock">
        <div class="dock__scroll"><div class="dock__tabs" role="tablist" aria-label="${t.countries.tabs}" style="--n:${C.length}">${C.map((c, i) => `
          <button type="button" role="tab" class="tab${i === start ? ' is-on' : ''}" id="tab-${c.k}" style="--d:${i}" aria-selected="${i === start}" aria-controls="country" tabindex="${i === start ? 0 : -1}" data-k="${c.k}" data-from="${t.countries.from[c.k]}"><span class="house tab__house"><span class="house__in"><span class="house__roof"></span><span class="house__body"><span class="house__win"><img src="${img}flags/${c.k}.webp" alt="" width="1040" height="520" loading="lazy"></span></span></span></span><span class="tab__n">${t.countries[c.k]}</span></button>`).join('')}
        </div></div>
        <div class="dock__ctl"><p class="dock__count" data-count>${num(start + 1)} ${t.countries.of} ${num(C.length)}</p><div class="dock__arrows"><button type="button" class="round round--line" data-prev><span class="sr">${t.countries.prev}</span>${chev}</button><button type="button" class="round" data-next><span class="sr">${t.countries.next}</span>${chev}</button></div></div>
      </div>
      <div class="info" id="country" role="tabpanel" aria-labelledby="tab-${C[start].k}" aria-live="polite">
        <h3 class="info__n"><span data-name>${t.countries[C[start].k]}</span></h3>
        <div class="card"><p class="card__t" data-from-title>${t.countries.from[C[start].k]}</p><dl><div><dt>${t.countries.cost}</dt><dd>${later}</dd></div><div><dt>${t.countries.salary}</dt><dd>${later}</dd></div><div><dt>${t.countries.time}</dt><dd>${later}</dd></div></dl>${btn(t.countries.btn, 'btn--teal', 'href="#contact" data-service="recruit" data-country-btn')}</div>
      </div>
    </div>
  </div>
</section>

<section class="steps" id="steps" data-steps>
  <div class="wrap steps__in">
    <div class="steps__top"><h2 data-r>${t.steps.h}</h2><p data-r>${t.steps.p}</p></div>
    <div class="steps__scene">
      <svg class="steps__line" viewBox="0 0 1296 646" aria-hidden="true"><path pathLength="1" d="M2000 635H1285V405.2L1126 293.4 967 405.2V635H905V293.3L706 153.4 507 293.3V635H445V166L228 13.4 11 166V635H-700"/><circle r="17" class="steps__tip"/></svg>
      <ol class="steps__list" role="list">
      ${t.steps.items.map((s, i) => `<li class="step" style="--i:${i}">
        <div class="step__h">${house({ ...stepH[i], band: 13.2, rt: 29.3, gap: 16, alt: s.a, cls: 'c-ink' })}</div>
        <div class="step__t"><h3><b aria-hidden="true">${s.n}</b><span>${s.t}</span></h3><p>${s.d}</p>${i === 2 ? btn(s.l, 'btn--teal') : `<a class="more" href="${i ? '#contact' : '#q-docs'}" ${i ? 'data-service="recruit"' : 'data-faq="docs"'}><span>${s.l}</span>${chev}</a>`}</div>
      </li>`).join('')}
    </ol></div>
  </div>
</section>

<section class="about" id="about">
  <div class="wrap sec-top"><h2 data-r>${t.about.h}</h2><p data-r>${t.about.p}</p></div>
  <div class="about__scene" data-r="team"><div>
    ${aboutH.map(([cx, ap, c], i) => `<div class="about__h" style="left:${((cx - 119 - 72) / 12.96).toFixed(3)}%;--d:${i}">${house({ w: 238, wall: (1080 - ap - 83.66).toFixed(1), band: 24, rt: 24.4, gap: 16, x: 50 - (cx - 119), y: 250 - ap, iw: 1340, src: 'about-office.webp', nw: 1264, nh: 848, cls: c === 'teal' ? 'c-ink l-teal' : 'c-teal l-slate' })}</div>`).join('')}
    <div class="about__team"><img src="${img}about-team.webp" width="1040" height="628" alt="${t.about.a}" loading="lazy"></div>
  </div></div>
  <div class="facts on-ink" data-r="facts"><div class="wrap facts__row">
    <dl><div style="--d:0"><dt>${t.about.cr}</dt><dd class="num">2053113132</dd></div><div style="--d:1"><dt>${t.about.hq}</dt><dd>${t.about.hqv}</dd></div><div style="--d:2"><dt>${t.about.lic}</dt><dd>${later}</dd></div><div style="--d:3"><dt>${t.about.yrs}</dt><dd>${later}</dd></div></dl>
    ${btn(t.about.map, 'btn--line', 'type="button" data-soon="map"', 'button')}
  </div></div>
</section>

<section class="faq" id="faq">
  <div class="wrap faq__top"><h2 data-r>${t.faq.h}</h2><p data-r>${t.faq.p}</p></div>
  <div class="wrap faq__row" data-faq-root>
    <div class="faq__col" data-r>${F.slice(0, 3).map((q, i) => faqItem(q, !i)).join('')}</div>
    <div class="faq__h" data-r="house">${house({ w: 400, wall: 409.4, band: 22, rt: 29.3, gap: 16, x: -225, y: -86, iw: 1138, src: 'faq-advisor.webp', nw: 1264, nh: 848, alt: t.faq.a, cls: 'c-ink c-white' })}</div>
    <div class="faq__col" data-r>${F.slice(3).map((q, i) => faqItem(q, !i)).join('')}</div>
  </div>
  <div class="faq__ground on-ink"><div class="wrap faq__call"><div class="faq__nf"><h3>${t.faq.nf}</h3><p>${t.faq.nfp}</p></div>${tel(T1)}${tel(T2)}${btn(t.hero.wa, 'btn--teal', 'type="button" data-soon="wa"', 'button')}</div></div>
</section>

<section class="contact" id="contact">
  <div class="wrap contact__row">
    <div class="contact__main">
      <h2 data-r>${ct.h}</h2><p class="contact__p" data-r>${ct.p}</p>
      <form class="form" data-r="form" data-form novalidate data-e-name="${ct.eName}" data-e-mobile="${ct.eMobile}" data-e-mobile2="${ct.eMobile2}" data-e-service="${ct.eService}" data-e-sum="${ct.eSum}" data-pre="${ct.pre}">
        <div class="form__body">
          <p class="form__sum" role="alert" hidden></p>
          <div class="fld"><label for="c-name">${ct.name}</label><input id="c-name" name="name" type="text" autocomplete="name" placeholder="${ct.namePh}" aria-describedby="e-name" required><p class="err" id="e-name"></p></div>
          <div class="fld"><label for="c-mobile">${ct.mobile}</label><input id="c-mobile" name="mobile" type="tel" inputmode="tel" autocomplete="tel" placeholder="05xxxxxxxx" class="lat" aria-describedby="e-mobile" required><p class="err" id="e-mobile"></p></div>
          <div class="fld"><label for="c-service">${ct.service}</label><span class="sel"><select id="c-service" name="service" aria-describedby="e-service" required><option value="">${ct.servicePh}</option>${opts(t.services.items.map(s => [s.id, s.s]))}</select>${down}</span><p class="err" id="e-service"></p></div>
          <div class="fld"><label for="c-nat">${ct.nat} <small>${ct.opt}</small></label><span class="sel"><select id="c-nat" name="nat"><option value="">${ct.natPh}</option>${natOpts}</select>${down}</span></div>
          <div class="fld fld--full"><label for="c-msg">${ct.msg} <small>${ct.opt}</small></label><textarea id="c-msg" name="msg" rows="3" placeholder="${ct.msgPh}"></textarea></div>
          <div class="form__end">${btn(ct.send, 'btn--teal', 'type="submit"', 'button')}<button type="button" class="wa" data-soon="wa">${icon('chat')}<span>${ct.wa}</span></button></div>
        </div>
        <div class="form__ok" tabindex="-1" hidden>${roofIcon}<h3>${ct.okH}</h3><p>${ct.okP}</p><button type="button" class="btn btn--line-ink" data-again><span>${ct.again}</span></button></div>
      </form>
      <dl class="contact__facts"><div><dt>${ct.call}</dt><dd class="two">${tel(T1)}<i></i>${tel(T2)}</dd></div><div><dt>${ct.hours}</dt><dd>${later}</dd></div><div><dt>${ct.hq}</dt><dd>${ct.hqv}</dd></div><div><dt>${ct.mail}</dt><dd><a class="mail" href="mailto:${MAIL}" dir="ltr">${MAIL}</a></dd></div></dl>
    </div>
    <div class="contact__h" data-r="house">${house({ w: 500, wall: 684.25, band: 24, rt: 36.7, gap: 20, x: -184, y: -40, iw: 798, src: 'contact-family.webp', nw: 928, nh: 1152, alt: ct.a, cls: 'c-ink l-teal' })}</div>
  </div>
</section>
</main>

<footer class="foot on-ink">
  <div class="wrap foot__cols">
    <div class="foot__brand"><img src="${img}logo-white.svg" width="314" height="77" alt="${t.logoAlt}" loading="lazy"><p>${t.footer.p}</p><span class="pending">${t.footer.social}</span></div>
    <nav aria-label="${t.nav.services}"><h3>${t.nav.services}</h3>${t.services.items.map(s => `<a href="#services" data-open-service="${s.id}">${s.s}</a>`).join('')}</nav>
    <nav aria-label="${t.footer.links}"><h3>${t.footer.links}</h3><a href="#countries">${t.footer.fcountries}</a><a href="#steps">${t.nav.steps}</a><a href="#about">${t.nav.about}</a><a href="#faq">${t.nav.faq}</a></nav>
    <div class="foot__c"><h3>${t.nav.contact}</h3><p>${icon('phone')}${tel(T1)}</p><p>${icon('phone')}${tel(T2)}</p><p>${icon('mail')}<a class="mail" href="mailto:${MAIL}" dir="ltr">${MAIL}</a></p><p>${icon('pin')}<span>${ct.hqv}</span></p><p>${icon('clock')}<span class="pending">${t.footer.hours}</span></p></div>
  </div>
  <div class="wrap foot__legal"><p>${t.footer.company}<i></i>${t.footer.cr} <span class="num">2053113132</span></p><span class="pending">${t.footer.lic}</span><div><button type="button" data-soon="privacy">${t.footer.privacy}</button><a href="${t.otherHref}" lang="${t.otherLang}" data-page>${t.other}</a></div></div>
</footer>
<div class="toast" role="status" aria-live="polite" data-toast data-wa="${t.soon.wa}" data-map="${t.soon.map}" data-privacy="${t.soon.privacy}"></div>
<div class="curtain" aria-hidden="true"></div>
<script src="${a}site/assets/js/main.js" defer></script>
<script src="${a}site/assets/js/home.js" defer></script>${A ? `
<script src="${a}site/assets/js/hero-a.js" defer></script>` : ''}
</body>
</html>
`;
}
