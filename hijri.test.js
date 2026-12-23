import test from 'node:test';
import assert from 'node:assert/strict';

import {
  formatGregorian,
  formatHijri,
  formatIso,
  gregorianToHijri,
  gregorianToJd,
  hijriMonthLength,
  hijriToGregorian,
  isValidGregorian,
  isValidHijri,
  jdToGregorian,
  toArabicDigits,
  weekdayName,
} from './hijri.js';

test('١ يناير ٢٠٠٠ = ٢٤ رمضان ١٤٢٠', () => {
  assert.deepEqual(gregorianToHijri(2000, 1, 1), { year: 1420, month: 9, day: 24 });
});

test('١ يناير ١٩٧٠ = ٢٢ شوال ١٣٨٩', () => {
  assert.deepEqual(gregorianToHijri(1970, 1, 1), { year: 1389, month: 10, day: 22 });
});

test('١١ مارس ٢٠٢٤ = ١ رمضان ١٤٤٥', () => {
  assert.deepEqual(gregorianToHijri(2024, 3, 11), { year: 1445, month: 9, day: 1 });
});

test('١ مارس ٢٠٢٥ = ١ رمضان ١٤٤٦', () => {
  assert.deepEqual(gregorianToHijri(2025, 3, 1), { year: 1446, month: 9, day: 1 });
});

test('أيام الأسبوع: تواريخ معروفة', () => {
  assert.equal(weekdayName(2000, 1, 1), 'السبت');
  assert.equal(weekdayName(1970, 1, 1), 'الخميس');
  assert.equal(weekdayName(2024, 3, 11), 'الاثنين');
  assert.equal(weekdayName(2025, 3, 1), 'السبت');
});

test('رحلة ذهاب وعودة على مدى ٢٠ سنة', () => {
  for (let year = 2010; year <= 2030; year += 1) {
    for (const month of [1, 4, 7, 10]) {
      for (const day of [1, 15, 28]) {
        const hijri = gregorianToHijri(year, month, day);
        const back = hijriToGregorian(hijri.year, hijri.month, hijri.day);
        assert.equal(formatIso(back), formatIso({ year, month, day }), `${year}-${month}-${day}`);
      }
    }
  }
});

test('رحلة عكسية: هجري → ميلادي → هجري', () => {
  for (let year = 1440; year <= 1450; year += 1) {
    for (const month of [1, 6, 12]) {
      const hijri = { year, month, day: 10 };
      const gregorian = hijriToGregorian(hijri.year, hijri.month, hijri.day);
      assert.deepEqual(gregorianToHijri(gregorian.year, gregorian.month, gregorian.day), hijri);
    }
  }
});

test('شهر هجري طوله ٢٩ أو ٣٠ بس', () => {
  for (let month = 1; month <= 12; month += 1) {
    const length = hijriMonthLength(1446, month);
    assert.ok(length === 29 || length === 30, `شهر ${month} طوله ${length}`);
  }
});

test('السنة الهجرية ٣٥٤ أو ٣٥٥ يوم', () => {
  const start = hijriToGregorian(1446, 1, 1);
  const end = hijriToGregorian(1447, 1, 1);
  const days = gregorianToJd(end.year, end.month, end.day) - gregorianToJd(start.year, start.month, start.day);
  assert.ok(days === 354 || days === 355, `طول السنة ${days}`);
});

test('اليوم اللي بعده بيزود يوم واحد في الهجري', () => {
  const first = gregorianToHijri(2026, 6, 1);
  const second = gregorianToHijri(2026, 6, 2);
  assert.ok(second.day === first.day + 1 || (second.day === 1 && second.month === first.month + 1));
});

test('تحويل جوليان بيرجع نفس التاريخ', () => {
  const jd = gregorianToJd(2026, 12, 23);
  assert.deepEqual(jdToGregorian(jd), { year: 2026, month: 12, day: 23 });
});

test('التنسيق العربي', () => {
  assert.equal(formatHijri({ year: 1448, month: 7, day: 13 }), '١٣ رجب ١٤٤٨ هـ');
  assert.equal(formatGregorian({ year: 2026, month: 12, day: 23 }), '٢٣ ديسمبر ٢٠٢٦ م');
  assert.equal(formatHijri({ year: 1448, month: 7, day: 13 }, { arabicDigits: false }), '13 رجب 1448 هـ');
});

test('toArabicDigits', () => {
  assert.equal(toArabicDigits('1448'), '١٤٤٨');
});

test('التحقق من التاريخ الميلادي', () => {
  assert.equal(isValidGregorian(2024, 2, 29), true);
  assert.equal(isValidGregorian(2023, 2, 29), false);
  assert.equal(isValidGregorian(2026, 13, 1), false);
  assert.equal(isValidGregorian(2026, 4, 31), false);
});

test('التحقق من التاريخ الهجري', () => {
  assert.equal(isValidHijri(1446, 9, 1), true);
  assert.equal(isValidHijri(1446, 13, 1), false);
  assert.equal(isValidHijri(1446, 1, 31), false);
});
