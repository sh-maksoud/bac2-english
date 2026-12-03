const p = (en, ar) => ({ en, ar })

export const EXAM_TIPS = [
  {
    type: 'list', title: 'JRE: Justify – Reason – Evidence', titleAr: 'إزاي تجاوب أي سؤال JRE (أهم سؤال في المنهج)', items: [
      p('1. Claim (Justify): answer the question directly with your position. – I strongly believe that… / To a great extent,…', 'ابدأ برأي واضح يجاوب السؤال. لو السؤال "To what extent" قول: to a great extent / to some extent / only partly.'),
      p('2. Reason: explain WHY. – This is because…', 'اشرح السبب بجملة.'),
      p('3. Evidence: quote or paraphrase the text. – According to the text, … / The writer states that “…”.', 'هات دليل من النص (رقم – دراسة – جملة بين علامتي تنصيص).'),
      p('4. Explanation / link: This shows that… / Therefore,…', 'اربط الدليل برأيك.'),
      p('Optional – counter-argument: However, some people argue that…; nevertheless,…', 'لو عايز درجة أعلى اذكر الرأي المعارض وردّ عليه.'),
    ],
  },
  {
    type: 'list', title: 'True / False / Not Given', titleAr: 'تريكات صح وخطأ وغير مذكور', items: [
      p('TRUE = the text says the same idea (maybe in different words).', 'صح = النص بيقول نفس المعنى حتى لو بكلمات مختلفة.'),
      p('FALSE = the text says the opposite.', 'خطأ = النص بيقول عكس الكلام.'),
      p('NOT GIVEN = the text does not give this information (e.g. no reason, no number, no comparison).', 'غير مذكور = المعلومة مش موجودة أصلًا (سبب – رقم – مقارنة – منع…). مثال الكرنك: ذكر الوقت ولم يذكر السبب → NG.'),
      p('Watch absolute words in the statement: only, all, always, never, completely, no role → usually FALSE.', 'الكلمات المطلقة في العبارة غالبًا بتخليها False لأن نصوص الكتاب متوازنة.'),
      p('For NG, write what the text would need to say to decide T or F.', 'في NG اكتب الجملة اللي كان لازم النص يقولها علشان تحكم.'),
    ],
  },
  {
    type: 'list', title: 'Vocabulary in context (MCQ)', titleAr: 'أسئلة "What does … mean in this context?"', items: [
      p('Read the whole sentence, not just the word.', 'اقرأ الجملة كلها.'),
      p('Replace the word with each option and check which one keeps the meaning.', 'جرّب تحط كل اختيار مكان الكلمة.'),
      p('“Antonymous meaning” = the opposite (mindful ↔ careless). “Closest in meaning” = synonym (fragile ≈ delicate).', 'Antonym = عكس / Closest in meaning = مرادف.'),
    ],
  },
  {
    type: 'table', title: 'Writing types in the book – what the examiner wants', head: ['Type', 'Must include'],
    rows: [
      ['Analytical paragraph (U1)', 'Claim → Reason → Evidence from the text → Explanation → Concluding sentence'],
      ['Opinion paragraph (U2)', 'Opinion → Reason → Example/Evidence → Conclusion (restate). I believe that… / In my opinion…'],
      ['Diary entry (U2)', 'Date + Dear Diary + events in narrative tenses + feelings + simile + reflection + memorable last line'],
      ['Discursive paragraph / essay (U3)', 'Topic sentence → one view → opposite view with concession clauses → balanced opinion → conclusion'],
      ['News report (U3)', 'Headline → Lead (what/where/when) → Details (who/why) → Background → Closing; passive voice'],
      ['Opinion article (U4)', 'Catchy headline → intro with opinion → 2 body paragraphs → concession → conclusion'],
      ['Review (U4)', 'Introduction → Positives → Negatives → Conclusion + recommendation (who for and why)'],
      ['Argumentative paragraph (U5)', 'Clear claim → 2–3 reasons with cause-and-effect → concession + refutation → restated conclusion'],
      ['Informational leaflet (U5)', 'Eye-catching headline, subheadings, bullet points, call to action, friendly tone, modals'],
    ],
    ar: 'كل مواضيع الكتابة المطلوبة (150–180 كلمة) ليها نموذج إجابة كامل بالترجمة داخل الدرس الخاص بيها.',
  },
  {
    type: 'tip', titleAr: '💡 تريكات عامة للامتحان', items: [
      'عدّ كلماتك: المطلوب 150–180 كلمة. أقل بكتير = خصم، وأكتر بكتير = وقت ضايع.',
      'استخدم كلمات الدرس نفسها في الكتابة (well-being, resilience, media literacy, loss aversion…) – بتبيّن إنك فاهم المنهج.',
      'في أي سؤال رأي استخدم لغة حذرة (may, might, some research suggests) بدل الكلام المطلق.',
      'اربط الأفكار بأدوات ربط: Firstly, Furthermore, However, As a result, In conclusion.',
      'في الاستماع: اقرأ الأسئلة قبل التسجيل، وركّز على الأرقام والأسماء والكلمات بعد however/but.',
      'راجع الجرامر من قسم "📘 الجرامر بالتفصيل"، وكل قاعدة فيها تدريبات بإجاباتها.',
    ],
  },
]
