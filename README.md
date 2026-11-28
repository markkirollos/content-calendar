# مولّد تقويم المحتوى (Content Calendar Generator)

**النسخة الشغالة أونلاين:** [markkirollos.github.io/content-calendar](https://markkirollos.github.io/content-calendar/) — نفس الأداة في المتصفح من غير تنزيل.


أداة بتعملك خطة بوستات لشهر كامل بالتواريخ: كل بوست له **منصة، فورمات، عمود محتوى، وفكرة جاهزة** — وتنزّلها CSV تفتحها في Excel أو Google Sheets أو تطبعها PDF.

- 6 أعمدة محتوى بتوازن تلقائي: تعليمي / بيع / تفاعل / إثبات وثقة / كواليس / ترند — ومن غير بوستين بيع ورا بعض.
- 10 نيتشات، كل واحد له بذور أفكار عربية خاصة بيه.
- أيام النشر بتتوزع على الأسبوع حسب عدد البوستات اللي تختاره.
- شغالة **أوفلاين 100%** — مفيش سيرفر ولا حسابات ولا API مدفوع.

![الأداة شغالة](screenshots/app.png)

## طريقة التشغيل (من غير أي برامج)

**الخطوة 1:** فك ضغط الفولدر وافتحه.

![الخطوة 1](guide/step1.png)

**الخطوة 2:** دبل كليك على `index.html`. (أو `start-windows.bat` لو ويندوز، `start-mac.command` لو ماك.)

![الخطوة 2](guide/step2.png)

**الخطوة 3:** اختار الشهر والنيتش والمنصات وعدد البوستات، واضغط «ولّد التقويم» — أو «جرّب مثال جاهز».

![الخطوة 3](guide/step3.png)

> مفيش أي أوامر ولا تيرمنال. لو ويندوز سألك عن فتح الملف، اختار المتصفح.

## مثال فعلي

مدخلات المثال في [`sample/sample-brief.json`](sample/sample-brief.json) والناتج الحقيقي (تقويم ديسمبر 2026 — 18 بوست) في [`demo-output/content-calendar-2026-12.csv`](demo-output/content-calendar-2026-12.csv).

## إزاي بتفكر؟

- دورة ثابتة للأعمدة (تعليمي → تفاعل → بيع → إثبات → كواليس → تعليمي → ترند…) بتمنع البيع المتكرر وتخلط الأنواع.
- بذور أفكار لكل نيتش في `cal-data.js` + قوالب أفكار لكل عمود — **ضيف بذورك وقوالبك براحتك**.
- الفورمات بيتقيد باللي المنصة بتدعمه (مش هتلاقي كاروسيل على تيك توك).
- «ترتيب تاني» بيطلع توزيع جديد بنفس الإعدادات.

## حدود الأمانة

- الأفكار عناوين تبدأ منها، مش سكريبتات كاملة — كل فكرة محتاجة شغلها الكرييتيف منك.
- الأداة مش مربوطة بجدولة نشر فعلية؛ الـ CSV للتخطيط والمتابعة.
- مفيش مناسبات محلية محسوبة أوتوماتيك (رمضان، أعياد…) — عمود «ترند ومناسبات» بيسيبلك مكانها وتظبطها بإيدك.

## للمطورين (اختياري)

إعادة توليد ملف الديمو: `node dev/generate-demo.js`.

## الرخصة

MIT — انظر [LICENSE](LICENSE).

---

# Content Calendar Generator (English)

Builds a full month of dated posts: each post gets a **platform, format, content pillar and a ready idea** — exportable to CSV for Excel/Google Sheets or printable to PDF.

- 6 balanced pillars (educational / sales / engagement / proof / behind-the-scenes / trend), never two sales posts in a row.
- 10 niches with their own Arabic idea seeds.
- Posting days spread across the week based on your frequency.
- **Fully offline** — no server, no accounts, no paid API.

## Run it (no setup)

1. Unzip the folder.
2. Double-click `index.html` (or `start-windows.bat` / `start-mac.command`).
3. Pick month, niche, platforms and frequency, hit «ولّد التقويم» — or run the ready sample.

Sample input: [`sample/sample-brief.json`](sample/sample-brief.json) · actual output: [`demo-output/content-calendar-2026-12.csv`](demo-output/content-calendar-2026-12.csv).

## Honest limits

- Ideas are starting titles, not full scripts.
- Not connected to any scheduler; the CSV is for planning and tracking.
- Local occasions (Ramadan, holidays) are not auto-computed — the trend pillar leaves room for them.

## License

MIT — see [LICENSE](LICENSE).
