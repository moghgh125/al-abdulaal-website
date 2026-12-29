// CV pages: the list (three kinds of request) and one CV with its booking steps. Cards are drawn by pages-b.js from the JSON in the page.
import { PH, NATIONS, JOBS, WORKERS, TYPES } from './data.mjs';
export default function cv(s, q, t) {
  const { _, ar, img, btn, later, roofIcon, chev, page } = s, L = x => x[ar ? 0 : 1];
  const data = {
    img, later: t.later, chev, nations: Object.fromEntries(Object.entries(NATIONS).map(([k, v]) => [k, { f: v[0], n: v[ar ? 1 : 2] }])), jobs: Object.fromEntries(Object.entries(JOBS).map(([k, v]) => [k, L(v)])),
    types: Object.fromEntries(Object.entries(TYPES).map(([k, v]) => [k, { n: L(v.name), h: L(v.h), p: L(v.p), cost: L(v.cost), act: L(v.act), tone: v.tone }])), ph: PH,
    workers: WORKERS.map(w => ({ ...w, name: L(w.name), faith: L(w.faith), status: L(w.status), edu: L(w.edu), skills: w.skills.map(L), past: w.past.map(([a, j, y]) => [L(a), L(JOBS[j]), L(y)]) })),
    site: _('شركة ذكريات علي آل عبدالعال للإستقدام', 'Thikrayat Ali Al Abdulal Recruitment Company'),
    w: { cv: _('نموذج', 'Sample'), age: _('العمر', 'Age'), y: _('سنة', 'years'), exp: _('الخبرة', 'Experience'), e1: _('سبق لها العمل', 'Has worked before'), e1m: _('سبق له العمل', 'Has worked before'), e0: _('بدون خبرة سابقة', 'No previous experience'), salary: _('الراتب', 'Salary'), open: _('اعرض السيرة', 'View CV'), nopic: _('الصورة تُضاف لاحقًا', 'Photo to be added'), photo: _('صورة {n}', 'Photo of {n}'),
      count: _('عرض {a} إلى {b} من {n}', 'Showing {a} to {b} of {n}'), none: _('لا توجد نتائج', 'No results'), show: _('عرض النتائج ({n})', 'Show results ({n})'), page: _('صفحة {n}', 'Page {n}'),
      askH: _('لم تجد من تبحث عنه؟', 'Not found who you need?'), askP: _('اكتب لنا المواصفات، ونبحث معك.', 'Tell us what you need and we will search with you.'), noH: _('لا توجد سير بهذه المواصفات الآن', 'No CVs match these choices right now'), noP: _('غيّر خيارات البحث، أو أخبرنا بما تحتاجه.', 'Change the search options, or tell us what you need.'), ask: _('أرسل طلبك', 'Send your request'),
      job: _('المهنة', 'Role'), nation: _('الجنسية', 'Nationality'), faith: _('الديانة', 'Religion'), status: _('الحالة الاجتماعية', 'Marital status'), kids: _('عدد الأطفال', 'Children'), edu: _('التعليم', 'Education'), tall: _('الطول', 'Height'), kg: _('الوزن', 'Weight'), cm: _('سم', 'cm'), kgs: _('كجم', 'kg'), nopast: _('لا توجد خبرة سابقة في هذه السيرة.', 'No previous experience in this CV.'),
      copied: _('نُسخ الرابط', 'Link copied'), share: _('مشاركة', 'Share'), nocopy: _('تعذّر النسخ', 'Could not copy'), next: _('التالي', 'Next'), confirm: _('أكّد الطلب', 'Confirm'), close: _('إغلاق', 'Close'), later2: _('أحدّده لاحقًا', 'I will add it later'),
      period: _('المدة', 'Period'), address: _('العنوان', 'Address'), name: _('الاسم', 'Name'), who: _('العاملة', 'Housekeeper') } };
  const sample = `<p class="sample">${_('سير تجريبية لعرض التصميم فقط، والأسعار تُضاف لاحقًا.', 'Sample CVs to show the design only. Prices will be added later.')}</p>`;
  const radios = (k, legend, list) => `<fieldset><legend>${legend}</legend><div class="chips">${[['', _('الكل', 'All')], ...list].map(([v, n, f], i) => `<label><input type="radio" name="${k}" value="${v}"${i ? '' : ' checked'}><span>${f ? `<img src="${img}flags/${f}.webp" width="26" height="17" alt="">` : ''}${n}</span></label>`).join('')}</div></fieldset>`;

  const types = ['estqdam', 'egar', 'transfer'].map((k, i) => { const T = TYPES[k], c = [['cph', 250, 58], ['cbd', 262, 56], ['cet', 196, 58]][i];
    return `<a class="ty ty--${k}${i ? '' : ' is-on'}" href="?type=${k}" data-type="${k}" style="--o:${i}"${i ? '' : ' aria-current="true"'}>${q.H(c[0], 220, 262, c[1], c[2], { band: 10, rt: 24, gap: 14, cls: 'c-ink c-white', dx: i ? 0 : 0 }, `<span class="tag">${L(T.name)}</span>`)}</a>`; }).join('');
  const T0 = TYPES.estqdam;
  const list = page({ title: L(T0.name), desc: L(T0.p), tone: 'on-teal', cls: 'pg-list', data,
    body: `${q.head({ tone: 'teal', id: 'head', now: L(T0.name), path: [_('خدماتنا', 'Services')], h: L(T0.h), p: L(T0.p), art: `<nav class="types" aria-label="${_('نوع الخدمة', 'Service')}">${types}</nav>` })}
<section class="res"><div class="wrap res__in">
  <form class="flt" id="filters" action="workers.html" method="get" aria-label="${_('خيارات البحث', 'Search options')}">
    <div class="flt__h"><h2>${_('خيارات البحث', 'Search options')}</h2><button type="button" class="flt__x" data-sheet-close><span class="sr">${_('إغلاق', 'Close')}</span><i></i><i></i></button></div>
    <input type="hidden" name="type" value="estqdam">
    <label class="f"><span>${_('المهنة', 'Role')}</span><span class="sel"><select name="job"><option value="">${_('الكل', 'All')}</option>${q.opts(Object.entries(JOBS).map(([k, v]) => [k, L(v)]))}</select>${s.down}</span></label>
    ${radios('nationality_id', _('الجنسية', 'Nationality'), [174, 302, 300, 18].map(k => [k, NATIONS[k][ar ? 1 : 2], NATIONS[k][0]]))}
    ${radios('experience_status', _('الخبرة', 'Experience'), [['has_experience', _('سبق العمل', 'Has worked')], ['no_experience', _('بدون خبرة', 'No experience')]])}
    ${radios('age', _('العمر', 'Age'), [['21_30', _('٢١ إلى ٣٠', '21 to 30')], ['31_40', _('٣١ إلى ٤٠', '31 to 40')], ['41_50', _('٤١ إلى ٥٠', '41 to 50')]])}
    <button type="button" class="under" data-clear hidden>${_('مسح الخيارات', 'Clear options')}</button>
    <button type="button" class="btn btn--teal btn--full flt__go" data-sheet-go><span></span></button>
  </form>
  <div class="res__main" id="results">
    <button type="button" class="btn btn--line-ink flt__open" aria-expanded="false" aria-controls="filters" data-sheet><span>${_('خيارات البحث', 'Search options')}</span><b hidden></b></button>
    <div class="res__h"><p class="res__n" id="count" role="status" aria-live="polite"></p>${sample}</div>
    <ul class="cvs" id="list"></ul>
    <nav class="pgs" id="pages" aria-label="${_('صفحات النتائج', 'Result pages')}"></nav>
  </div>
</div></section>` });

  const F = q.fld, pane = (flow, title, next, body, i) => `<div class="pane" data-flow="${flow}" data-title="${title}" data-next="${next}"${i ? ' hidden' : ''}>${body}</div>`;
  const nx = _('التالي', 'Next');
  const one = page({ title: _('السيرة الذاتية', 'CV'), desc: _('بيانات السيرة والمهارات والخبرة، وطلبها من مكان واحد.', 'Details, skills and experience, and the request in one place.'), tone: 'on-dark', cls: 'pg-cv', data,
    body: `<section class="ph ph--ink pf" id="profile"><div class="pf__flag" aria-hidden="true"><img alt="" width="1920" height="960"></div><div class="wrap ph__row">
  <div class="ph__t"><nav class="crumb" aria-label="${_('مسار الصفحة', 'Breadcrumb')}"><a href="../index.html" data-page>${_('الرئيسية', 'Home')}</a><i>/</i><a href="workers.html" data-page data-back data-f="type"></a><i>/</i><b aria-current="page" data-f="cv"></b></nav>
    <h1 data-f="name"></h1><p class="pf__job" data-f="job"></p>
    <ul class="pf__k"><li data-f="nation"></li><li data-f="age"></li><li data-f="exp"></li></ul>
    <dl class="pf__buy"><div><dt data-f="cost"></dt><dd>${later}</dd></div><div data-buy><dt>${_('الراتب الشهري', 'Monthly salary')}</dt><dd>${later}</dd></div><div data-buy><dt>${_('مدة العقد', 'Contract length')}</dt><dd>${later}</dd></div></dl>
    <div class="pf__a"><button type="button" class="btn btn--teal" data-book><span data-f="act"></span>${chev}</button><button type="button" class="btn btn--line" data-print><span>${_('اطبع السيرة', 'Print CV')}</span></button><button type="button" class="btn btn--line" data-share><span>${_('مشاركة', 'Share')}</span></button></div>
  </div>
  <div class="ph__art"><div class="ph__h pf__h" style="--sh:1;--o:0"></div></div>
</div><div class="ph__ground"></div></section>
<section class="det"><div class="wrap det__in">
  <div data-r><h2>${_('البيانات الشخصية', 'Personal details')}</h2><dl class="det__f" id="facts"></dl></div>
  <div class="det__s"><div data-r><h2>${_('المهارات', 'Skills')}</h2><ul class="sk" id="skills"></ul></div><div data-r><h2>${_('الخبرة', 'Experience')}</h2><ul class="past" id="past"></ul></div>${sample}</div>
</div></section>
<section class="also"><div class="wrap"><h2 data-r>${_('سير أخرى قد تناسبك', 'Other CVs that may suit you')}</h2><ul class="cvs cvs--4" id="more"></ul></div></section>
<dialog class="book" id="book" aria-labelledby="book-h"><form novalidate>
  <div class="book__h"><h2 id="book-h"><span data-f="act"></span>: <span data-f="name"></span></h2><button type="button" class="flt__x" data-close><span class="sr">${_('إغلاق', 'Close')}</span><i></i><i></i></button></div>
  <ol class="book__m" data-marks></ol>
  <input type="hidden" name="maid_id"><input type="hidden" name="service_type">
  <div class="book__b">
    ${pane('rent', _('المدة', 'Period'), nx, `<h3>${_('كم المدة التي تحتاجها؟', 'How long do you need?')}</h3><div class="picks">${[[1, _('شهر واحد', 'One month')], [2, _('ثلاثة أشهر', 'Three months')], [3, _('ستة أشهر', 'Six months')]].map(([v, n], i) => `<label class="pick"><input type="radio" name="package_id" value="${v}"${i ? '' : ' checked'}><span>${roofIcon}<b>${n}</b>${later}</span></label>`).join('')}</div>`)}
    ${pane('rent', _('العنوان', 'Address'), nx, `<h3>${_('أين تصل العاملة؟', 'Where should she arrive?')}</h3><div class="chips"><label><input type="radio" name="address_mode" value="manual" checked><span>${_('أكتب العنوان الآن', 'Add the address now')}</span></label><label><input type="radio" name="address_mode" value="skip"><span>${_('أحدّده لاحقًا', 'I will add it later')}</span></label></div><div class="grid" data-addr>${F({ k: 'address[title]', l: _('اسم العنوان', 'Address name'), ph: _('المنزل', 'Home') })}${F({ k: 'address[name]', l: _('اسم المستلم', 'Contact name'), auto: 'name' })}${F({ k: 'address[phone]', l: _('رقم الجوال', 'Mobile number'), type: 'tel', auto: 'tel', ph: '05xxxxxxxx' })}${F({ k: 'address[address]', l: _('العنوان', 'Address'), auto: 'street-address' })}${F({ k: 'address[notes]', l: _('تفاصيل إضافية', 'More details'), type: 'area', req: 0, wide: 1 })}</div>`, 1)}
    ${pane('rent', _('التأكيد', 'Confirm'), _('أكّد الطلب', 'Confirm request'), `<h3>${_('راجع طلبك وأكّده', 'Check your request and confirm')}</h3><dl class="sum" data-sum></dl><div class="grid">${F({ k: 'name', l: _('الاسم', 'Name'), auto: 'name' })}${F({ k: 'phone', l: _('رقم الجوال', 'Mobile number'), type: 'tel', auto: 'tel', ph: '05xxxxxxxx' })}</div>`, 1)}
    ${pane('buy', _('حسابك', 'Your account'), nx, `<h3>${_('ادخل إلى حسابك لتطلب السيرة', 'Sign in to request this CV')}</h3><div class="chips"><label><input type="radio" name="account" value="old" checked><span>${_('لديّ حساب', 'I have an account')}</span></label><label><input type="radio" name="account" value="new"><span>${_('حساب جديد', 'New account')}</span></label></div><div class="grid">${F({ k: 'name', l: _('الاسم الكامل', 'Full name'), auto: 'name', wide: 1 }).replace('<div class="fld', '<div data-new hidden class="fld')}${F({ k: 'phone', l: _('رقم الجوال', 'Mobile number'), type: 'tel', auto: 'tel', ph: '05xxxxxxxx', wide: 1 })}${F({ k: 'password', l: _('كلمة المرور', 'Password'), type: 'password', wide: 1 })}${F({ k: 'password_confirmation', l: _('تأكيد كلمة المرور', 'Repeat password'), type: 'password', auto: 'new-password', wide: 1 }).replace('<div class="fld', '<div data-new hidden class="fld')}</div>`)}
    ${pane('buy', _('من يتابع معك', 'Your contact'), _('أكّد الطلب', 'Confirm request'), `<h3>${_('اختر من يتابع معك الطلب', 'Choose who follows your request')}</h3><div class="picks">${[1, 2, 3].map(i => `<label class="pick"><input type="radio" name="customer" value="${i}"${i > 1 ? '' : ' checked'}><span>${roofIcon}<b>${_('موظف خدمة العملاء', 'Customer service employee')} ${ar ? '١٢٣'[i - 1] : i}</b><span class="pending">${_('الاسم يُضاف لاحقًا', 'Name to be added')}</span></span></label>`).join('')}</div>`, 1)}
    <div class="pane pane--ok" hidden tabindex="-1">${roofIcon}<h3>${_('اكتملت خطوات الطلب', 'The steps are complete')}</h3><p>${_('هذه نسخة تجريبية، لذلك لم يُرسل أي طلب ولم تُحفظ بياناتك.', 'This is a prototype, so nothing was sent and your details were not saved.')}</p></div>
  </div>
  <div class="book__f"><button type="button" class="under" data-prev-step>${_('السابق', 'Back')}</button><button type="submit" class="btn btn--teal" data-next-step><span></span>${chev}</button></div>
</form></dialog>` });
  return { 'workers.html': list, 'worker.html': one };
}
