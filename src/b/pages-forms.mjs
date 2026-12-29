// Request pages with a form beside a live summary whose roof is drawn as the form fills up: recruit by name, contract renewal, professional staff. Field names are the ones the office system uses.
import { NATIONS, JOBS } from './data.mjs';
export default function forms(s, q, t) {
  const { _, ar, img, btn, later, roofIcon, tel, T1, T2, page } = s, F = q.fld;
  const nat = [174, 302, 300, 18].map(k => [k, NATIONS[k][ar ? 1 : 2]]), jobs = Object.entries(JOBS).map(([k, v]) => [k, v[ar ? 0 : 1]]);
  const sec = ([id, h, p, body]) => `<section class="fs" id="${id}"><div class="fs__h"><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>${body}</section>`;
  const grid = l => `<div class="grid">${l.map(F).join('')}</div>`, files = l => `<div class="grid ups">${l.map(x => q.file(...x)).join('')}</div>`;
  const tel5 = { type: 'tel', ph: '05xxxxxxxx' };
  const live = (k, l, none, unit = '') => `<div><dt>${l}</dt><dd class="is-none" data-live="${k}" data-none="${none}"${unit ? ` data-unit="${unit}"` : ''}>${none}</dd></div>`;
  const nf = _('لم تُحدّد', 'Not chosen'), nw = _('لم يُكتب بعد', 'Not written yet');
  const words = { done: _('مكتمل', 'Complete'), of: _('{a} من {b}', '{a} of {b}'), opt: _('اختياري', 'Optional'), all: _('اكتملت الحقول المطلوبة', 'All required fields are complete'), some: _('اكتمل {a} من {b}', '{a} of {b} complete'), left: _('راجع الحقول المحددة. بقي {n}.', 'Check the marked fields. {n} left.') };

  const formPage = ({ file, tone, head, name, title, secs, send, who, face, rows, tip }) => page({ title: head.now, desc: head.p, tone: tone[0], cls: 'pg-form', data: { fw: words, img, flags: Object.fromEntries(Object.entries(NATIONS).map(([k, v]) => [k, v[0]])) },
    body: `${q.head({ tone: tone[1], path: [_('خدماتنا', 'Services')], ...head })}
<section class="fm"><div class="wrap fm__in">
  <div class="fm__main">
    <form data-form-b="service" data-name="${name}" novalidate>
      ${secs.map(sec).join('\n      ')}
      <div class="fm__end">${btn(send, 'btn--teal', 'type="submit"', 'button')}<p>${_('نراجع الطلب، ثم نتواصل معك على رقم الجوال.', 'We review the request, then contact you on your mobile.')}</p><p class="fm__warn" role="status" aria-live="polite"></p></div>
    </form>
    <div class="fm__ok" tabindex="-1" hidden>${roofIcon}<h2>${_('اكتملت بيانات الطلب', 'The request is complete')}</h2><p>${_('هذه نسخة تجريبية، لذلك لم يُرسل الطلب ولم تُحفظ بياناتك أو ملفاتك.', 'This is a prototype, so the request was not sent and your details and files were not saved.')}</p><button type="button" class="btn btn--line-ink" data-restart><span>${_('طلب جديد', 'New request')}</span></button></div>
  </div>
  <aside class="tk" aria-label="${_('ملخص الطلب', 'Request summary')}">
    <svg class="tk__roof" viewBox="0 0 360 150" aria-hidden="true"><path d="M8 142 180 21l172 121" pathLength="1"/><path class="tk__draw" d="M8 142 180 21l172 121" pathLength="1"/></svg>
    <div class="tk__b">
      <p class="tk__t">${title}</p>${face || ''}
      <p class="tk__n is-none" data-live="${who[0]}" data-none="${who[1]}">${who[1]}</p>
      <dl>${rows.join('')}</dl>
      <nav class="tk__s" aria-label="${_('أقسام النموذج', 'Form sections')}">${secs.map(([id, h]) => `<a href="#${id}">${roofIcon}<span>${h}</span><b></b></a>`).join('')}</nav>
      <p class="tk__m" data-total></p>
    </div>
    <p class="tk__tip">${tip}<br>${_('للمساعدة اتصل على', 'For help, call')} ${tel(T1)}</p>
  </aside>
</div></section>` });

  const byName = formPage({ file: 'by-name.html', tone: ['on-paper', 'paper'], name: 'known-service', title: _('خدمة معروفة', 'Recruit by name'),
    head: { now: _('خدمة معروفة', 'Recruit by name'), h: [_('تعرفها بالاسم؟', 'Know her name?'), _('نستقدمها لك', 'We bring her')], p: _('اكتب بياناتك وما تعرفه عن العاملة. الحقول الاختيارية يمكن أن تكملها لاحقًا.', 'Write your details and what you know about her. You can add the optional fields later.'),
      art: q.at(62, q.H('ctowel', 380, 250, 262, 66, { band: 14, cls: 'c-ink l-teal win-slate' }, `<span class="tag tag--l"><img src="${img}flags/ph.webp" width="30" height="20" alt="">${_('ماريا', 'Maria')}</span>`)) },
    who: ['worker_name', _('اسم العاملة', 'Her name')], face: `<div class="tk__face" data-face><svg viewBox="0 0 86 110" aria-hidden="true"><circle cx="43" cy="30" r="24"/><path d="M4 110V98a39 39 0 0 1 78 0v12z"/></svg></div>`,
    rows: [live('nationality_id', _('الجنسية', 'Nationality'), nf), live('passport_number', _('رقم الجواز', 'Passport no.'), nw), live('files', _('المرفقات', 'Files'), '')],
    tip: _('أرفق صورتها الشخصية لتظهر في الملخص.', 'Add her photo and it appears in the summary.'), send: _('أرسل طلب الاستقدام', 'Send the request'),
    secs: [['client', _('بياناتك', 'Your details'), '', grid([{ k: 'client_name', l: _('الاسم الكامل', 'Full name'), auto: 'name' }, { k: 'client_phone', l: _('رقم الجوال', 'Mobile number'), auto: 'tel', ...tel5 }, { k: 'client_email', l: _('البريد الإلكتروني', 'Email'), type: 'email', auto: 'email', ph: 'name@mail.com' }, { k: 'city', l: _('المدينة', 'City'), auto: 'address-level2' }, { k: 'client_address', l: _('العنوان', 'Address'), auto: 'street-address', wide: 1 }])],
      ['worker', _('بيانات العاملة', 'Her details'), _('كما تظهر في جواز السفر.', 'As shown in her passport.'), grid([{ k: 'worker_name', l: _('اسم العاملة', 'Her full name') }, { k: 'nationality_id', l: _('الجنسية', 'Nationality'), list: nat }, { k: 'passport_number', l: _('رقم جواز السفر', 'Passport number'), }, { k: 'passport_expiration_date', l: _('تاريخ انتهاء الجواز', 'Passport expiry date'), type: 'date', req: 0 }, { k: 'age', l: _('العمر', 'Age'), num: 1, req: 0 }, { k: 'social_status_id', l: _('الحالة الاجتماعية', 'Marital status'), req: 0, list: [[3, _('عزباء', 'Single')], [4, _('متزوجة', 'Married')], [5, _('مطلقة', 'Divorced')], [6, _('أرملة', 'Widowed')]] }, { k: 'religion_id', l: _('الديانة', 'Religion'), req: 0, list: [[3, _('مسلمة', 'Muslim')], [4, _('غير مسلمة', 'Non-Muslim')]] }, { k: 'required_salary', l: _('الراتب المطلوب بالريال', 'Requested salary in SAR'), num: 1, req: 0 }, { k: 'skills', l: _('المهارات', 'Skills'), type: 'area', req: 0, wide: 1 }])],
      ['reach', _('للوصول إلى العاملة', 'How to reach her'), _('كل معلومة هنا تسرّع التواصل معها.', 'Every detail here helps us reach her sooner.'), grid([{ k: 'worker_phone', l: _('جوالها مع رمز الدولة', 'Her mobile with country code'), type: 'tel', ph: '+63xxxxxxxxxx', req: 0 }, { k: 'worker_country_address', l: _('عنوانها في بلدها', 'Her address at home'), req: 0 }, { k: 'relative_in_saudi_name', l: _('اسم قريب لها في السعودية', 'A relative in Saudi Arabia'), req: 0 }, { k: 'relative_in_saudi_phone', l: _('جوال القريب', "Relative's mobile"), req: 0, ...tel5 }])],
      ['files', _('المرفقات', 'Files'), _('صورة الجواز تقلّل الأخطاء عند المراجعة.', 'A passport copy means fewer mistakes when we review.'), files([['worker_passport_copy', _('صورة جواز العاملة', 'Her passport copy'), 0], ['worker_personal_photo', _('صورتها الشخصية', 'Her photo'), 0], ['client_identity_copy', _('صورة هويتك', 'Your ID copy'), 0]])]] });

  const renew = formPage({ file: 'renew.html', tone: ['on-slate', 'slate'], name: 'renew-contract', title: _('تجديد عقد', 'Contract renewal'),
    head: { now: _('تجديد عقد', 'Contract renewal'), cls: 'ph--wide', h: [_('جدّد عقد عاملتك', 'Renew her contract'), _('في طلب واحد', 'in one request')], p: _('اكتب بيانات العقد الجديد وأرفق المستندات. نراجعها، ثم نتواصل معك.', 'Write the new contract details and attach the documents. We review them, then contact you.'),
      art: q.at(100, q.H('home', 600, 176, 930, 176, { band: 14, cls: 'c-ink c-white', dx: -6, alt: _('عاملة منزلية تقدّم الشاي لسيدة كبيرة في السن', 'A housekeeper serving tea to an elderly woman') })) },
    who: ['worker_name', _('اسم العاملة', 'Her name')], rows: [live('nationality_id', _('الجنسية', 'Nationality'), nf), live('worker_old_salary', _('الراتب الحالي', 'Current salary'), nw, _(' ريال', ' SAR')), live('worker_new_salary', _('الراتب الجديد', 'New salary'), nw, _(' ريال', ' SAR')), live('files', _('المرفقات', 'Files'), '')],
    tip: _('جهّز المستندات قبل البدء لترسل الطلب مرة واحدة.', 'Have the documents ready so you can send everything at once.'), send: _('أرسل طلب التجديد', 'Send the renewal request'),
    secs: [['client', _('بياناتك', 'Your details'), '', grid([{ k: 'client_name', l: _('الاسم الكامل', 'Full name'), auto: 'name' }, { k: 'client_phone', l: _('رقم الجوال', 'Mobile number'), auto: 'tel', ...tel5 }, { k: 'city', l: _('المدينة', 'City'), auto: 'address-level2' }, { k: 'client_address', l: _('العنوان', 'Address'), auto: 'street-address' }])],
      ['worker', _('بيانات العاملة', 'Her details'), _('كما تظهر في جواز السفر والإقامة.', 'As shown in her passport and residence permit.'), grid([{ k: 'worker_name', l: _('اسم العاملة', 'Her full name') }, { k: 'nationality_id', l: _('الجنسية', 'Nationality'), list: nat }, { k: 'passport_number', l: _('رقم جواز السفر', 'Passport number') }, { k: 'worker_phone', l: _('جوال العاملة', 'Her mobile'), ...tel5 }, { k: 'worker_marital_status', l: _('الحالة الاجتماعية', 'Marital status'), list: [['single', _('عزباء', 'Single')], ['married', _('متزوجة', 'Married')], ['widow', _('أرملة', 'Widowed')]] }, { k: 'worker_brought_from', l: _('استُقدمت عن طريق', 'Recruited through'), list: [['company', _('مكتبنا', 'Our office')], ['another_office', _('مكتب آخر', 'Another office')]] }, { k: 'worker_old_salary', l: _('الراتب الحالي بالريال', 'Current salary in SAR'), num: 1 }, { k: 'worker_new_salary', l: _('الراتب الجديد بالريال', 'New salary in SAR'), num: 1 }, { k: 'worker_address', l: _('عنوانها في بلدها', 'Her address at home'), wide: 1 }])],
      ['relative', _('أحد أقاربها', 'A relative'), _('للتواصل عند الحاجة أثناء مدة العقد.', 'To contact if needed during the contract.'), grid([{ k: 'name_of_relative', l: _('الاسم', 'Name') }, { k: 'phone_of_relative', l: _('الهاتف مع رمز الدولة', 'Phone with country code'), type: 'tel', ph: '+63xxxxxxxxxx' }, { k: 'address_of_relative', l: _('العنوان', 'Address'), wide: 1 }])],
      ['files', _('المرفقات', 'Files'), _('اسحب كل ملف إلى مكانه، أو اضغط لاختياره.', 'Drag each file to its place, or tap to choose it.'), files([['sponsor_card', _('هوية الكفيل', "Sponsor's ID")], ['customer_national_address', _('العنوان الوطني', 'National address')], ['worker_residence', _('إقامة العاملة', 'Her residence permit')], ['first_page_of_the_worker_passport', _('الصفحة الأولى من الجواز', 'First page of her passport')], ['visa_printed_in_the_worker_passport', _('التأشيرة في الجواز', 'Visa in her passport')], ['exit_and_re_entry_visa', _('تأشيرة الخروج والعودة', 'Exit and re-entry visa')], ['travel_tickets', _('تذاكر السفر', 'Travel tickets')], ['worker_information', _('معلومات العاملة', 'Her information sheet')], ['image_of_bank_transfer', _('صورة التحويل البنكي', 'Bank transfer receipt')]])]] });

  const crew = [['driver', 150, 96, 640, 58], ['tray', 150, 162, 246, 50], ['care', 150, 228, 268, 56], ['cook', 150, 294, 290, 60]];
  const pro = formPage({ file: 'professional.html', tone: ['on-dark', 'ink'], name: 'daily-labor-demand', title: _('عمالة مهنية', 'Professional staff'),
    head: { now: _('عمالة مهنية', 'Professional staff'), cls: 'ph--crew', h: [_('عمالة مهنية', 'Professional staff'), _('لمنشأتك', 'for your business')], p: _('حدّد المهنة والعدد ورقم التأشيرة، ونتابع معك من مراجعة الطلب حتى الوصول.', 'Set the role, number and visa number, and we follow up from review to arrival.'),
      art: crew.map(([k, w, wall, iw, top], i) => q.at(22.5, q.H(k, w, wall, iw, top, { band: 8, rt: 16, gap: 10, cls: i % 2 ? 'c-slate c-white' : 'c-teal c-white' }), i)).join('') },
    who: ['facility_name', _('اسم المنشأة', 'Business name')], face: '<div class="tk__crew" data-crew></div>', rows: [live('number_of_workers_required', _('العدد', 'Number'), nf), live('job_title_id', _('المهنة', 'Role'), nf), live('visa_number', _('رقم التأشيرة', 'Visa number'), nw)],
    tip: _('اكتب رقم تواصل تردّ عليه حتى لا يتأخر الطلب.', 'Use a number you answer, so the request is not delayed.'), send: _('أرسل الطلب', 'Send the request'),
    secs: [['firm', _('بيانات المنشأة', 'Business details'), '', grid([{ k: 'facility_name', l: _('اسم المنشأة', 'Business name'), auto: 'organization' }, { k: 'phone', l: _('رقم التواصل', 'Contact number'), auto: 'tel', ...tel5 }])],
      ['need', _('العمالة المطلوبة', 'Staff needed'), '', grid([{ k: 'job_title_id', l: _('المهنة', 'Role'), list: jobs }, { k: 'number_of_workers_required', l: _('العدد المطلوب', 'Number needed'), num: 1 }, { k: 'visa_number', l: _('رقم التأشيرة', 'Visa number'), num: 1, wide: 1 }, { k: 'other_requirement', l: _('متطلبات أخرى', 'Other requirements'), type: 'area', req: 0, wide: 1, ph: _('ساعات العمل، مكان السكن، الخبرة', 'Working hours, housing, experience') }])]] });
  return { 'by-name.html': byName, 'renew.html': renew, 'professional.html': pro };
}
