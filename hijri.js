/*
  تحويل التاريخ الهجري/الميلادي بالخوارزمية الحسابية (التقويم الجدولي).
  تقريبي: ممكن يفرق يوم عن تقويم أم القرى الرسمي. مش مرجع شرعي.
*/

export const HIJRI_MONTHS = [
  'محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة',
  'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة',
];

export const GREGORIAN_MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
];

export const WEEKDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

export function toArabicDigits(text) {
  return String(text ?? '').replace(/\d/g, (digit) => ARABIC_DIGITS[Number(digit)]);
}

/** يوم جوليان من تاريخ ميلادي (شهر ١-١٢). */
export function gregorianToJd(year, month, day) {
  let y = Number(year);
  let m = Number(month);
  const d = Number(day);
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524;
}

/** تاريخ ميلادي من يوم جوليان. */
export function jdToGregorian(jd) {
  const z = Math.floor(Number(jd)) + 0.5;
  let a = z;
  if (z >= 2299161) {
    const alpha = Math.floor((z - 1867216.25) / 36524.25);
    a = z + 1 + alpha - Math.floor(alpha / 4);
  }
  const b = a + 1524;
  const c = Math.floor((b - 122.1) / 365.25);
  const d = Math.floor(365.25 * c);
  const e = Math.floor((b - d) / 30.6001);
  const day = Math.floor(b - d - Math.floor(30.6001 * e));
  const month = e < 14 ? e - 1 : e - 13;
  const year = month > 2 ? c - 4716 : c - 4715;
  return { year, month, day };
}

export function gregorianToHijri(year, month, day) {
  const jd = gregorianToJd(year, month, day);
  let l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719)
    + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50)
    - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const m = Math.floor((24 * l) / 709);
  const d = l - Math.floor((709 * m) / 24);
  const y = 30 * n + j - 30;
  return { year: y, month: m, day: d };
}

export function hijriToGregorian(year, month, day) {
  const jd = Math.floor((11 * Number(year) + 3) / 30) + 354 * Number(year)
    + 30 * Number(month) - Math.floor((Number(month) - 1) / 2) + Number(day) + 1948440 - 385;
  return jdToGregorian(jd);
}

export function weekdayIndex(year, month, day) {
  const jd = gregorianToJd(year, month, day);
  return Math.floor((jd + 1.5) % 7);
}

export function weekdayName(year, month, day) {
  return WEEKDAYS[weekdayIndex(year, month, day)];
}

export function formatHijri({ year, month, day }, { arabicDigits = true } = {}) {
  const name = HIJRI_MONTHS[Math.min(Math.max(Number(month) - 1, 0), 11)];
  const text = `${Number(day)} ${name} ${Number(year)} هـ`;
  return arabicDigits ? toArabicDigits(text) : text;
}

export function formatGregorian({ year, month, day }, { arabicDigits = true } = {}) {
  const name = GREGORIAN_MONTHS[Math.min(Math.max(Number(month) - 1, 0), 11)];
  const text = `${Number(day)} ${name} ${Number(year)} م`;
  return arabicDigits ? toArabicDigits(text) : text;
}

export function formatIso({ year, month, day }) {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function isValidGregorian(year, month, day) {
  const y = Number(year);
  const m = Number(month);
  const d = Number(day);
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d)) return false;
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

export function isValidHijri(year, month, day) {
  const y = Number(year);
  const m = Number(month);
  const d = Number(day);
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d)) return false;
  if (y < 1 || m < 1 || m > 12 || d < 1 || d > 30) return false;
  const back = hijriToGregorian(y, m, d);
  const again = gregorianToHijri(back.year, back.month, back.day);
  return again.year === y && again.month === m && again.day === d;
}

/** عدد أيام الشهر الهجري (٢٩ أو ٣٠) حسب الخوارزمية. */
export function hijriMonthLength(year, month) {
  const start = hijriToGregorian(year, month, 1);
  const startJd = gregorianToJd(start.year, start.month, start.day);
  const nextMonth = month === 12 ? 1 : month + 1;
  const nextYear = month === 12 ? year + 1 : year;
  const end = hijriToGregorian(nextYear, nextMonth, 1);
  const endJd = gregorianToJd(end.year, end.month, end.day);
  return endJd - startJd;
}

export function todayParts(now = new Date()) {
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}
