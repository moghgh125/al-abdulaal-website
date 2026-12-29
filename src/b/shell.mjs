// Home B: the frame around every page. Header with two drop-down menus, phone menu, footer, page shell. Texts of the menus are here, the rest in src/lang.
import kit from '../kit.mjs';

export default function shell(t, a, file) {
  const K = kit(t, a), { img, icon, tel, roofIcon, T1, T2, MAIL } = K, ar = t.lang === 'ar', _ = (x, y) => ar ? x : y;
  const home = file === 'index.html', P = home ? 'pages/' : '', at = h => (home ? '' : '../index.html') + h;
  const other = home ? t.otherHref : (ar ? '../en/pages/' : '../../pages/') + file;
  const down = '<svg class="mn__i" viewBox="0 0 14 9" aria-hidden="true"><path d="m1 1 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const link = (href, label, cls = '') => { const now = !home && href === file; return `<a href="${href}"${href[0] === '#' ? '' : ' data-page'}${now ? ' aria-current="page"' : ''}${cls ? ` class="${cls}"` : ''}>${label}</a>`; };

  const main = [
    ['workers.html?type=estqdam', _('استقدام عمالة', 'Recruitment'), _('اختر السيرة من الخارج', 'Choose a CV from abroad'), 'worker-ph', 503, 949, 'ink'],
    ['workers.html?type=egar', _('تأجير شهري', 'Monthly hire'), _('عاملة بعقد شهري', 'A housekeeper by the month'), 'worker-bd', 422, 954, 'teal'],
    ['workers.html?type=transfer', _('نقل خدمات', 'Service transfer'), _('عمالة داخل المملكة', 'Already in the Kingdom'), 'worker-et', 301, 877, 'slate']].map(x => [P + x[0], ...x.slice(1)]);
  const more = [['renew.html', _('تجديد عقد', 'Contract renewal'), _('لعاملة تعمل لديك', 'For someone who works for you')], ['professional.html', _('عمالة مهنية', 'Professional staff'), _('للمنشآت والمؤسسات', 'For companies and institutions')], ['by-name.html', _('خدمة معروفة', 'Recruit by name'), _('عاملة تعرفها بالاسم', 'Someone you already know')]].map(x => [P + x[0], ...x.slice(1)]);
  const info = [[at('#countries'), _('دول الاستقدام', 'Countries')], [at('#steps'), _('خطوات الاستقدام', 'How it works')], [P + 'musaned.html', _('منصة مساند', 'Musaned platform')], [P + 'policies.html', _('الحقوق والسياسات', 'Rights and policies')], [P + 'faq.html', _('الأسئلة الشائعة', 'Questions')]];
  const pages = info.slice(2); // the menus list pages only; countries and steps are sections of the home page and stay in the footer links
  const L = { home: _('الرئيسية', 'Home'), services: _('خدماتنا', 'Services'), info: _('عن الاستقدام', 'About recruitment'), about: _('من نحن', 'About us'), contact: _('تواصل معنا', 'Contact'), login: _('تسجيل الدخول', 'Sign in') };
  const area = { services: ['workers', 'worker', 'renew', 'professional', 'by-name'], info: ['musaned', 'policies', 'faq'] }, inArea = k => area[k].includes(file.replace('.html', ''));
  const drop = (id, label, body) => `<div class="mn" data-mn><button type="button" class="${inArea(id) ? 'is-area' : ''}" aria-expanded="false" aria-controls="mn-${id}">${label}${down}</button><div class="mn__p mn__p--${id}" id="mn-${id}">${body}</div></div>`;

  const header = (tone = 'on-teal') => `<header class="head head--b ${tone}" data-head>
  <div class="wrap head__row">
    <a class="head__logo" href="${home ? '#top' : '../index.html'}"${home ? '' : ' data-page'}>${tone === 'on-paper' ? `<img class="lg-c" src="${img}logo-color.svg" width="262" height="64" alt="${t.logoAlt}"><img class="lg-w" src="${img}logo-white.svg" width="262" height="64" alt="">` : `<img src="${img}logo-white.svg" width="262" height="64" alt="${t.logoAlt}">`}</a>
    <nav class="head__nav" aria-label="${t.navLabel}">
      ${home ? link('#top', L.home) : link('../index.html', L.home)}
      ${drop('services', L.services, `<div class="mn__g">${main.map(([h, n, s, src, w, hh, c]) => `<a class="mn__c" href="${h}" data-page><span class="mn__h mn__h--${c}"><i></i><span><img src="${img}people/${src}.webp" width="${w}" height="${hh}" alt="" loading="lazy"></span></span><b>${n}</b><small>${s}</small></a>`).join('')}</div><div class="mn__s">${more.map(([h, n, s]) => link(h, `<b>${n}</b><small>${s}</small>`)).join('')}</div>`)}
      ${drop('info', L.info, pages.map(([h, n]) => link(h, `${roofIcon}<b>${n}</b>`)).join(''))}
      ${link(P + 'about.html', L.about)}
      ${link(P + 'contact.html', L.contact)}
    </nav>
    <div class="head__end">${link(P + 'login.html', L.login, 'head__in')}<a class="head__lang" href="${other}" lang="${t.otherLang}" hreflang="${t.otherLang}" data-page>${t.other}</a><a class="head__tel num" href="tel:+966${T1.replace(/\s/g, '').slice(1)}" dir="ltr">${T1}</a></div>
    <button type="button" class="head__menu" aria-expanded="false" aria-controls="menu" data-menu-open><span class="sr">${t.menu}</span><i></i><i></i></button>
  </div>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="${t.navLabel}" hidden>
  <div class="menu__top"><img src="${img}logo-white.svg" width="205" height="50" alt=""><button type="button" class="menu__x" data-menu-close><span class="sr">${t.close}</span><i></i><i></i></button></div>
  <nav class="menu__nav menu__nav--b" aria-label="${t.navLabel}">
    ${home ? link('#top', L.home) : link('../index.html', L.home)}
    ${[['services', L.services, [...main, ...more]], ['info', L.info, pages]].map(([id, n, l]) => `<div class="mg${inArea(id) ? ' is-open' : ''}" data-mg><button type="button" aria-expanded="${inArea(id)}" aria-controls="mg-${id}">${n}${down}</button><div class="mg__l" id="mg-${id}"><div>${l.map(([h, m]) => link(h, m)).join('')}</div></div></div>`).join('')}
    ${link(P + 'about.html', L.about)}
    ${link(P + 'contact.html', L.contact)}
    ${link(P + 'login.html', L.login)}
  </nav>
  <div class="menu__foot">${tel(T1)}${tel(T2)}<a href="${other}" lang="${t.otherLang}" data-page>${t.other}</a></div>
</div>

`;

  const footer = `<footer class="foot on-ink">
  <div class="wrap foot__cols">
    <div class="foot__brand"><img src="${img}logo-white.svg" width="314" height="77" alt="${t.logoAlt}" loading="lazy"><p>${t.footer.p}</p><span class="pending">${t.footer.social}</span></div>
    <nav aria-label="${L.services}"><h3>${L.services}</h3>${[...main, ...more].map(([h, n]) => link(h, n)).join('')}</nav>
    <nav aria-label="${t.footer.links}"><h3>${t.footer.links}</h3>${[...info.slice(0, 4), [P + 'faq.html', t.nav.faq], [P + 'about.html', L.about]].map(([h, n]) => link(h, n)).join('')}</nav>
    <div class="foot__c"><h3>${L.contact}</h3><p>${icon('phone')}${tel(T1)}</p><p>${icon('phone')}${tel(T2)}</p><p>${icon('mail')}<a class="mail" href="mailto:${MAIL}" dir="ltr">${MAIL}</a></p><p>${icon('pin')}<span>${t.contact.hqv}</span></p><p>${icon('clock')}<span class="pending">${t.footer.hours}</span></p></div>
  </div>
  <div class="wrap foot__legal"><p>${t.footer.company}<i></i>${t.footer.cr} <span class="num">2053113132</span></p><span class="pending">${t.footer.lic}</span><div>${link(P + 'privacy.html', t.footer.privacy)}<a href="${other}" lang="${t.otherLang}" data-page>${t.other}</a></div></div>
</footer>`;

  const page = ({ title, desc, body, tone, cls = '', data, foot = true }) => `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title} | ${t.footer.company}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${{ 'on-teal': '#4CB7AF', 'on-paper': '#F3F6F5', 'on-dark': '#17313F', 'on-slate': '#7998AC' }[tone]}">
<link rel="icon" type="image/svg+xml" href="${img}favicon.svg">
<script>(function(d,s){var r=0;try{r=s.getItem('roof');s.removeItem('roof')}catch(e){}d.className='js'+(r?' from-roof':'')})(document.documentElement,sessionStorage)</script>
<link rel="stylesheet" href="${a}site/assets/css/main.css">
<link rel="stylesheet" href="${a}site/assets/css/home.css">
<link rel="stylesheet" href="${a}site/assets/css/pages-b.css">
</head>
<body class="pg ${cls}">
<a class="skip" href="#main">${t.skip}</a>
${header(tone)}<main id="main">
${body}
</main>
${foot ? footer : ''}
<div class="toast" role="status" aria-live="polite" data-toast data-wa="${t.soon.wa}" data-map="${t.soon.map}"></div>
<div class="curtain" aria-hidden="true"></div>${data ? `
<script type="application/json" id="data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>` : ''}
<script src="${a}site/assets/js/main.js" defer></script>
<script src="${a}site/assets/js/pages-b.js" defer></script>
</body>
</html>
`;
  return { ...K, _, ar, header, footer, page, link, home, at };
}
