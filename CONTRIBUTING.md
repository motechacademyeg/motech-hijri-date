# المساهمة · Contributing

- بلاغ: اكتب التاريخ الميلادي والهجري اللي ظهر والصح (مع مصدر لو ممكن).
- التحويل في `hijri.js`؛ أي تغيير لازم يبقى معاه اختبار رحلة ذهاب وعودة.
- أي تغيير في الخوارزمية لازم يتحقق على التواريخ المرجعية في الاختبارات قبل أي حاجة.
- شغّل `node --test` قبل أي Pull Request.
- مفيش مكتبات خارجية ولا خطوة بناء.

- Bug report: include the Gregorian and Hijri dates you got, and the correct ones (with a source if possible).
- Conversion lives in `hijri.js`; every change needs a round-trip test.
- Any change to the algorithm must pass the reference dates in the tests first.
- Run `node --test` before a pull request.
- No external dependencies, no build step.
