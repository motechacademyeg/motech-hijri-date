# Mo Tech Hijri Date

Convert between the Hijri and Gregorian calendars in both directions, with the weekday and today's date in both.

**[Live demo](https://motechacademyeg.github.io/motech-hijri-date/)** — or download the repo and open `index.html`.

---

## The problem

"What's today in Hijri?" and "when is that appointment in Hijri?" come up constantly. Most converters online go one way only,
skip the weekday, or drown the page in ads.

This tool converts both ways, shows the weekday, and opens with today's date in both calendars.

## What it does

- **Gregorian → Hijri** and **Hijri → Gregorian**.
- **Weekday** for the resulting date.
- **Hijri month length** (29 or 30 days) for the date you are looking at.
- **Today's date** in both calendars on one panel.
- **Arabic numerals** in the display.

## Usage

1. Pick the direction from the tabs.
2. Enter the date (year/month/day).
3. Read the result below — it includes the weekday and the month length.

## Tests

```bash
node --test
```

15 tests on Node's built-in runner: reference dates (1 Jan 2000 = 24 Ramadan 1420, 1 Jan 1970 = 22 Shawwal 1389,
11 Mar 2024 = 1 Ramadan 1445, 1 Mar 2025 = 1 Ramadan 1446), weekdays for known dates, **a round trip across 20 years**
(Gregorian → Hijri → Gregorian returns the same day), the reverse round trip for Hijri, month length 29/30,
year length 354/355, Julian-day conversion, Arabic formatting, and date validation (including 29 February in a leap year).

## Project layout

```
index.html     UI
app.js         Wiring and rendering
hijri.js       Conversion: Julian day, Hijri, month names, validation
hijri.test.js  Tests
```

## Honest notes

- **The calculation is approximate**: it uses the arithmetic (tabular) calendar and can differ by **one day** from the official
  Umm al-Qura calendar or from local moon sighting. For religious dates (Ramadan, Eid, Hajj) follow the official authority in your country.
- **No Coptic or Persian calendar**, and no event/holiday calculation.
- **Uses your device's date** for "today".

## License

MIT.

## Contributing

Issues are welcome. Run `node --test` before a pull request.

**All tools in one place:** [Mo Tech tools hub](https://motechacademyeg.github.io/motech-tools/)

---

Part of the [Mo Tech tools program](https://github.com/motechacademyeg) — free, open-source tools for Arabic content.

**العربية:** [README.md](README.md)
