import {
  formatGregorian,
  formatHijri,
  formatIso,
  GREGORIAN_MONTHS,
  gregorianToHijri,
  HIJRI_MONTHS,
  hijriMonthLength,
  hijriToGregorian,
  isValidGregorian,
  isValidHijri,
  todayParts,
  toArabicDigits,
  weekdayName,
} from './hijri.js';

const $ = (id) => document.getElementById(id);
let mode = 'g2h';

for (const [index, name] of GREGORIAN_MONTHS.entries()) {
  const option = document.createElement('option');
  option.value = String(index + 1);
  option.textContent = name;
  if (index + 1 === 12) option.selected = true;
  $('g-month').append(option);
}

for (const [index, name] of HIJRI_MONTHS.entries()) {
  const option = document.createElement('option');
  option.value = String(index + 1);
  option.textContent = name;
  if (index + 1 === 7) option.selected = true;
  $('h-month').append(option);
}

$('tabs').addEventListener('click', (event) => {
  const button = event.target.closest('.tab');
  if (!button) return;
  mode = button.dataset.mode;
  for (const tab of document.querySelectorAll('.tab')) {
    tab.setAttribute('aria-selected', String(tab === button));
  }
  for (const panel of document.querySelectorAll('[data-panel]')) {
    panel.hidden = panel.dataset.panel !== mode;
  }
  render();
});

function render() {
  const errorBox = $('error');
  errorBox.hidden = true;
  errorBox.textContent = '';

  if (mode === 'g2h') {
    const year = Number($('g-year').value);
    const month = Number($('g-month').value);
    const day = Number($('g-day').value);
    if (!isValidGregorian(year, month, day)) {
      errorBox.hidden = false;
      errorBox.textContent = 'التاريخ الميلادي مش صحيح (شوف الشهر واليوم).';
      $('out-main').textContent = '—';
      $('out-sub').textContent = '—';
      return;
    }
    const hijri = gregorianToHijri(year, month, day);
    const monthDays = hijriMonthLength(hijri.year, hijri.month);
    $('out-label').textContent = 'التاريخ الهجري';
    $('out-main').textContent = formatHijri(hijri);
    $('out-sub').textContent =
      `${weekdayName(year, month, day)} · ${formatGregorian({ year, month, day })} · الشهر ${monthDays} يوم · ${formatIso(hijri)}`;
  } else {
    const year = Number($('h-year').value);
    const month = Number($('h-month').value);
    const day = Number($('h-day').value);
    if (!isValidHijri(year, month, day)) {
      errorBox.hidden = false;
      errorBox.textContent = 'التاريخ الهجري مش صحيح — اليوم من ١ لـ٣٠ والشهر من ١ لـ١٢.';
      $('out-main').textContent = '—';
      $('out-sub').textContent = '—';
      return;
    }
    const gregorian = hijriToGregorian(year, month, day);
    $('out-label').textContent = 'التاريخ الميلادي';
    $('out-main').textContent = formatGregorian(gregorian);
    $('out-sub').textContent =
      `${weekdayName(gregorian.year, gregorian.month, gregorian.day)} · ${formatHijri({ year, month, day })} · ${formatIso(gregorian)}`;
  }
}

for (const id of ['g-year', 'g-month', 'g-day', 'h-year', 'h-month', 'h-day']) {
  $(id).addEventListener('input', render);
  $(id).addEventListener('change', render);
}

const now = todayParts();
const hijriToday = gregorianToHijri(now.year, now.month, now.day);
const today = $('today');
for (const [label, value] of [
  ['اليوم', weekdayName(now.year, now.month, now.day)],
  ['ميلادي', formatGregorian(now)],
  ['هجري', formatHijri(hijriToday)],
  ['السنة الهجرية', `${toArabicDigits(hijriToday.year)} هـ`],
]) {
  const line = document.createElement('div');
  line.className = 'line';
  const first = document.createElement('span');
  first.textContent = label;
  const second = document.createElement('span');
  second.textContent = value;
  line.append(first, second);
  today.append(line);
}

$('g-year').value = String(now.year);
$('g-month').value = String(now.month);
$('g-day').value = String(now.day);
$('h-year').value = String(hijriToday.year);
$('h-month').value = String(hijriToday.month);
$('h-day').value = String(hijriToday.day);

render();
