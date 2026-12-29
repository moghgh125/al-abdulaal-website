// SAMPLE DATA for the CV pages. The office system replaces it later; ids and field names are the ones that system uses.
// No real person, price or salary is here: every amount shows "to be added".
// Photos: file, width, height, centre of the face (part of the width), top of the head (part of the height), and "cut" for a cut-out without background.
export const PH = {
  maid: ['hero-housekeeper.webp', 928, 1152, .5, .275], nanny: ['hero-nanny.webp', 928, 1152, .566, .19], tray: ['service-rental.webp', 928, 1152, .51, .17], calm: ['service-transfer.webp', 928, 1152, .506, .235],
  driver: ['hero-driver.webp', 1152, 928, .635, .135], cook: ['people/cook-et.webp', 928, 1152, .505, .195], care: ['people/caregiver-id.webp', 928, 1152, .5, .185],
  arrive: ['hero-arrival.webp', 700, 869, .5, .2], door: ['step-3.webp', 1114, 1152, .5, .28], docs: ['step-1.webp', 1264, 998, .5, .32], choose: ['step-2.webp', 1264, 998, .56, .34], home: ['service-recruitment.webp', 1264, 848, .34, .44], family: ['hero-family.webp', 1152, 928, .44, .33], villa: ['contact-villa.webp', 1264, 848, .5, .2], office: ['about-office.webp', 1264, 848, .5, .2],
  advisor: ['faq-advisor-cut.webp', 414, 652, .47, 0, 'cut'], cph: ['people/worker-ph.webp', 503, 949, .27, 0, 'cut'], ctowel: ['people/worker-ph-towels.webp', 408, 850, .38, 0, 'cut'], cbd: ['people/worker-bd.webp', 422, 954, .5, 0, 'cut'], cet: ['people/worker-et.webp', 301, 877, .49, 0, 'cut'], cid: ['people/worker-id.webp', 471, 938, .61, 0, 'cut'],
};

export const NATIONS = { 174: ['ph', 'الفلبين', 'Philippines'], 302: ['id', 'إندونيسيا', 'Indonesia'], 300: ['et', 'إثيوبيا', 'Ethiopia'], 18: ['bd', 'بنغلاديش', 'Bangladesh'] };
export const JOBS = { 1: ['عاملة منزلية', 'Housekeeper'], 2: ['مربية أطفال', 'Nanny'], 5: ['سائق خاص', 'Private driver'], 6: ['طباخة منزلية', 'Home cook'], 7: ['عامل منزلي', 'House worker'], 9: ['مرافقة كبار السن', 'Caregiver for the elderly'] };

const S = {
  clean: ['التنظيف', 'Cleaning'], iron: ['الكوي', 'Ironing'], wash: ['الغسيل', 'Laundry'], kids: ['رعاية الأطفال', 'Childcare'], babies: ['رعاية الرضّع', 'Infant care'], play: ['اللعب والأنشطة', 'Play and activities'], guests: ['تجهيز الضيافة', 'Preparing for guests'], cook: ['الطبخ العربي', 'Arabic cooking'], kitchen: ['ترتيب المطبخ', 'Kitchen organisation'],
  drive: ['قيادة السيارات العائلية', 'Driving family cars'], school: ['توصيل المدارس', 'School runs'], car: ['العناية بالسيارة', 'Car care'], old: ['مرافقة كبار السن', 'Elderly companionship'], food: ['إعداد الوجبات', 'Preparing meals'], yard: ['تنظيف الأحواش', 'Yard cleaning'], fix: ['صيانة بسيطة', 'Small repairs'] };
const f = { m: ['مسلمة', 'Muslim'], mm: ['مسلم', 'Muslim'], n: ['غير مسلمة', 'Non-Muslim'] };
const st = { s: ['عزباء', 'Single'], sm: ['أعزب', 'Single'], w: ['متزوجة', 'Married'], wm: ['متزوج', 'Married'] };
const ed = { hi: ['ثانوي', 'Secondary school'], mid: ['متوسط', 'Middle school'], dip: ['دبلوم', 'Diploma'] };
const at = { sa: ['السعودية', 'Saudi Arabia'], ph: ['الفلبين', 'Philippines'], id: ['إندونيسيا', 'Indonesia'], bd: ['بنغلاديش', 'Bangladesh'] };
const yr = { 2: ['سنتان', '2 years'], 3: ['ثلاث سنوات', '3 years'], 4: ['أربع سنوات', '4 years'], 6: ['ست سنوات', '6 years'] };

export const WORKERS = [
  { id: 1, name: ['ماريا', 'Maria'], nation: 174, job: 1, age: 29, exp: 1, faith: f.n, status: st.s, kids: 0, tall: 160, kg: 55, edu: ed.hi, types: ['estqdam', 'egar'], skills: [S.clean, S.iron, S.wash, S.kids], past: [[at.sa, 1, yr[2]]], pic: 'maid' },
  { id: 2, name: ['سيتي', 'Siti'], nation: 302, job: 2, age: 31, exp: 1, faith: f.m, status: st.w, kids: 1, tall: 158, kg: 54, edu: ed.dip, types: ['estqdam', 'transfer'], skills: [S.kids, S.babies, S.play], past: [[at.sa, 2, yr[4]]], pic: 'nanny' },
  { id: 3, name: ['كمال', 'Kamal'], nation: 18, job: 5, age: 38, exp: 1, faith: f.mm, status: st.wm, kids: 2, tall: 174, kg: 76, edu: ed.hi, types: ['estqdam', 'transfer'], skills: [S.drive, S.school, S.car], past: [[at.sa, 5, yr[6]]], pic: 'driver' },
  { id: 4, name: ['سلام', 'Selam'], nation: 300, job: 6, age: 40, exp: 1, faith: f.n, status: st.w, kids: 2, tall: 166, kg: 63, edu: ed.hi, types: ['estqdam', 'egar', 'transfer'], skills: [S.cook, S.guests, S.kitchen], past: [[at.sa, 6, yr[3]]], pic: 'cook' },
  { id: 5, name: ['رحيمة', 'Rahima'], nation: 18, job: 1, age: 33, exp: 1, faith: f.m, status: st.w, kids: 1, tall: 161, kg: 58, edu: ed.mid, types: ['estqdam', 'egar'], skills: [S.clean, S.wash, S.guests], past: [[at.bd, 1, yr[2]]], pic: 'tray' },
  { id: 6, name: ['هانا', 'Hana'], nation: 300, job: 1, age: 26, exp: 0, faith: f.m, status: st.s, kids: 0, tall: 165, kg: 57, edu: ed.hi, types: ['estqdam', 'transfer'], skills: [S.clean, S.wash, S.babies], past: [], pic: 'calm' },
  { id: 7, name: ['ديوي', 'Dewi'], nation: 302, job: 9, age: 42, exp: 1, faith: f.m, status: st.w, kids: 2, tall: 157, kg: 60, edu: ed.dip, types: ['estqdam', 'egar'], skills: [S.old, S.food, S.clean], past: [[at.id, 9, yr[4]]], pic: 'care' },
  { id: 8, name: ['رفيق', 'Rafiq'], nation: 18, job: 7, age: 30, exp: 0, faith: f.mm, status: st.sm, kids: 0, tall: 172, kg: 70, edu: ed.mid, types: ['estqdam'], skills: [S.yard, S.fix, S.guests], past: [], pic: null }]; // no photo on purpose: shows how a CV looks before its photo arrives

export const TYPES = {
  estqdam: { name: ['استقدام عمالة', 'Recruitment'], h: [['اختر من', 'يناسب بيتك'], ['Choose who', 'suits your home']], p: ['تصفّح السير الذاتية، وحدّد المهنة والجنسية والخبرة، ثم اطلب السيرة المناسبة لأسرتك.', 'Browse the CVs, set the role, nationality and experience, then request the one that suits your family.'], cost: ['تكلفة الاستقدام', 'Recruitment cost'], act: ['اطلب الاستقدام', 'Request recruitment'], pic: 'cph', tone: 'teal' },
  egar: { name: ['تأجير شهري', 'Monthly hire'], h: [['عاملة في بيتك', 'بعقد شهري'], ['Help at home', 'by the month']], p: ['اختر العاملة، ثم المدة والعنوان، وأكّد طلبك في ثلاث خطوات.', 'Choose the housekeeper, then the period and address, and confirm in three steps.'], cost: ['تكلفة الشهر', 'Cost per month'], act: ['احجز بعقد شهري', 'Book by the month'], pic: 'cbd', tone: 'slate' },
  transfer: { name: ['نقل خدمات', 'Service transfer'], h: [['عمالة في المملكة', 'جاهزة للنقل'], ['Already here,', 'ready to transfer']], p: ['اختر من السير المتاحة لنقل الخدمات، ونتابع معك الإجراءات والمستندات.', 'Choose from the CVs open to transfer, and we follow the steps and documents with you.'], cost: ['تكلفة نقل الخدمات', 'Transfer cost'], act: ['اطلب نقل الخدمات', 'Request a transfer'], pic: 'cet', tone: 'ink' } };
