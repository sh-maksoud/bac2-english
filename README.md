# English – 2nd Year Egyptian Baccalaureate

موقع مذاكرة منهج اللغة الإنجليزية – الصف الثاني الثانوي البكالوريا (كتاب الوزارة – الجزء الأول).

## التشغيل على الجهاز

```bash
npm install
npm run dev
```

## البناء والرفع على Vercel

```bash
npm run build
```

أو ارفعي الفولدر على GitHub واربطيه بـ Vercel (Framework: Vite – Build: `npm run build` – Output: `dist`).

## مكان المحتوى

| الملف | المحتوى |
|---|---|
| `src/data/units/unit1.js` … `unit5.js` | الوحدات والدروس: النصوص بالترجمة، الأسئلة بإجاباتها، الكلمات، نماذج الكتابة |
| `src/data/grammar.js` | شرح القواعد بالتفصيل + تدريبات محلولة |
| `src/data/reviews.js` | Consolidation Review A و B محلولين |
| `src/data/tips.js` | تريكات الامتحان |
| `src/data/dict.js` | قاموس الضغط على الكلمة (وكلمات كل درس بتتضاف له تلقائيًا) |
| `src/App.jsx` | الصفحات وقسم المعاصر ورابط موقع القصة |

## إضافة نصوص الاستماع

ابحثي في ملفات الوحدات عن `type: 'listening'` وضيفي `a:` (الإجابة) و`aAr:` (الترجمة) لكل سؤال.
