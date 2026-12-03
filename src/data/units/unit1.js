import { p, q, tf, v, LISTEN_NOTE } from './h.js'

export const unit1 = {
  id: 1,
  concept: 'Well-being',
  title: 'Living Well in a Complex World',
  titleAr: 'العيش بشكل جيد في عالم معقّد',
  color: '#2a9d8f',
  overview: [
    {
      type: 'text', title: 'Unit Overview', titleAr: 'نظرة عامة على الوحدة', numbered: false, paras: [
        p('This unit explores how the concept of “well-being” is shaped by personal choices, social influences, and cultural contexts. It focuses on how young people understand themselves while facing modern challenges such as lifestyle habits, social media, and mental health.',
          'تستكشف هذه الوحدة كيف يتشكّل مفهوم "الرفاهية/الصحة الجيدة" من خلال الاختيارات الشخصية والتأثيرات الاجتماعية والسياقات الثقافية. وتركز على كيف يفهم الشباب أنفسهم وهم يواجهون تحديات العصر مثل عادات نمط الحياة ووسائل التواصل الاجتماعي والصحة النفسية.'),
        p('You will examine how ideas of a “healthy” or “successful life” are influenced by media and society, and how these can create bias or unrealistic expectations. Through inquiry and discussion, you can develop the ability to question assumptions, evaluate evidence, and consider different perspectives.',
          'ستدرس كيف تتأثر أفكار "الحياة الصحية" أو "الحياة الناجحة" بالإعلام والمجتمع، وكيف يمكن أن يخلق ذلك تحيزًا أو توقعات غير واقعية. ومن خلال البحث والمناقشة، يمكنك تنمية القدرة على التشكيك في الافتراضات وتقييم الأدلة ومراعاة وجهات النظر المختلفة.'),
      ],
    },
    {
      type: 'list', title: 'Language – You will:', titleAr: 'اللغة والقواعد في الوحدة', items: [
        p('use participial phrases to present evidence.', 'استخدام العبارات الاسمية (‎-ing / -ed) لعرض الأدلة.'),
        p('use relative clauses to support arguments.', 'استخدام جمل الوصل (who / which / that) لدعم الحجج.'),
        p('use “If” conditionals.', 'استخدام جمل الشرط If.'),
        p('use hedging techniques in writing.', 'استخدام لغة التحوّط (الحذر) في الكتابة.'),
        p('use persuasive and evaluative language.', 'استخدام لغة الإقناع والتقييم.'),
        p('write analytical paragraphs using JRE.', 'كتابة فقرات تحليلية باستخدام JRE (برِّر – علِّل – دليل).'),
      ],
    },
    {
      type: 'qa', title: 'Inquiry Question: What does it mean to live well in a complex world?', titleAr: 'سؤال البحث – مع نماذج إجابات لأسئلة المخطط',
      note: 'المخطط في الكتاب يوضح عناصر الرفاهية: maintaining physical well-being – developing responsible habits – social connection – coping positively with stress.',
      items: [
        q('Explain', 'What message does the diagram give about balance?', 'ما الرسالة التي يقدمها المخطط عن التوازن؟',
          'The diagram shows that living well depends on balancing several elements together: looking after our physical health, developing responsible habits, keeping strong social connections and coping positively with stress. If one element is ignored, our overall well-being may suffer.',
          'يوضح المخطط أن العيش الجيد يعتمد على التوازن بين عدة عناصر معًا: الاهتمام بصحتنا الجسدية، وتنمية عادات مسؤولة، والحفاظ على علاقات اجتماعية قوية، والتعامل الإيجابي مع الضغوط. وإذا أهملنا عنصرًا منها فقد تتأثر رفاهيتنا ككل.'),
        q('Analyze', 'Which element in the diagram do you think has the greatest impact on overall well-being?', 'أي عنصر في المخطط تعتقد أن له التأثير الأكبر على الرفاهية ككل؟',
          'In my opinion, coping positively with stress has the greatest impact, because stress affects our sleep, our eating habits, our relationships and our performance at school. When we manage stress well, it becomes easier to keep the other elements in balance.',
          'في رأيي، التعامل الإيجابي مع الضغط له التأثير الأكبر، لأن الضغط يؤثر على نومنا وعاداتنا الغذائية وعلاقاتنا وأدائنا في المدرسة. وعندما نتحكم في الضغط جيدًا يصبح من الأسهل الحفاظ على توازن باقي العناصر.'),
        q('Evaluate', 'How far do you agree that all the elements in the diagram are equally important?', 'إلى أي مدى توافق على أن كل عناصر المخطط لها نفس الأهمية؟',
          'I partly agree. All the elements are connected, so each one matters. However, their importance may change from one person to another and from one stage of life to another; for example, a student before exams may need stress management more than anything else.',
          'أوافق جزئيًا. كل العناصر مترابطة، لذلك كل واحد منها مهم. لكن أهميتها قد تختلف من شخص لآخر ومن مرحلة عمرية لأخرى؛ فمثلًا الطالب قبل الامتحانات قد يحتاج إلى التحكم في الضغط أكثر من أي شيء آخر.'),
      ],
    },
  ],
  lessons: [
    /* ======================= 1.1 ======================= */
    {
      id: '1.1', section: 'Section A: Social Reflection', title: 'Social Media and Self-Image', titleAr: 'وسائل التواصل الاجتماعي وصورة الذات',
      blocks: [
        {
          type: 'text', title: 'What it means to see yourself through social media', titleAr: 'معنى أن ترى نفسك من خلال السوشيال ميديا', numbered: false, paras: [
            p('In today’s fast-changing world, social media plays a major role in shaping how teenagers think, feel, and see themselves. While it can inspire healthy habits and positive change, it can also create unrealistic expectations and pressure.',
              'في عالم اليوم سريع التغير، تلعب وسائل التواصل الاجتماعي دورًا كبيرًا في تشكيل طريقة تفكير المراهقين وشعورهم ورؤيتهم لأنفسهم. وبينما يمكن أن تلهم عادات صحية وتغييرًا إيجابيًا، يمكن أيضًا أن تخلق توقعات غير واقعية وضغطًا.'),
            p('Biased language is words that show a strong opinion and are not fair or neutral.', 'اللغة المتحيزة هي كلمات تُظهر رأيًا قويًا وليست عادلة أو محايدة.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion in pairs', titleAr: 'سؤال البحث والمناقشة – بإجابات نموذجية', items: [
            q('Explain', 'How does daily screen time on image-based apps directly affect a teenager’s self-esteem?', 'كيف يؤثر الوقت اليومي على تطبيقات الصور بشكل مباشر على تقدير المراهق لذاته؟',
              'Image-based apps show mostly perfect, edited pictures. The more time a teenager spends looking at them, the more he or she compares their real life with these “perfect” images, and this comparison can lower self-esteem and make them feel less successful or less attractive.',
              'تطبيقات الصور تعرض في الغالب صورًا مثالية ومعدّلة. وكلما قضى المراهق وقتًا أطول في مشاهدتها، زادت مقارنته لحياته الحقيقية بهذه الصور "المثالية"، وهذه المقارنة قد تقلل تقديره لذاته وتجعله يشعر أنه أقل نجاحًا أو جاذبية.'),
            q('Explain', 'What is social media bias?', 'ما هو التحيز في وسائل التواصل الاجتماعي؟',
              'Social media bias is presenting information in an unfair, one-sided way, for example by showing only the positive side of life, using strong emotional words, or giving opinions as if they were facts.',
              'التحيز في السوشيال ميديا هو عرض المعلومات بشكل غير عادل ومن جانب واحد، مثل عرض الجانب الإيجابي فقط من الحياة، أو استخدام كلمات عاطفية قوية، أو تقديم الآراء كأنها حقائق.'),
            q('Analyze', 'How can we identify bias in social media posts?', 'كيف نتعرف على التحيز في منشورات السوشيال ميديا؟',
              'We can look for absolute words (always, never, every, NO excuses), intensifiers (extremely, totally), emotional or evaluative adjectives (amazing, toxic), claims without evidence, and posts that show only one side of the story.',
              'نبحث عن الكلمات المطلقة (always, never, every, NO excuses)، والكلمات المقوية (extremely, totally)، والصفات العاطفية أو التقييمية (amazing, toxic)، والادعاءات بدون دليل، والمنشورات التي تعرض جانبًا واحدًا فقط من القصة.'),
            q('Evaluate', 'Do you think social media has more positive or negative effects on teenagers’ self-image? Why?', 'هل تعتقد أن للسوشيال ميديا تأثيرات إيجابية أم سلبية أكثر على صورة المراهقين عن أنفسهم؟ لماذا؟',
              'I believe its effects are more negative when it is used without awareness, because teenagers constantly compare themselves with edited “highlight reels”. However, when it is used mindfully, it can inspire healthy habits and positive change.',
              'أعتقد أن تأثيراتها السلبية أكثر عندما تُستخدم بدون وعي، لأن المراهقين يقارنون أنفسهم باستمرار بـ"أبرز اللقطات" المعدّلة. لكن عندما تُستخدم بوعي يمكنها أن تلهم عادات صحية وتغييرًا إيجابيًا.'),
          ],
        },
        {
          type: 'listening', title: 'Listening – The Impossible Standard: How Social Media is Reshaping the Way Teenagers See Themselves', note: LISTEN_NOTE, groups: [
            {
              title: 'A. Listen, then answer these questions.', titleAr: 'استمع ثم أجب', items: [
                { tag: 'Identify', q: 'According to the recording, how have social media platforms changed over the past decade?', qAr: 'وفقًا للتسجيل، كيف تغيرت منصات التواصل الاجتماعي خلال العقد الماضي؟', a: 'They have transformed from simple communication tools into carefully chosen (curated) stages where individuals perform carefully edited versions of their lives.', aAr: 'تحولت من أدوات تواصل بسيطة إلى مسارح مختارة بعناية يقدّم عليها الأفراد نسخًا معدّلة بعناية من حياتهم.' },
                { tag: 'Identify', q: 'What percentage of teenagers who spend more than three hours a day on image-based social media platforms report symptoms of low self-esteem?', qAr: 'ما نسبة المراهقين الذين يقضون أكثر من 3 ساعات يوميًا على منصات الصور ويبلغون عن أعراض انخفاض تقدير الذات؟', a: 'They are twice as likely to report symptoms of low self-esteem and body dissatisfaction compared to those who use social media for less than one hour a day (APA research, 2023).', aAr: 'هم أكثر عرضة بمرتين (الضعف) للإبلاغ عن أعراض انخفاض تقدير الذات وعدم الرضا عن الجسم مقارنة بمن يستخدمون السوشيال ميديا أقل من ساعة يوميًا (أبحاث الجمعية الأمريكية لعلم النفس 2023).' },
                { tag: 'Identify', q: 'What term do psychologists use to describe the selective posting of perfect moments?', qAr: 'ما المصطلح الذي يستخدمه علماء النفس لوصف النشر الانتقائي للحظات المثالية؟', a: 'The “highlight reel effect”.', aAr: 'تأثير "أبرز اللقطات" (highlight reel effect).' },
              ],
            },
            {
              title: 'B. Listen again. Complete the statements below.', titleAr: 'استمع مرة أخرى وأكمل', items: [
                { q: '1. Social media platforms have become highly ……… stages where individuals perform constructed versions of their lives.', qAr: 'أصبحت منصات التواصل مسارح ……… للغاية يقدم فيها الأفراد نسخًا مصطنعة من حياتهم.', a: 'curated (carefully chosen)', aAr: 'curated = مختارة / منسّقة بعناية – التسجيل يقول: carefully chosen stages.' },
                { q: '2. The gap between ordinary people and celebrities is ……… on social media compared to traditional media.', qAr: 'الفجوة بين الناس العاديين والمشاهير ……… على السوشيال ميديا مقارنة بالإعلام التقليدي.', a: 'hidden (completely) – in traditional media the gap is obvious, but social media has hidden it.', aAr: 'مخفية تمامًا – في الإعلام التقليدي الفجوة واضحة، لكن السوشيال ميديا أخفتها.' },
                { q: '3. Viewers instinctively treat the “highlight reel” as a ……… and accurate picture of reality.', qAr: 'يتعامل المشاهدون غريزيًا مع "أبرز اللقطات" على أنها صورة ……… ودقيقة للواقع.', a: 'complete', aAr: 'كاملة.' },
                { q: '4. The recording emphasizes that ……… is an essential skill for protecting mental health in the digital age.', qAr: 'يؤكد التسجيل أن ……… مهارة أساسية لحماية الصحة النفسية في العصر الرقمي.', a: 'media literacy', aAr: 'الوعي (التربية) الإعلامية – media literacy.' },
              ],
            },
            {
              title: 'C. Listen for a third time. Answer in full sentences.', titleAr: 'استمع للمرة الثالثة وأجب بجمل كاملة', items: [
                { tag: 'Analyze', q: 'Why does the recording describe social media as “highly curated stages”? What does this imply about what we see online?', qAr: 'لماذا يصف التسجيل السوشيال ميديا بأنها "مسارح منسّقة بعناية"؟ وماذا يعني ذلك بالنسبة لما نراه على الإنترنت؟', a: 'Because people “perform carefully edited versions of their lives” on it, like actors on a stage. This implies that what we see online is not real life but a selective, strategically timed part of reality.', aAr: 'لأن الناس "يقدّمون نسخًا معدّلة بعناية من حياتهم" عليها كأنهم ممثلون على مسرح. وهذا يعني أن ما نراه على الإنترنت ليس الحياة الحقيقية بل جزء انتقائي من الواقع مختار توقيته بعناية.' },
                { tag: 'Analyze', q: 'According to the recording, why is social comparison more dangerous on social media than in traditional media?', qAr: 'وفقًا للتسجيل، لماذا تكون المقارنة الاجتماعية أخطر على السوشيال ميديا منها في الإعلام التقليدي؟', a: 'In traditional media the gap between ordinary people and celebrities is obvious, but social media has hidden this gap completely. Teenagers now compare themselves not only to distant celebrities but to classmates, acquaintances and influencers who present their lives as effortlessly perfect.', aAr: 'في الإعلام التقليدي الفجوة بين الناس العاديين والمشاهير واضحة، لكن السوشيال ميديا أخفتها تمامًا؛ فأصبح المراهقون يقارنون أنفسهم ليس بالمشاهير البعيدين فقط بل بزملاء الفصل والمعارف والمؤثرين الذين يظهرون حياتهم مثالية بلا مجهود.' },
                { tag: 'Evaluate', q: 'The recording states that teenagers are “twice as likely” to report symptoms of low self-esteem. How convincing is this statistic? What additional information would you need?', qAr: 'يذكر التسجيل أن المراهقين "أكثر عرضة بمرتين" للإبلاغ عن أعراض انخفاض تقدير الذات. ما مدى إقناع هذه الإحصائية؟ وما المعلومات الإضافية التي تحتاجها؟', a: 'It is fairly convincing because it comes from a respected source (the American Psychological Association, 2023) and compares two clear groups (more than three hours vs. less than one hour a day). However, I would need more information: how many teenagers were studied, where they lived, and whether the study proves that social media causes low self-esteem or only shows a link between them.', aAr: 'مقنعة إلى حد كبير لأنها من مصدر موثوق (الجمعية الأمريكية لعلم النفس 2023) وتقارن مجموعتين واضحتين (أكثر من 3 ساعات مقابل أقل من ساعة). لكن أحتاج معلومات أكثر: عدد المراهقين في الدراسة، ومكانهم، وهل الدراسة تثبت أن السوشيال ميديا تسبب انخفاض تقدير الذات أم تُظهر علاقة بينهما فقط.' },
                { tag: 'Analyze', q: 'Why does the recording end with a discussion of media literacy? What message is the speaker trying to convey?', qAr: 'لماذا ينتهي التسجيل بالحديث عن الوعي الإعلامي؟ وما الرسالة التي يحاول المتحدث إيصالها؟', a: 'Because the speaker has shown that what we see online is only a “highlight reel”, not a complete and accurate picture. The message is that teenagers cannot avoid social media completely, so they need media literacy — the skill of questioning and analysing what they see — to protect their self-esteem and mental health.', aAr: 'لأن المتحدث أوضح أن ما نراه على الإنترنت مجرد "أبرز لقطات" وليس صورة كاملة ودقيقة. والرسالة أن المراهقين لا يستطيعون تجنب السوشيال ميديا تمامًا، لذلك يحتاجون الوعي الإعلامي — مهارة التساؤل وتحليل ما يرونه — لحماية تقديرهم لذاتهم وصحتهم النفسية.' },
              ],
            },
          ],
        },
        {
          type: 'table', title: 'Language in Context: Media Analysis – Original (Biased) vs Revised (Neutral + Hedging)', titleAr: 'تحويل الجملة المتحيزة إلى جملة محايدة',
          head: ['Original (Biased)', 'Revised (Neutral + Hedging)'],
          rows: [
            ['Everyone knows exercise is essential.', 'Many studies suggest that regular exercise plays an important role in maintaining health.'],
            ['Social media makes all teenagers aggressive.', 'Some research implies that certain types of social media content could influence aggressive behavior.'],
            ['Social media destroys teenagers’ confidence.', 'Research indicates that excessive social media use may negatively affect some teenagers’ self-esteem.'],
            ['All teenagers believe everything they read online.', 'Some teenagers might accept online information without critical evaluation.'],
            ['Social media is completely dangerous and should be banned for teenagers.', 'Social media presents certain risks that may warrant guidelines for teenagers.'],
          ],
          ar: 'لاحظ: الجملة المتحيزة فيها كلمات مطلقة (everyone – all – completely – destroys). والجملة المحايدة بتستخدم: Many studies suggest / Some research implies / may / might / could / some / certain.',
        },
        { type: 'grammar', ref: 'hedging' },
        {
          type: 'qa', title: 'Interactive Exercise A: Rewrite the biased sentences using neutral and hedging language', titleAr: 'أعد كتابة الجمل المتحيزة بلغة محايدة وحذرة', items: [
            q('Rewrite', '“Social media completely controls the way young people think.”', '"السوشيال ميديا تتحكم تمامًا في طريقة تفكير الشباب."',
              'Research suggests that social media may influence the way some young people think.',
              'تشير الأبحاث إلى أن السوشيال ميديا قد تؤثر على طريقة تفكير بعض الشباب.'),
            q('Rewrite', '“Teenagers waste all their time on social media.”', '"المراهقون يضيعون كل وقتهم على السوشيال ميديا."',
              'Many teenagers might spend a large amount of their free time on social media.',
              'قد يقضي كثير من المراهقين جزءًا كبيرًا من وقت فراغهم على السوشيال ميديا.'),
            q('Rewrite', '“Social media is the worst thing that ever happened to young people.”', '"السوشيال ميديا أسوأ شيء حدث للشباب على الإطلاق."',
              'Social media can have some negative effects on young people, although it may also offer certain benefits.',
              'يمكن أن يكون للسوشيال ميديا بعض التأثيرات السلبية على الشباب، رغم أنها قد تقدم أيضًا بعض الفوائد.'),
          ],
        },
        {
          type: 'text', title: 'Social Media Post for Analysis', titleAr: 'منشور للتحليل', numbered: false, paras: [
            p('“I woke up at 5 am, went on a 10-km run, prepared an amazing green smoothie, and still had time for a full skincare routine. If you’re not living like this, you may feel less successful than others. Every successful person I know starts the day with intense exercise and a perfectly balanced diet. There are NO excuses. Health is a choice, always.”',
              '"صحيت الساعة 5 الصبح، وجريت 10 كيلومتر، وحضّرت سموذي أخضر رائع، وبرضه لقيت وقت لروتين كامل للعناية بالبشرة. لو أنت مش عايش بالشكل ده، ممكن تحس إنك أقل نجاحًا من غيرك. كل شخص ناجح أعرفه بيبدأ يومه بتمرين مكثف ونظام غذائي متوازن تمامًا. مفيش أعذار. الصحة اختيار، دايمًا."'),
          ],
        },
        {
          type: 'qa', title: 'Interactive Exercise B: Find ONE rhetorical question and ONE intensifier', titleAr: 'استخرج سؤالًا بلاغيًا وكلمة مقوية واذكر تأثيرهما', items: [
            q('Find', 'Intensifier – example and its effect on the listener/reader.', 'الكلمة المقوية – المثال وتأثيرها.',
              'Example: “perfectly” (a perfectly balanced diet) / “intense” exercise / “NO excuses”. Effect: it makes the idea sound stronger and more extreme, so the reader feels that anything less is a failure.',
              'المثال: perfectly / intense / NO excuses. التأثير: تجعل الفكرة أقوى وأكثر تطرفًا، فيشعر القارئ أن أي شيء أقل من ذلك هو فشل.'),
            q('Find', 'Rhetorical question – example and its effect.', 'السؤال البلاغي – المثال وتأثيره.',
              'A rhetorical question is a question that does not need an answer, e.g. “Do I really need this?” Its effect is to make the listener stop and think and to involve them emotionally.',
              'السؤال البلاغي سؤال لا يحتاج إجابة، مثل: “Do I really need this?” وتأثيره أنه يجعل المستمع يتوقف ويفكر ويشركه عاطفيًا.'),
          ],
        },
        {
          type: 'vocab', title: 'Media Analysis: Key Concepts', items: [
            v('highlight-reel effect', 'تأثير أبرز اللقطات', 'the tendency to post only the best moments online, creating a false image of reality', 'Her perfect photos are an example of the highlight-reel effect.'),
            v('social comparison', 'المقارنة الاجتماعية', 'evaluating yourself by comparing yourself to others', 'Constant social comparison can lower self-esteem.'),
            v('evaluative adjective', 'صفة تقييمية', 'an adjective that expresses a judgment or opinion (e.g. amazing, toxic, unrealistic)', '“Amazing” is an evaluative adjective.'),
            v('biased', 'متحيز', 'showing a strong opinion; not fair or neutral'),
            v('neutral', 'محايد', 'balanced, objective and free from bias'),
            v('hedging', 'التحوّط / لغة حذرة', 'words that show uncertainty or caution (may, might, could)'),
            v('intensifier', 'كلمة مقوية', 'a word that makes an idea stronger (very, extremely, significantly)'),
            v('rhetorical question', 'سؤال بلاغي', 'a question that does not need an answer, used to make the reader think'),
          ],
        },
        {
          type: 'qa', title: 'JRE (Justify – Reason – Evidence)', titleAr: 'أسئلة JRE على المنشور', items: [
            q('JRE', 'To what extent does this post present a realistic picture of life? Give your claim and support it with reasons and evidence from the text.', 'إلى أي مدى يقدم هذا المنشور صورة واقعية للحياة؟ اذكر رأيك وادعمه بأسباب وأدلة من النص.',
              'Claim: The post does not present a realistic picture of life. Reason: It shows only the “perfect” parts of one person’s day and suggests that everyone must live in the same way. Evidence: The writer says “Every successful person I know starts the day with intense exercise” and “There are NO excuses”, which ignore people’s different circumstances.',
              'الرأي: المنشور لا يقدم صورة واقعية للحياة. السبب: يعرض الأجزاء "المثالية" فقط من يوم شخص واحد ويوحي بأن الجميع يجب أن يعيشوا بنفس الطريقة. الدليل: يقول الكاتب "كل شخص ناجح أعرفه يبدأ يومه بتمرين مكثف" و"لا توجد أعذار"، وهذا يتجاهل اختلاف ظروف الناس.'),
            q('JRE', 'What do you think of the writer’s view of social media? Is it balanced or biased? Support your judgment with evidence from the text.', 'ما رأيك في وجهة نظر الكاتب؟ هل هي متوازنة أم متحيزة؟ ادعم حكمك بدليل من النص.',
              'The view is biased. The writer uses absolute language such as “Every”, “NO excuses” and “always”, and evaluative/intensifying words such as “amazing”, “intense” and “perfectly”. A balanced view would use hedging (some people, may) and admit that health also depends on time, money and circumstances.',
              'وجهة النظر متحيزة. يستخدم الكاتب لغة مطلقة مثل Every وNO excuses وalways، وكلمات تقييمية ومقوية مثل amazing وintense وperfectly. والرأي المتوازن كان سيستخدم لغة حذرة (some people – may) ويعترف بأن الصحة تعتمد أيضًا على الوقت والمال والظروف.'),
          ],
        },
        {
          type: 'qa', title: 'Comprehension Check', titleAr: 'أسئلة الفهم', items: [
            q('Analyze', 'Why are teenagers more affected by social media than others?', 'لماذا يتأثر المراهقون بالسوشيال ميديا أكثر من غيرهم؟',
              'Teenagers are still forming their identity and deciding who they are, so they are more sensitive to other people’s opinions. They also spend long hours on image-based apps, where they constantly see perfect, edited images and compare themselves with them.',
              'لأن المراهقين ما زالوا يكوّنون هويتهم ويحددون من هم، لذلك هم أكثر حساسية لآراء الآخرين. كما يقضون ساعات طويلة على تطبيقات الصور حيث يرون باستمرار صورًا مثالية ومعدلة ويقارنون أنفسهم بها.'),
            q('Analyze', 'Why is social comparison considered dangerous?', 'لماذا تُعتبر المقارنة الاجتماعية خطيرة؟',
              'Because people compare their complete, ordinary lives with other people’s selected best moments. This comparison is unfair and can make them feel less successful, which may lead to low self-esteem, stress and unrealistic expectations.',
              'لأن الناس يقارنون حياتهم الكاملة العادية بأفضل اللحظات المختارة من حياة الآخرين. هذه المقارنة غير عادلة وقد تجعلهم يشعرون بأنهم أقل نجاحًا، مما قد يؤدي إلى انخفاض تقدير الذات والضغط والتوقعات غير الواقعية.'),
            q('Evaluate', 'Do you think social media has a positive or negative effect on teenagers? Support your answer with reasons and evidence from the text.', 'هل تعتقد أن للسوشيال ميديا تأثيرًا إيجابيًا أم سلبيًا على المراهقين؟ ادعم إجابتك بأسباب وأدلة من النص.',
              'I believe its effect can be both, but it is often negative for self-image. The text says that while social media “can inspire healthy habits and positive change, it can also create unrealistic expectations and pressure”. The post we analyzed shows this pressure clearly: it tells readers that if they do not live like the writer, they “may feel less successful than others”.',
              'أعتقد أن تأثيرها قد يكون الاثنين، لكنه غالبًا سلبي على صورة الذات. يقول النص إنه بينما "يمكنها أن تلهم عادات صحية وتغييرًا إيجابيًا، يمكنها أيضًا أن تخلق توقعات غير واقعية وضغطًا". والمنشور الذي حللناه يوضح هذا الضغط: فهو يخبر القراء أنهم إن لم يعيشوا مثل الكاتب "قد يشعرون بأنهم أقل نجاحًا من غيرهم".'),
            q('Explain', 'What is the “highlight-reel effect”? Explain in your own words using evidence from the article.', 'ما هو "تأثير أبرز اللقطات"؟ اشرحه بأسلوبك مستخدمًا دليلًا من المقال.',
              'It is when people post only their best and happiest moments online and hide their ordinary or difficult ones, so their life looks more perfect than it really is. The post is an example: the writer shows an early run, an “amazing” smoothie and a full skincare routine, but nothing about tiredness, failure or bad days.',
              'هو أن ينشر الناس أفضل وأسعد لحظاتهم فقط على الإنترنت ويخفون لحظاتهم العادية أو الصعبة، فتبدو حياتهم أكثر مثالية مما هي عليه. والمنشور مثال على ذلك: الكاتب يعرض الجري مبكرًا والسموذي "الرائع" وروتين العناية بالبشرة، لكن لا شيء عن التعب أو الفشل أو الأيام السيئة.'),
          ],
        },
        {
          type: 'table', title: 'Writing in Action: Types of persuasive writing techniques & their effects', titleAr: 'أساليب الكتابة الإقناعية وتأثيرها',
          head: ['Technique', 'Effect', 'Example'],
          rows: [
            ['Rhetorical questions', 'do not need an answer; used to make the reader think', '“Do I really need this?”'],
            ['Intensifiers', 'make ideas stronger', 'very – extremely – significantly'],
            ['Hedging words', 'show uncertainty or caution', 'may – might – could'],
            ['Absolute words', 'state facts with full confidence', 'always – every – never – no excuses'],
            ['Neutral language', 'balanced, objective and free from bias', 'Some studies suggest that…'],
          ],
        },
        {
          type: 'qa', title: 'Discussion Questions in groups', titleAr: 'أسئلة المناقشة – إجابات نموذجية', items: [
            q('Analyze', 'How does the writer’s purpose affect the language choices they make?', 'كيف يؤثر هدف الكاتب على اختياراته اللغوية؟',
              'If the writer wants to persuade or impress, they use emotional words, intensifiers and absolute language. If the writer wants to inform fairly, they use neutral language, evidence and hedging words.',
              'إذا أراد الكاتب الإقناع أو إبهار القارئ يستخدم كلمات عاطفية ومقوية ولغة مطلقة. وإذا أراد أن يعرض المعلومات بعدل يستخدم لغة محايدة وأدلة وكلمات حذرة.'),
            q('Analyze', 'Can the same information be presented differently depending on the audience? Give an example.', 'هل يمكن عرض نفس المعلومة بشكل مختلف حسب الجمهور؟ اعط مثالًا.',
              'Yes. For example, a doctor writing in a scientific journal may say “Research indicates that excessive screen time may affect sleep”, while an advertisement for teenagers may say “Screens are destroying your sleep! Switch off NOW!”',
              'نعم. مثلًا، طبيب يكتب في مجلة علمية قد يقول "تشير الأبحاث إلى أن الإفراط في الشاشات قد يؤثر على النوم"، بينما إعلان موجه للمراهقين قد يقول "الشاشات تدمر نومك! اقفلها حالًا!"'),
            q('Evaluate', 'To what extent does social media create unrealistic expectations about lifestyle and identity? Justify your position.', 'إلى أي مدى تخلق السوشيال ميديا توقعات غير واقعية عن نمط الحياة والهوية؟ برر موقفك.',
              'To a large extent. Most posts show edited images and selected moments, so many young people start to believe that a “normal” life must be perfect. However, accounts that share realistic stories can reduce this effect, so the user’s choices also matter.',
              'إلى حد كبير. معظم المنشورات تعرض صورًا معدلة ولحظات مختارة، فيبدأ كثير من الشباب في الاعتقاد بأن الحياة "الطبيعية" يجب أن تكون مثالية. لكن الحسابات التي تشارك قصصًا واقعية تقلل هذا التأثير، لذلك اختيارات المستخدم مهمة أيضًا.'),
          ],
        },
        {
          type: 'tip', items: [
            'لو السؤال قال "Is it balanced or biased?" دوّر على الكلمات المطلقة (always – every – never – all – NO) والصفات العاطفية (amazing – toxic): وجودها = Biased.',
            'لتحويل جملة متحيزة لمحايدة: ① غيّر all/everyone إلى some/many ② ضيف فعل ناقص حذر may/might/could ③ ابدأ بـ Research suggests / Some studies indicate.',
            'Rhetorical question = سؤال مش مستني إجابة، هدفه يخلّي القارئ يفكر. Intensifier = كلمة بتقوّي المعنى (very / extremely / significantly).',
          ],
        },
      ],
    },

    /* ======================= 1.2 ======================= */
    {
      id: '1.2', section: 'Section A: Social Reflection', title: 'Exploring Modern Lifestyles', titleAr: 'استكشاف أنماط الحياة الحديثة',
      blocks: [
        {
          type: 'text', title: 'What it means to be part of modern life', titleAr: 'معنى أن تكون جزءًا من الحياة الحديثة', numbered: false, paras: [
            p('Modern life moves faster than ever. Technology saves us time, yet we fill that time with more tasks, screens, and pressure. How we choose to live — our daily habits, our diet, and our sleep — shapes not only our physical health, but also our identity and sense of self.',
              'تتحرك الحياة الحديثة بسرعة أكبر من أي وقت مضى. التكنولوجيا توفر لنا الوقت، ومع ذلك نملأ هذا الوقت بمزيد من المهام والشاشات والضغط. والطريقة التي نختار أن نعيش بها – عاداتنا اليومية وغذاؤنا ونومنا – لا تشكّل صحتنا الجسدية فقط، بل أيضًا هويتنا وإحساسنا بذاتنا.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion in groups', titleAr: 'سؤال البحث والمناقشة', items: [
            q('Analyze', 'How do lifestyle habits and technology use shape identity differently among young adults in collectivist cultures (e.g. Egypt) vs. individualistic (e.g. USA) cultures?', 'كيف تشكّل عادات الحياة واستخدام التكنولوجيا الهوية بشكل مختلف بين الشباب في الثقافات الجماعية (مثل مصر) مقارنة بالثقافات الفردية (مثل أمريكا)؟',
              'In collectivist cultures like Egypt, habits are often shared with the family (meals, visits, religious occasions), so identity is linked to family and community, and technology is used a lot to stay connected with relatives. In individualistic cultures like the USA, habits are more personal choices (personal fitness, diet plans), so identity is linked more to individual achievement and self-expression online.',
              'في الثقافات الجماعية مثل مصر، كثير من العادات مشتركة مع الأسرة (الوجبات والزيارات والمناسبات الدينية)، فترتبط الهوية بالأسرة والمجتمع، وتُستخدم التكنولوجيا كثيرًا للتواصل مع الأقارب. أما في الثقافات الفردية مثل أمريكا فالعادات اختيارات شخصية أكثر (لياقة شخصية، أنظمة غذائية)، فترتبط الهوية أكثر بالإنجاز الفردي والتعبير عن الذات على الإنترنت.'),
            q('Explain', 'What habits do teenagers have in common today?', 'ما العادات المشتركة بين المراهقين اليوم؟',
              'Many teenagers spend long hours on phones and social media, sleep late, eat fast food or snacks, and do less physical activity than recommended.',
              'كثير من المراهقين يقضون ساعات طويلة على الموبايل والسوشيال ميديا، وينامون متأخرًا، ويأكلون وجبات سريعة أو سناكس، ويمارسون نشاطًا بدنيًا أقل من الموصى به.'),
            q('Analyze', 'How do different lifestyles affect our well-being and happiness?', 'كيف تؤثر أنماط الحياة المختلفة على رفاهيتنا وسعادتنا؟',
              'An active lifestyle with good sleep and a balanced diet improves mood, concentration and confidence, while a sedentary, screen-based lifestyle can lead to tiredness, stress and loneliness.',
              'نمط الحياة النشيط مع نوم جيد وغذاء متوازن يحسّن المزاج والتركيز والثقة، بينما نمط الحياة الخامل المعتمد على الشاشات قد يؤدي إلى التعب والضغط والوحدة.'),
            q('Evaluate', 'Do you think today’s teenagers have healthier habits than previous generations? Why? / Why not?', 'هل تعتقد أن مراهقي اليوم لديهم عادات أصح من الأجيال السابقة؟ لماذا؟',
              'Not completely. Today’s teenagers know more about health because information is easy to find, but they move less and spend more time on screens than previous generations, who played outside more often.',
              'ليس تمامًا. مراهقو اليوم يعرفون أكثر عن الصحة لأن المعلومات سهلة الوصول، لكنهم يتحركون أقل ويقضون وقتًا أطول على الشاشات مقارنة بالأجيال السابقة التي كانت تلعب في الخارج أكثر.'),
          ],
        },
        {
          type: 'text', title: 'Habits for a Healthy Lifestyle', titleAr: 'عادات لنمط حياة صحي – النص كامل بالترجمة', paras: [
            { label: '1', ...p('Exercise and Physical Activity. Health experts regularly recommend that teenagers do at least 60 minutes of moderate-to-hard physical activity every day. This doesn’t necessarily mean competitive sport. Activities such as cycling to school, swimming, or even a brisk walk, all count towards the daily target. What makes exercise particularly powerful is its effect on the brain: physical activity causes the release of endorphins, chemicals that reduce feelings of stress and anxiety at the same time as boosting mood and self-confidence.',
              'التمارين والنشاط البدني. يوصي خبراء الصحة بانتظام بأن يمارس المراهقون 60 دقيقة على الأقل من النشاط البدني المتوسط إلى الشاق كل يوم. وهذا لا يعني بالضرورة الرياضة التنافسية؛ فأنشطة مثل ركوب الدراجة إلى المدرسة أو السباحة أو حتى المشي السريع كلها تُحسب ضمن الهدف اليومي. وما يجعل التمارين قوية بشكل خاص هو تأثيرها على المخ: فالنشاط البدني يسبب إفراز الإندورفين، وهي مواد كيميائية تقلل الشعور بالضغط والقلق وفي نفس الوقت ترفع المزاج والثقة بالنفس.') },
            p('Furthermore, teenagers who exercise regularly tend to sleep more deeply and report higher levels of concentration during school hours. Despite these well-documented benefits, a landmark WHO-led study found that more than 80% of teenagers worldwide fail to meet the recommended daily activity levels, largely due to sedentary screen-based habits.',
              'علاوة على ذلك، المراهقون الذين يمارسون الرياضة بانتظام يميلون إلى النوم بعمق أكبر ويذكرون مستويات أعلى من التركيز أثناء ساعات الدراسة. ورغم هذه الفوائد الموثقة جيدًا، وجدت دراسة بارزة بقيادة منظمة الصحة العالمية أن أكثر من 80% من المراهقين حول العالم لا يصلون إلى مستويات النشاط اليومي الموصى بها، ويرجع ذلك إلى حد كبير إلى العادات الخاملة المعتمدة على الشاشات.'),
            { label: '2', ...p('Nutrition, Sleep, and Recovery. A balanced diet is widely seen as the foundation of physical and mental well-being. Nutritionists advise that teenagers consume a varied range of fruits, vegetables, whole grains, lean proteins, and healthy fats, while limiting their intake of processed foods, too much sugar, and high-caffeine drinks. Poor nutrition has been directly linked to fatigue, difficulty concentrating, and mood changes, all of which affect academic performance.',
              'التغذية والنوم والتعافي. يُنظر إلى النظام الغذائي المتوازن على نطاق واسع على أنه أساس الصحة الجسدية والنفسية. ينصح أخصائيو التغذية بأن يتناول المراهقون مجموعة متنوعة من الفواكه والخضروات والحبوب الكاملة والبروتينات قليلة الدهن والدهون الصحية، مع تقليل الأطعمة المصنّعة والسكر الزائد والمشروبات عالية الكافيين. وقد رُبط سوء التغذية مباشرة بالإرهاق وصعوبة التركيز وتقلبات المزاج، وكلها تؤثر على الأداء الدراسي.') },
            p('Sleep is equally important, but it is often underestimated. Teenagers require from eight to ten hours of sleep per night to support brain development, emotional control, and physical recovery. Research published in the journal Sleep Medicine found that teenagers who slept fewer than seven hours per night were more likely to report symptoms of anxiety and depression. Setting up a regular bedtime routine, such as avoiding screens for one hour before sleeping, has been shown to improve sleep quality.',
              'النوم مهم بنفس القدر، لكن غالبًا ما يُستهان به. يحتاج المراهقون من 8 إلى 10 ساعات نوم كل ليلة لدعم نمو المخ والتحكم في المشاعر والتعافي الجسدي. ووجد بحث منشور في مجلة Sleep Medicine أن المراهقين الذين ينامون أقل من 7 ساعات في الليلة كانوا أكثر عرضة للإبلاغ عن أعراض القلق والاكتئاب. وقد ثبت أن وضع روتين منتظم لوقت النوم، مثل تجنب الشاشات لمدة ساعة قبل النوم، يحسّن جودة النوم.'),
            { label: '3', ...p('Mindfulness, Social Connection, and Mindful Consumption. In recent years, mindfulness has moved from specialist wellness programs into common education. Mindfulness involves paying deliberate attention to the present moment, and can take many forms: meditation, slow breathing exercises, yoga, or simply sitting quietly without a device. Studies suggest that even ten minutes of daily mindfulness practice leads to measurable reductions in stress hormones over a period of four to six weeks.',
              'اليقظة الذهنية والتواصل الاجتماعي والاستهلاك الواعي. في السنوات الأخيرة، انتقلت اليقظة الذهنية من برامج العافية المتخصصة إلى التعليم العام. وتعني اليقظة الذهنية توجيه الانتباه بشكل متعمد إلى اللحظة الحالية، ويمكن أن تأخذ أشكالًا كثيرة: التأمل، وتمارين التنفس البطيء، واليوجا، أو مجرد الجلوس بهدوء بدون جهاز. وتشير الدراسات إلى أن حتى عشر دقائق يوميًا من ممارسة اليقظة الذهنية تؤدي إلى انخفاض قابل للقياس في هرمونات التوتر خلال فترة من أربعة إلى ستة أسابيع.') },
            p('Alongside mindfulness, social connection plays a very important role in emotional health. Spending quality time with friends and family — face to face rather than through screens — has been shown to reduce loneliness and build the emotional resilience needed to cope with life’s pressures. Finally, many psychologists advise us to be conscious not only of what we eat, but also of the media, products, and information we absorb daily.',
              'وإلى جانب اليقظة الذهنية، يلعب التواصل الاجتماعي دورًا مهمًا جدًا في الصحة العاطفية. فقد ثبت أن قضاء وقت جيد مع الأصدقاء والعائلة – وجهًا لوجه وليس عبر الشاشات – يقلل الشعور بالوحدة ويبني المرونة النفسية اللازمة للتعامل مع ضغوط الحياة. وأخيرًا، ينصحنا كثير من علماء النفس بأن نكون واعين ليس فقط بما نأكله، بل أيضًا بالإعلام والمنتجات والمعلومات التي نستوعبها يوميًا.'),
          ],
        },
        {
          type: 'qa', title: 'Reading tasks inside the text', titleAr: 'مهام القراءة داخل النص', items: [
            q('Find', 'Read the first paragraph carefully. Underline the words that refer to healthy actions.', 'اقرأ الفقرة الأولى وضع خطًا تحت الكلمات التي تشير إلى أفعال صحية.',
              'physical activity – cycling to school – swimming – a brisk walk – exercise.',
              'النشاط البدني – ركوب الدراجة للمدرسة – السباحة – المشي السريع – التمارين.'),
            q('Write', 'Read the second paragraph and give a sentence that summarizes the main idea.', 'اقرأ الفقرة الثانية واكتب جملة تلخص فكرتها الرئيسية.',
              'A balanced diet and eight to ten hours of sleep are essential for teenagers’ physical and mental health and their school performance.',
              'النظام الغذائي المتوازن والنوم من 8 إلى 10 ساعات أساسيان لصحة المراهقين الجسدية والنفسية وأدائهم الدراسي.'),
            q('Discuss', 'Read and discuss with your partner how to improve your mindfulness. Then, write down your notes.', 'ناقش مع زميلك كيف تحسّن اليقظة الذهنية واكتب ملاحظاتك.',
              'Notes: practise ten minutes of slow breathing or meditation every day; sit quietly without a device; spend time face to face with friends and family; be careful about the media and information I absorb.',
              'ملاحظات: أمارس 10 دقائق تنفس بطيء أو تأمل يوميًا؛ أجلس بهدوء بدون جهاز؛ أقضي وقتًا وجهًا لوجه مع الأصدقاء والعائلة؛ أنتبه للإعلام والمعلومات التي أستوعبها.'),
          ],
        },
        {
          type: 'qa', title: 'JRE (Justify – Reason – Evidence)', titleAr: 'أسئلة JRE على النص', items: [
            q('JRE', 'To what extent do you think exercise improves teenagers’ mental health?', 'إلى أي مدى تعتقد أن الرياضة تحسن الصحة النفسية للمراهقين؟',
              'I believe exercise improves teenagers’ mental health to a great extent. This is because it affects the brain directly. The text explains that physical activity “causes the release of endorphins, chemicals that reduce feelings of stress and anxiety” and boosts mood and self-confidence.',
              'أعتقد أن الرياضة تحسن الصحة النفسية للمراهقين إلى حد كبير، لأنها تؤثر على المخ مباشرة. يوضح النص أن النشاط البدني "يسبب إفراز الإندورفين، وهي مواد تقلل الشعور بالضغط والقلق" وترفع المزاج والثقة بالنفس.'),
            q('JRE', 'To what extent is physical activity important for reducing stress? Support your answer with evidence from the text.', 'إلى أي مدى يُعد النشاط البدني مهمًا لتقليل الضغط؟ ادعم إجابتك بدليل.',
              'Physical activity is very important for reducing stress, because it changes the chemicals in the brain and improves sleep. According to the text, endorphins reduce stress and anxiety, and teenagers who exercise regularly “tend to sleep more deeply”, which also helps them cope with pressure.',
              'النشاط البدني مهم جدًا لتقليل الضغط لأنه يغيّر المواد الكيميائية في المخ ويحسن النوم. فوفقًا للنص، الإندورفين يقلل الضغط والقلق، والمراهقون الذين يتمرنون بانتظام "يميلون للنوم بعمق أكبر"، وهذا يساعدهم أيضًا على مواجهة الضغوط.'),
            q('JRE', 'Is physical activity more important than diet for teenagers’ well-being? Justify your position using evidence from the reading.', 'هل النشاط البدني أهم من النظام الغذائي لرفاهية المراهقين؟ برر موقفك بأدلة من النص.',
              'In my view, both are necessary, but physical activity has a slightly stronger effect on mental well-being. Exercise releases endorphins and improves sleep and concentration, while the text also says a balanced diet is “the foundation of physical and mental well-being” and that poor nutrition causes fatigue and mood changes. Therefore, the best results come from combining them.',
              'في رأيي، كلاهما ضروري، لكن النشاط البدني له تأثير أقوى قليلًا على الصحة النفسية. فالرياضة تفرز الإندورفين وتحسن النوم والتركيز، بينما يقول النص أيضًا إن الغذاء المتوازن "أساس الصحة الجسدية والنفسية" وإن سوء التغذية يسبب الإرهاق وتقلب المزاج. لذلك أفضل النتائج تأتي من الجمع بينهما.'),
            q('JRE', 'Sleep, nutrition, physical activity, and mindfulness: Which is the most important for mental health? Defend your opinion with evidence and explanation.', 'النوم أم التغذية أم النشاط البدني أم اليقظة الذهنية: أيها الأهم للصحة النفسية؟ دافع عن رأيك.',
              'I think sleep is the most important. Research in Sleep Medicine found that teenagers who slept fewer than seven hours were more likely to report anxiety and depression. Without enough sleep, it is also harder to exercise, concentrate or make healthy food choices, so sleep supports all the other habits.',
              'أعتقد أن النوم هو الأهم. فقد وجد بحث في مجلة Sleep Medicine أن المراهقين الذين ينامون أقل من 7 ساعات كانوا أكثر عرضة للقلق والاكتئاب. وبدون نوم كافٍ يصبح من الأصعب ممارسة الرياضة أو التركيز أو اختيار طعام صحي، فالنوم يدعم كل العادات الأخرى.'),
          ],
        },
        {
          type: 'qa', title: 'Comprehension Check', titleAr: 'أسئلة الفهم', items: [
            q('Explain', 'According to the text, what is the recommended daily activity level for teenagers? Give ONE example of how this can be achieved.', 'وفقًا للنص، ما مستوى النشاط اليومي الموصى به للمراهقين؟ اعط مثالًا واحدًا لتحقيقه.',
              'At least 60 minutes of moderate-to-hard physical activity every day. It can be achieved, for example, by cycling to school, swimming or going for a brisk walk.',
              '60 دقيقة على الأقل من النشاط البدني المتوسط إلى الشاق يوميًا. ويمكن تحقيق ذلك مثلًا بركوب الدراجة إلى المدرسة أو السباحة أو المشي السريع.'),
            q('Explain', 'In your own words, explain what “mindful consumption” means. Why do psychologists consider it an essential life skill?', 'اشرح بأسلوبك معنى "الاستهلاك الواعي". ولماذا يعتبره علماء النفس مهارة حياتية أساسية؟',
              'Mindful consumption means being aware and careful about everything we take in every day — not only food, but also media, products and information. Psychologists consider it essential because what we consume affects our mood, our thinking and our mental health.',
              'الاستهلاك الواعي يعني أن نكون منتبهين وحريصين تجاه كل ما نستهلكه يوميًا – ليس الطعام فقط، بل الإعلام والمنتجات والمعلومات أيضًا. ويعتبره علماء النفس أساسيًا لأن ما نستهلكه يؤثر على مزاجنا وتفكيرنا وصحتنا النفسية.'),
            q('Analyze', 'How does exercise affect the brain? Use evidence from the text to support your answer.', 'كيف تؤثر الرياضة على المخ؟ استخدم دليلًا من النص.',
              'Exercise causes the release of endorphins, “chemicals that reduce feelings of stress and anxiety at the same time as boosting mood and self-confidence”. It also helps teenagers sleep more deeply and concentrate better during school hours.',
              'الرياضة تسبب إفراز الإندورفين، "وهي مواد تقلل الضغط والقلق وفي نفس الوقت ترفع المزاج والثقة بالنفس". كما تساعد المراهقين على النوم بعمق والتركيز بشكل أفضل أثناء الدراسة.'),
            q('Analyze', 'What did the WHO-led study reveal about teenagers worldwide? Why does the text describe this finding as surprising?', 'ماذا كشفت دراسة منظمة الصحة العالمية عن المراهقين حول العالم؟ ولماذا يصف النص هذه النتيجة بأنها مفاجئة؟',
              'It revealed that more than 80% of teenagers worldwide fail to meet the recommended daily activity levels, mainly because of sedentary screen-based habits. It is surprising because the benefits of exercise are “well-documented”, yet most teenagers still do not exercise enough (the text uses “Despite these well-documented benefits”).',
              'كشفت أن أكثر من 80% من المراهقين حول العالم لا يصلون لمستويات النشاط اليومي الموصى بها، بسبب العادات الخاملة المرتبطة بالشاشات. وهي مفاجئة لأن فوائد الرياضة "موثقة جيدًا" ومع ذلك أغلب المراهقين لا يتمرنون بما يكفي (النص يستخدم: Despite these well-documented benefits).'),
            q('Evaluate', 'Do you think “mindful consumption” is one of the most important life skills for teenagers today? Why or why not? Use ideas from the text to support your answer.', 'هل تعتقد أن الاستهلاك الواعي من أهم المهارات الحياتية للمراهقين اليوم؟ لماذا؟',
              'Yes, I do. Teenagers today are surrounded by screens, advertisements and information all day. The text says psychologists advise us to be conscious “not only of what we eat, but also of the media, products, and information we absorb daily”. Being mindful helps teenagers protect their mental health and make better choices.',
              'نعم. مراهقو اليوم محاطون بالشاشات والإعلانات والمعلومات طوال اليوم. ويقول النص إن علماء النفس ينصحوننا بأن نكون واعين "ليس فقط بما نأكله بل أيضًا بالإعلام والمنتجات والمعلومات التي نستوعبها يوميًا". والوعي يساعد المراهقين على حماية صحتهم النفسية واتخاذ قرارات أفضل.'),
          ],
        },
        {
          type: 'tfng', note: 'لو اخترت Not Given: اكتب في سطر ما الذي كان يجب أن يقوله النص لتحكم بصح أو خطأ، والجزء الذي بحثت فيه.', items: [
            tf('Teenagers are advised to exercise daily, even if only for a short time.', 'يُنصح المراهقون بممارسة الرياضة يوميًا حتى لو لوقت قصير.', 'F',
              'Health experts recommend that teenagers do at least 60 minutes of moderate-to-hard physical activity every day – not “only a short time”.',
              'الخبراء يوصون بـ60 دقيقة على الأقل يوميًا، وليس "وقتًا قصيرًا فقط". (الكتاب كاتب التبرير ده كمثال)'),
            tf('Teenagers who exercise regularly tend to concentrate better at school.', 'المراهقون الذين يتمرنون بانتظام يميلون للتركيز أفضل في المدرسة.', 'T',
              'The text says they “report higher levels of concentration during school hours”.', 'النص يقول إنهم يذكرون مستويات أعلى من التركيز أثناء ساعات الدراسة.'),
            tf('According to the WHO, most teenagers worldwide meet the recommended activity levels.', 'وفقًا لمنظمة الصحة العالمية، معظم المراهقين يصلون لمستويات النشاط الموصى بها.', 'F',
              'The WHO-led study found that more than 80% of teenagers worldwide fail to meet the recommended daily activity levels.', 'الدراسة وجدت أن أكثر من 80% لا يصلون للمستويات الموصى بها.'),
            tf('Sleep has little connection to emotional wellbeing in teenagers.', 'النوم له علاقة ضعيفة بالصحة العاطفية للمراهقين.', 'F',
              'Sleep supports “emotional control”, and teenagers who slept fewer than seven hours were more likely to report anxiety and depression.', 'النوم يدعم التحكم في المشاعر، ومن ينام أقل من 7 ساعات أكثر عرضة للقلق والاكتئاب.'),
            tf('Mindful consumption only refers to food choices.', 'الاستهلاك الواعي يشير إلى اختيارات الطعام فقط.', 'F',
              'It means being conscious “not only of what we eat, but also of the media, products, and information we absorb daily”.', 'يعني الوعي ليس فقط بما نأكله بل بالإعلام والمنتجات والمعلومات أيضًا.'),
          ],
        },
        {
          type: 'vocab', key: '1-c  2-a  3-b  4-e  5-f  6-g  7-d', items: [
            v('well-being', 'الرفاهية / الصحة الجيدة', 'a state of being comfortable, healthy, and happy'),
            v('sedentary', 'خامل / قليل الحركة', 'involving little physical movement', 'Sedentary screen-based habits are common among teenagers.'),
            v('mindfulness', 'اليقظة الذهنية', 'paying careful attention to the present moment'),
            v('nutritionist', 'أخصائي تغذية', 'a health expert who gives advice on what to eat to stay healthy'),
            v('underestimated', 'مُستهان به', 'not valued enough', 'Sleep is often underestimated.'),
            v('measurable', 'قابل للقياس', 'noticeable or able to be tracked, counted, or seen', 'measurable reductions in stress hormones'),
            v('processed food', 'طعام مُصنَّع', 'any food that has been changed from its natural state often by adding sugar, salt or chemicals to make it last longer'),
            v('endorphins', 'الإندورفين', 'chemicals in the brain that reduce stress and improve mood'),
            v('brisk walk', 'مشي سريع', 'walking quickly and energetically'),
            v('fatigue', 'إرهاق', 'extreme tiredness'),
            v('resilience', 'المرونة النفسية', 'the ability to recover and cope with difficulty'),
            v('landmark study', 'دراسة بارزة / تاريخية', 'a very important study that changes understanding'),
          ],
        },
        {
          type: 'qa', title: 'Write TWO sentences using the vocabulary', titleAr: 'اكتب جملتين باستخدام الكلمات', items: [
            q('Write', 'Sentence 1', 'الجملة الأولى', 'A sedentary lifestyle can harm teenagers’ physical and mental well-being.', 'نمط الحياة الخامل يمكن أن يضر بصحة المراهقين الجسدية والنفسية.'),
            q('Write', 'Sentence 2', 'الجملة الثانية', 'The nutritionist advised me to eat less processed food and practise mindfulness every day.', 'نصحني أخصائي التغذية بتقليل الطعام المصنّع وممارسة اليقظة الذهنية يوميًا.'),
          ],
        },
        { type: 'grammar', ref: 'participial' },
        { type: 'grammar', ref: 'relative' },
        {
          type: 'qa', title: 'Grammar in Context: Participial Phrases & Relative Clauses', titleAr: 'تدريبات القاعدة – محلولة', items: [
            q('Find', 'A. Find THREE examples of participial phrases or relative clauses in the reading text.', 'استخرج 3 أمثلة على العبارات الاسمية أو جمل الوصل من النص.',
              '1) “teenagers who exercise regularly tend to sleep more deeply” (relative clause)\n2) “endorphins, chemicals that reduce feelings of stress and anxiety” (relative clause)\n3) “teenagers who slept fewer than seven hours per night were more likely to report…” (relative clause)\n4) “Spending quality time with friends and family … has been shown to reduce loneliness” (-ing phrase) / “Research published in the journal Sleep Medicine” (participial phrase with -ed).',
              '1) teenagers who exercise regularly (جملة وصل) 2) chemicals that reduce feelings of stress (جملة وصل) 3) teenagers who slept fewer than seven hours (جملة وصل) 4) Research published in the journal Sleep Medicine (عبارة اسم مفعول -ed = التي نُشرت).'),
            q('Combine', 'B. Combine using a participial phrase: Teenagers follow healthy habits. As a result, they improve their well-being.', 'اربط باستخدام عبارة اسمية.',
              'Following healthy habits, teenagers improve their well-being.',
              'باتباع عادات صحية، يحسّن المراهقون رفاهيتهم.'),
            q('Write', 'C. Write two sentences about a healthy lifestyle: one using a participial phrase, one using a relative clause.', 'اكتب جملتين: واحدة بعبارة اسمية وواحدة بجملة وصل.',
              'Participial phrase: Walking to school every day, Omar stays fit and active.\nRelative clause: Students who sleep eight hours a night concentrate better in class.',
              'عبارة اسمية: بالمشي للمدرسة كل يوم، يحافظ عمر على لياقته ونشاطه. جملة وصل: الطلاب الذين ينامون 8 ساعات يركزون أفضل في الفصل.'),
            q('Write', 'D. Write one sentence expressing a claim about a healthy lifestyle using a participial phrase or a relative clause.', 'اكتب جملة تعبر عن رأي باستخدام إحدى القاعدتين.',
              'Teenagers who limit their screen time before bed are more likely to enjoy better sleep and mental health.',
              'المراهقون الذين يقللون وقت الشاشة قبل النوم أكثر احتمالًا للتمتع بنوم وصحة نفسية أفضل.'),
          ],
        },
        {
          type: 'qa', title: 'Speaking – Discuss in pairs', titleAr: 'المحادثة – أفكار للإجابة', items: [
            q('Discuss', 'Which of the habits do you think is most important for teenagers today? Take a position, explain your reasoning, and support it with examples.', 'أي العادات تعتقد أنها الأهم للمراهقين اليوم؟',
              'I think sleep is the most important habit, because many teenagers stay up late on their phones. When I sleep eight hours, I can concentrate better in class and I feel calmer.',
              'أعتقد أن النوم أهم عادة، لأن كثيرًا من المراهقين يسهرون على الموبايل. عندما أنام 8 ساعات أركز أكثر في الفصل وأكون أهدأ.'),
            q('Discuss', 'Are any of the habits difficult to maintain in your daily life? What challenges do you face?', 'هل من الصعب الالتزام ببعض العادات؟ ما التحديات؟',
              'Yes. Exercising every day is difficult because of long school days, private lessons and homework. Avoiding screens before bed is also hard because friends message late at night.',
              'نعم. ممارسة الرياضة يوميًا صعبة بسبب اليوم الدراسي الطويل والدروس الخصوصية والواجبات. وتجنب الشاشات قبل النوم صعب أيضًا لأن الأصدقاء يراسلون متأخرًا.'),
          ],
        },
        {
          type: 'list', title: 'Writing: How to Structure an Analytical Paragraph', titleAr: 'طريقة كتابة الفقرة التحليلية (5 جمل)', items: [
            p('1. Topic Sentence (Claim): Physical activity is more influential than diet in improving overall well-being.', 'جملة الموضوع (الرأي): ابدأ برأي واضح يجيب عن السؤال.'),
            p('2. Reason: This is because exercise directly affects both physical health and mental well-being.', 'السبب: اشرح لماذا رأيك صحيح.'),
            p('3. Evidence: According to the text, physical activity releases endorphins, which reduce stress and improve mood.', 'الدليل: معلومة أو مثال من النص.'),
            p('4. Explanation: This shows that exercise not only improves physical health but also has a strong impact on mental well-being.', 'الشرح: اربط الدليل برأيك.'),
            p('5. Concluding Sentence: Therefore, physical activity plays a more significant role than diet in shaping overall well-being.', 'الجملة الختامية: أكّد رأيك بصياغة مختلفة.'),
          ],
        },
        {
          type: 'writing', title: 'Writing Task – Analytical Paragraph', task: 'To what extent is sleep more important than other lifestyle factors in supporting well-being?', taskAr: 'إلى أي مدى يُعد النوم أهم من عوامل نمط الحياة الأخرى في دعم الرفاهية؟', words: true,
          model: 'Sleep is arguably the most important lifestyle factor in supporting teenagers’ well-being. This is because sleep affects both the body and the mind, and it makes all the other healthy habits possible. According to the text, teenagers need from eight to ten hours of sleep per night to support brain development, emotional control and physical recovery. Moreover, research published in the journal Sleep Medicine found that teenagers who slept fewer than seven hours per night were more likely to report symptoms of anxiety and depression. This shows that a lack of sleep does not only make students tired; it may also damage their mental health. In addition, a tired teenager is less likely to exercise, concentrate in class or choose healthy food. Admittedly, exercise and a balanced diet are also essential, as they boost mood and energy. However, without enough rest, it is very difficult to benefit from them. Therefore, sleep can be seen as the foundation that supports every other part of a healthy lifestyle.',
          modelAr: 'يمكن القول إن النوم هو أهم عامل في نمط الحياة لدعم رفاهية المراهقين، لأنه يؤثر على الجسم والعقل معًا ويجعل كل العادات الصحية الأخرى ممكنة. ووفقًا للنص، يحتاج المراهقون من 8 إلى 10 ساعات نوم لدعم نمو المخ والتحكم في المشاعر والتعافي الجسدي. كما وجد بحث في مجلة Sleep Medicine أن من ينامون أقل من 7 ساعات أكثر عرضة لأعراض القلق والاكتئاب. وهذا يوضح أن قلة النوم لا تجعل الطلاب متعبين فقط، بل قد تضر صحتهم النفسية. بالإضافة إلى ذلك، المراهق المتعب أقل احتمالًا لممارسة الرياضة أو التركيز في الفصل أو اختيار طعام صحي. صحيح أن الرياضة والغذاء المتوازن ضروريان أيضًا لأنهما يرفعان المزاج والطاقة، لكن بدون راحة كافية يصعب جدًا الاستفادة منهما. لذلك يمكن اعتبار النوم الأساس الذي يدعم كل جزء آخر من نمط الحياة الصحي.',
        },
        {
          type: 'tip', items: [
            'Participial phrase بـ ing = الفاعل هو اللي بيعمل الفعل (Exercising regularly, people…). وبـ ed = الفاعل وقع عليه الفعل (Motivated by their goals, many people…).',
            'خلي بالك: فاعل الجملة الرئيسية لازم يكون هو نفس فاعل العبارة: ✔ Walking to school, I saw… ✘ Walking to school, the rain started.',
            'في سؤال "Combine using a participial phrase": احذف الفاعل وحرف الربط، وحوّل الفعل لـ ing وحطه في أول الجملة بعده فاصلة.',
          ],
        },
      ],
    },

    /* ======================= 1.3 ======================= */
    {
      id: '1.3', section: 'Section B: Shared Responsibility', title: 'Whose Responsibility Is It?', titleAr: 'مسؤولية مَن؟',
      blocks: [
        {
          type: 'text', title: 'Who is responsible for the way we live?', titleAr: 'من المسؤول عن الطريقة التي نعيش بها؟', numbered: false, paras: [
            p('People have different opinions about who is responsible for a person’s lifestyle and well-being. Some believe that individuals should make their own healthy choices and take control of their habits. Others argue that family, society, money, and social media strongly influence people’s decisions. The article explores different perspectives on responsibility, well-being, and the factors that shape human behavior and identity.',
              'للناس آراء مختلفة حول من المسؤول عن أسلوب حياة الشخص ورفاهيته. يعتقد البعض أن الأفراد يجب أن يتخذوا اختياراتهم الصحية بأنفسهم ويتحكموا في عاداتهم. ويرى آخرون أن الأسرة والمجتمع والمال والسوشيال ميديا تؤثر بقوة على قرارات الناس. ويستكشف المقال وجهات نظر مختلفة حول المسؤولية والرفاهية والعوامل التي تشكل السلوك والهوية الإنسانية.'),
          ],
        },
        {
          type: 'table', title: 'Factors that shape how we live', head: ['Personal Choices', 'Family & Upbringing', 'Society & Media'],
          rows: [['diet, exercise, sleep, habits', 'values, routines, role models', 'advertising, culture, peer pressure']],
          ar: 'الاختيارات الشخصية – الأسرة والتربية – المجتمع والإعلام.',
        },
        {
          type: 'qa', title: 'Brainstorming, Inquiry Question & Discussion', titleAr: 'العصف الذهني والمناقشة', items: [
            q('Practice', 'Brainstorm: In 2 minutes, write as many words or short ideas as possible about “responsibility”, then group them (personal, school …).', 'اكتب أكبر عدد من الكلمات عن "المسؤولية" وصنّفها.',
              'Personal: sleep on time, eat healthily, manage my time, keep promises. School: do homework, respect rules, help classmates. Family: help at home, care for siblings. Society: protect the environment, follow laws, volunteer.',
              'شخصي: النوم مبكرًا، الأكل الصحي، تنظيم الوقت، الوفاء بالوعود. المدرسة: الواجبات، احترام القواعد، مساعدة الزملاء. الأسرة: المساعدة في البيت، رعاية الإخوة. المجتمع: حماية البيئة، احترام القوانين، التطوع.'),
            q('Analyze', 'What factors might affect a person’s ability to live a healthy life?', 'ما العوامل التي قد تؤثر على قدرة الشخص على العيش بصحة؟',
              'Personal choices and willpower, family income and upbringing, access to safe parks and sports facilities, culture, advertising and peer pressure.',
              'الاختيارات الشخصية وقوة الإرادة، دخل الأسرة والتربية، توفر حدائق وملاعب آمنة، الثقافة، الإعلانات، وضغط الأصدقاء.'),
            q('Explain', 'What does “taking responsibility for your life” mean to you?', 'ماذا يعني لك "تحمّل مسؤولية حياتك"؟',
              'It means accepting that my choices have results, making decisions for my health and future, and not blaming others for everything that happens to me.',
              'يعني أن أتقبل أن لاختياراتي نتائج، وأن أتخذ قرارات لصحتي ومستقبلي، وألا ألوم الآخرين على كل ما يحدث لي.'),
            q('Evaluate', 'How far do personal choices shape human behavior and identity?', 'إلى أي مدى تشكل الاختيارات الشخصية السلوك والهوية؟',
              'To a large extent, because our repeated choices become habits that show who we are. However, these choices are always influenced by family, money and society.',
              'إلى حد كبير، لأن اختياراتنا المتكررة تتحول إلى عادات تُظهر من نحن، لكن هذه الاختيارات تتأثر دائمًا بالأسرة والمال والمجتمع.'),
          ],
        },
        {
          type: 'text', title: 'Modern Health: “Perspectives on Responsibility and Well-being”', titleAr: 'وجهات نظر حول المسؤولية والرفاهية – النص كامل بالترجمة', paras: [
            { label: '1', ...p('The Case for Personal Responsibility. Many health professionals and philosophers argue that personal responsibility lies at the heart of a well-lived life. From this perspective, every individual possesses the agency — the capacity to choose and act, and it is through the exercise of this agency that identity is formed. Choosing to exercise, to eat nutritiously, to sleep well, and to manage stress are not simply habits; they are expressions of who we are and what we value. Psychologists refer to this as having an “internal locus of control” — a belief that one’s own actions, rather than external forces, determine outcomes.',
              'الحجة لصالح المسؤولية الشخصية. يرى كثير من المتخصصين في الصحة والفلاسفة أن المسؤولية الشخصية هي جوهر الحياة الجيدة. ومن هذا المنظور، يمتلك كل فرد "القدرة على الفعل" – أي القدرة على الاختيار والتصرف – ومن خلال ممارسة هذه القدرة تتكون الهوية. فاختيار ممارسة الرياضة والأكل المغذي والنوم الجيد والتحكم في الضغط ليست مجرد عادات؛ بل هي تعبير عن من نكون وما نقدّره. ويسمي علماء النفس ذلك امتلاك "مركز تحكم داخلي" – أي الاعتقاد بأن أفعال الشخص نفسه، وليس القوى الخارجية، هي التي تحدد النتائج.') },
            p('Research often supports the benefits of taking personal ownership. A landmark study published in the Journal of Health Psychology found that individuals who scored highly on self-efficacy measures — that is, those who believed in their ability to make positive changes — were significantly more likely to maintain healthy behaviors over time, regardless of their socioeconomic background.',
              'وكثيرًا ما تدعم الأبحاث فوائد تحمّل المسؤولية الشخصية. فقد وجدت دراسة بارزة نُشرت في مجلة علم النفس الصحي أن الأفراد الذين حصلوا على درجات عالية في مقاييس الكفاءة الذاتية – أي الذين آمنوا بقدرتهم على إحداث تغييرات إيجابية – كانوا أكثر احتمالًا بشكل ملحوظ للحفاظ على سلوكيات صحية مع الوقت، بغض النظر عن خلفيتهم الاجتماعية والاقتصادية.'),
            p('Furthermore, advocates of personal responsibility argue that framing health as someone else’s problem can be disempowering. When individuals attribute their choices entirely to outside forces, they risk becoming passive. Taking ownership, by contrast, builds confidence, resilience, and a sense of purpose, qualities that are central to a positive identity.',
              'علاوة على ذلك، يرى مؤيدو المسؤولية الشخصية أن تصوير الصحة على أنها مشكلة شخص آخر قد يكون مُضعِفًا. فعندما ينسب الأفراد اختياراتهم بالكامل إلى قوى خارجية، فإنهم يخاطرون بأن يصبحوا سلبيين. أما تحمّل المسؤولية فيبني الثقة والمرونة النفسية والإحساس بالهدف، وهي صفات أساسية لهوية إيجابية.'),
            { label: '2', ...p('Social and Environmental Influences. However, the idea that individuals are entirely responsible for their own health is increasingly challenged by social scientists and public health experts. Research in sociology demonstrates that where we grow up, how much money our family has, and the cultural rules we are raised with profoundly shape the choices available to us.',
              'التأثيرات الاجتماعية والبيئية. لكن فكرة أن الأفراد مسؤولون بالكامل عن صحتهم يتحداها بشكل متزايد علماء الاجتماع وخبراء الصحة العامة. فالأبحاث في علم الاجتماع توضح أن المكان الذي نكبر فيه، وكمية المال التي تملكها أسرتنا، والقواعد الثقافية التي نُربّى عليها، تشكّل بعمق الاختيارات المتاحة لنا.') },
            p('A teenager growing up in a neighborhood with no safe parks or affordable sports facilities cannot simply “choose” to exercise easily. A family with limited income may struggle to prioritize fresh vegetables over cheaper processed foods. These are not failures of willpower; they are structural barriers, obstacles built into the environment that restrict genuine choice.',
              'فالمراهق الذي يكبر في حي لا توجد به حدائق آمنة أو ملاعب بأسعار مناسبة لا يستطيع ببساطة أن "يختار" ممارسة الرياضة بسهولة. والأسرة محدودة الدخل قد تجد صعوبة في تفضيل الخضروات الطازجة على الأطعمة المصنعة الأرخص. هذه ليست فشلًا في قوة الإرادة؛ بل هي عوائق هيكلية، أي عقبات موجودة في البيئة تقيّد الاختيار الحقيقي.'),
            p('Moreover, advertising and social media exert enormous pressure on young people. Brands invest billions in campaigns designed to shape preferences and habits, often targeting teenagers who are at a particularly impressionable stage of development.',
              'وعلاوة على ذلك، تمارس الإعلانات والسوشيال ميديا ضغطًا هائلًا على الشباب. فالعلامات التجارية تستثمر المليارات في حملات مصممة لتشكيل التفضيلات والعادات، وغالبًا ما تستهدف المراهقين الذين يمرون بمرحلة نمو سهلة التأثر بشكل خاص.'),
            { label: '3', ...p('The Role of Government and Shared Responsibility. A third perspective argues that responsibility is not an either-or choice; it does not belong entirely to the individual or entirely to society, but is shared. Governments, schools, families, and communities all have a role in creating the conditions that make healthy living possible and accessible.',
              'دور الحكومة والمسؤولية المشتركة. يرى منظور ثالث أن المسؤولية ليست اختيارًا بين أمرين؛ فهي لا تخص الفرد بالكامل ولا المجتمع بالكامل، بل هي مشتركة. فالحكومات والمدارس والأسر والمجتمعات كلها لها دور في خلق الظروف التي تجعل الحياة الصحية ممكنة ومتاحة.') },
            p('In recent decades, many governments have introduced public health policies intended to guide and encourage better choices: taxes on high-sugar drinks, restrictions on junk food advertising near schools, and national campaigns promoting physical activity. Proponents argue that these measures do not remove individual freedom — they reshape the environment so that the healthier choice becomes the easier choice.',
              'في العقود الأخيرة، طبقت حكومات كثيرة سياسات صحة عامة تهدف إلى توجيه الناس وتشجيعهم على اختيارات أفضل: ضرائب على المشروبات عالية السكر، وقيود على إعلانات الوجبات السريعة قرب المدارس، وحملات قومية للتشجيع على النشاط البدني. ويرى المؤيدون أن هذه الإجراءات لا تلغي الحرية الفردية – بل تعيد تشكيل البيئة بحيث يصبح الاختيار الأصح هو الاختيار الأسهل.'),
            p('Economist Richard Thaler’s concept of the “nudge” captures this idea precisely: small, well-designed changes to the context in which decisions are made can shift behavior without restricting freedom. From this viewpoint, responsibility is not abandoned by the individual — it is supported and shared by the structures around them.',
              'ومفهوم "الدفعة الخفيفة" (Nudge) للاقتصادي ريتشارد ثيلر يعبر عن هذه الفكرة بدقة: فالتغييرات الصغيرة المصممة جيدًا في السياق الذي تُتخذ فيه القرارات يمكن أن تغيّر السلوك دون تقييد الحرية. ومن هذا المنظور، الفرد لا يتخلى عن المسؤولية – بل تدعمه وتشاركه فيها الهياكل المحيطة به.'),
          ],
        },
        {
          type: 'qa', title: 'JRE (Justify – Reason – Evidence)', items: [
            q('JRE', 'To what extent is personal responsibility the most important factor in maintaining a healthy lifestyle? Justify your position using evidence from the reading.', 'إلى أي مدى تُعد المسؤولية الشخصية أهم عامل للحفاظ على نمط حياة صحي؟',
              'Personal responsibility is important, but it is not the only factor. The text shows that people with high self-efficacy are “significantly more likely to maintain healthy behaviors”. However, it also explains that structural barriers such as having “no safe parks or affordable sports facilities” limit genuine choice. Therefore, personal responsibility works best when society supports it.',
              'المسؤولية الشخصية مهمة لكنها ليست العامل الوحيد. يوضح النص أن أصحاب الكفاءة الذاتية العالية "أكثر احتمالًا للحفاظ على سلوكيات صحية"، لكنه يشرح أيضًا أن العوائق الهيكلية مثل "عدم وجود حدائق آمنة أو ملاعب بأسعار مناسبة" تقيّد الاختيار. لذلك تنجح المسؤولية الشخصية أكثر عندما يدعمها المجتمع.'),
            q('JRE', 'To what extent can someone be “responsible” for choices they were never truly free to make? Defend your opinion with evidence and explanation.', 'إلى أي مدى يمكن أن يكون الشخص "مسؤولًا" عن اختيارات لم يكن حرًا فعلًا في اتخاذها؟',
              'Only to a limited extent. The text says that a family with limited income “may struggle to prioritize fresh vegetables over cheaper processed foods” and that these are “not failures of willpower” but structural barriers. If the choice was never really available, it is unfair to blame the person completely.',
              'إلى حد محدود فقط. يقول النص إن الأسرة محدودة الدخل "قد تجد صعوبة في تفضيل الخضروات الطازجة على الأطعمة المصنعة الأرخص" وإن هذا "ليس فشلًا في الإرادة" بل عوائق هيكلية. فإذا لم يكن الاختيار متاحًا أصلًا، فمن الظلم لوم الشخص بالكامل.'),
          ],
        },
        {
          type: 'qa', title: 'Comprehension Check', titleAr: 'أسئلة الفهم', items: [
            q('Explain', 'According to the text, what does having an “internal locus of control” mean? Why do some psychologists consider it important for well-being?', 'ماذا يعني "مركز التحكم الداخلي"؟ ولماذا يعتبره بعض علماء النفس مهمًا للرفاهية؟',
              'It means believing that your own actions, rather than external forces, determine what happens to you. It is important because people who believe this take ownership of their choices, which builds confidence, resilience and a sense of purpose, and helps them keep healthy habits.',
              'يعني الاعتقاد بأن أفعالك أنت، وليس القوى الخارجية، هي التي تحدد ما يحدث لك. وهو مهم لأن من يؤمن بذلك يتحمل مسؤولية اختياراته، مما يبني الثقة والمرونة والإحساس بالهدف ويساعده على الحفاظ على العادات الصحية.'),
            q('Analyze', 'What evidence does the text provide to support the argument for personal responsibility? How convincing do you find this evidence?', 'ما الدليل الذي يقدمه النص لدعم حجة المسؤولية الشخصية؟ وما مدى إقناعه؟',
              'The text refers to a landmark study in the Journal of Health Psychology which found that people with high self-efficacy were significantly more likely to maintain healthy behaviors, regardless of their socioeconomic background. It is quite convincing because it comes from a published scientific study, but we would need more details, such as the size of the sample and where it was done.',
              'يشير النص إلى دراسة بارزة في مجلة علم النفس الصحي وجدت أن أصحاب الكفاءة الذاتية العالية أكثر احتمالًا للحفاظ على السلوك الصحي بغض النظر عن خلفيتهم الاجتماعية والاقتصادية. والدليل مقنع إلى حد كبير لأنه من دراسة علمية منشورة، لكننا نحتاج تفاصيل أكثر مثل حجم العينة ومكان الدراسة.'),
            q('Explain', 'Explain what the text means by “structural barriers”. Give TWO examples from the text.', 'ماذا يقصد النص بـ"العوائق الهيكلية"؟ اعط مثالين.',
              'Structural barriers are obstacles built into the environment that restrict genuine choice; they are not failures of willpower. Examples: (1) a neighborhood with no safe parks or affordable sports facilities; (2) a family with limited income that cannot easily buy fresh vegetables instead of cheaper processed food.',
              'هي عقبات موجودة في البيئة تقيّد الاختيار الحقيقي وليست فشلًا في الإرادة. مثال 1: حي بلا حدائق آمنة أو ملاعب بأسعار مناسبة. مثال 2: أسرة محدودة الدخل لا تستطيع بسهولة شراء خضروات طازجة بدل الطعام المصنع الأرخص.'),
            q('Analyze', 'How does advertising complicate the idea of personal responsibility, according to the article?', 'كيف تعقّد الإعلانات فكرة المسؤولية الشخصية؟',
              'Brands invest billions in campaigns designed to shape people’s preferences and habits, and they often target teenagers, who are at a particularly impressionable stage. So some of our “choices” are actually influenced by advertising, not made completely freely.',
              'العلامات التجارية تستثمر المليارات في حملات لتشكيل تفضيلات الناس وعاداتهم، وغالبًا تستهدف المراهقين في مرحلة سهلة التأثر. لذلك بعض "اختياراتنا" في الحقيقة متأثرة بالإعلانات وليست حرة تمامًا.'),
            q('Evaluate', 'Do you think Richard Thaler’s idea of the “nudge” is an effective way to encourage responsible behavior? Why or why not?', 'هل تعتقد أن فكرة "الدفعة الخفيفة" لثيلر طريقة فعّالة لتشجيع السلوك المسؤول؟',
              'Yes, I think it is effective, because it makes the healthy choice the easier choice without forcing anyone. For example, taxes on high-sugar drinks and restricting junk food advertising near schools can change behavior while people are still free to choose.',
              'نعم، أعتقد أنها فعالة لأنها تجعل الاختيار الصحي هو الأسهل دون إجبار أحد. مثلًا الضرائب على المشروبات عالية السكر ومنع إعلانات الوجبات السريعة قرب المدارس يغيران السلوك مع بقاء الناس أحرارًا في الاختيار.'),
          ],
        },
        {
          type: 'tfng', items: [
            tf('Individuals with high self-efficacy are more likely to maintain healthy behaviors over time.', 'أصحاب الكفاءة الذاتية العالية أكثر احتمالًا للحفاظ على السلوك الصحي مع الوقت.', 'T',
              'The study found they “were significantly more likely to maintain healthy behaviors over time”.', 'الدراسة وجدت أنهم أكثر احتمالًا بشكل ملحوظ للحفاظ على السلوك الصحي.'),
            tf('The article argues that personal responsibility is the only factor that matters for health outcomes.', 'المقال يرى أن المسؤولية الشخصية هي العامل الوحيد المهم.', 'F',
              'The article also presents social and environmental influences and a shared-responsibility view.', 'المقال يعرض أيضًا التأثيرات الاجتماعية والبيئية ورأي المسؤولية المشتركة.'),
            tf('Structural barriers make it genuinely difficult for some people to make healthy choices.', 'العوائق الهيكلية تجعل من الصعب فعلًا على بعض الناس اتخاذ اختيارات صحية.', 'T',
              'They are “obstacles built into the environment that restrict genuine choice”.', 'هي عقبات في البيئة تقيّد الاختيار الحقيقي.'),
            tf('Governments have no role to play in helping individuals make better lifestyle choices.', 'الحكومات ليس لها دور في مساعدة الأفراد على اختيارات أفضل.', 'F',
              '“Governments, schools, families, and communities all have a role…” e.g. taxes on high-sugar drinks.', 'الحكومات والمدارس والأسر لها دور، مثل الضرائب على المشروبات عالية السكر.'),
            tf('The concept of “nudge” involves restricting people’s freedom to choose.', 'مفهوم "النَّدج" يعني تقييد حرية الناس في الاختيار.', 'F',
              'Nudges “can shift behavior without restricting freedom”.', 'الـ nudge يغيّر السلوك دون تقييد الحرية.'),
          ],
        },
        {
          type: 'vocab', key: '1-c  2-a  3-b  4-e  5-f  6-d  7-g', items: [
            v('agency', 'القدرة على الاختيار والفعل', 'the power to make choices and take independent action'),
            v('self-efficacy', 'الكفاءة الذاتية', 'the belief in one’s own capacity to succeed'),
            v('structural barriers', 'عوائق هيكلية', 'obstacles in the environment that limit genuine choice'),
            v('locus of control', 'مركز التحكم', 'a person’s belief about whether they control their own life'),
            v('resilience', 'المرونة النفسية', 'the ability to recover and adapt in the face of difficulty'),
            v('nudge', 'دفعة خفيفة / توجيه لطيف', 'a gentle push towards a certain behavior without force'),
            v('disempowering', 'مُضعِف / يسلب الإحساس بالقدرة', 'making someone feel less capable or in control'),
            v('impressionable', 'سهل التأثر', 'easily influenced by others'),
            v('proponents', 'المؤيدون', 'people who support an idea'),
            v('socioeconomic background', 'الخلفية الاجتماعية والاقتصادية', 'a person’s social and financial situation'),
          ],
        },
        {
          type: 'qa', title: 'Speaking – Small-Group Discussion', titleAr: 'المناقشة', items: [
            q('Discuss', 'To what extent is it fair to hold individuals responsible for their own poor health choices? Consider access to resources, education, and social influence.', 'إلى أي مدى من العدل تحميل الأفراد مسؤولية اختياراتهم الصحية السيئة؟',
              'From my perspective, it is only partly fair. People with good education, money and safe places to exercise can be held more responsible. However, someone with limited income or no access to healthy food faces structural barriers, so society and government should share the responsibility.',
              'من وجهة نظري، هذا عادل جزئيًا فقط. من لديه تعليم جيد ومال وأماكن آمنة للرياضة يمكن تحميله مسؤولية أكبر، أما من لديه دخل محدود أو لا يصل لطعام صحي فيواجه عوائق هيكلية، لذلك يجب أن يشارك المجتمع والحكومة في المسؤولية.'),
          ],
        },
        {
          type: 'writing', title: 'Writing Task – Analytical Paragraph (150–180 words)', task: 'To what extent is personal responsibility important in maintaining a healthy lifestyle? Use: I believe that… / This is because… / The text shows that… / However,… / It’s argued that… / It’s suggested that…', taskAr: 'إلى أي مدى تُعد المسؤولية الشخصية مهمة للحفاظ على نمط حياة صحي؟', words: true,
          model: 'I believe that personal responsibility is very important in maintaining a healthy lifestyle, but it cannot work alone. This is because healthy habits such as exercising, eating nutritiously and sleeping well depend on our daily decisions. The text shows that people who believe in their ability to make positive changes are significantly more likely to maintain healthy behaviors over time, regardless of their socioeconomic background. It’s argued that taking ownership builds confidence, resilience and a sense of purpose. However, personal choices are not always completely free. It’s suggested that structural barriers, such as neighborhoods with no safe parks or families with limited income, make healthy choices genuinely difficult. In addition, advertising puts enormous pressure on teenagers, who are at an impressionable stage. For this reason, governments and schools should support individuals through policies like taxes on high-sugar drinks and campaigns that promote physical activity. In conclusion, personal responsibility is the starting point of a healthy life, but it is most effective when it is shared and supported by society.',
          modelAr: 'أعتقد أن المسؤولية الشخصية مهمة جدًا للحفاظ على نمط حياة صحي، لكنها لا تنجح وحدها؛ لأن العادات الصحية مثل الرياضة والأكل المغذي والنوم الجيد تعتمد على قراراتنا اليومية. ويوضح النص أن من يؤمنون بقدرتهم على التغيير الإيجابي أكثر احتمالًا للحفاظ على السلوك الصحي بغض النظر عن خلفيتهم. ويُقال إن تحمل المسؤولية يبني الثقة والمرونة والإحساس بالهدف. لكن الاختيارات الشخصية ليست حرة تمامًا دائمًا؛ إذ يُشار إلى أن العوائق الهيكلية – مثل الأحياء بلا حدائق آمنة أو الأسر محدودة الدخل – تجعل الاختيار الصحي صعبًا فعلًا. كما تضغط الإعلانات بقوة على المراهقين في مرحلة سهلة التأثر. ولهذا يجب أن تدعم الحكومات والمدارس الأفراد بسياسات مثل الضرائب على المشروبات السكرية وحملات تشجيع النشاط البدني. وفي الختام، المسؤولية الشخصية هي نقطة البداية للحياة الصحية، لكنها أكثر فعالية عندما يشاركها ويدعمها المجتمع.',
        },
        {
          type: 'tip', items: [
            'المقال فيه 3 وجهات نظر: ① Personal responsibility (الفرد مسؤول) ② Social & environmental influences (الظروف والمجتمع) ③ Shared responsibility (مسؤولية مشتركة + nudge). أسئلة كتير بتسأل "which perspective…".',
            'لو السؤال قال "only factor" أو "entirely" أو "no role" غالبًا الإجابة False لأن المقال متوازن.',
            'كلمات لازم تحفظها بالتعريف: agency – self-efficacy – locus of control – structural barriers – nudge – disempowering.',
          ],
        },
      ],
    },

    /* ======================= 1.4 ======================= */
    {
      id: '1.4', section: 'Section B: Shared Responsibility', title: 'Understanding Mental Health', titleAr: 'فهم الصحة النفسية',
      blocks: [
        {
          type: 'text', title: 'What it means to live under pressure in modern life', titleAr: 'معنى العيش تحت الضغط في الحياة الحديثة', numbered: false, paras: [
            p('Modern teenagers face increasing pressure from many aspects of daily life. Academic demands, social expectations, and consistent exposure to digital media can affect how they think, feel, and behave.',
              'يواجه المراهقون اليوم ضغطًا متزايدًا من جوانب كثيرة في الحياة اليومية. فالمتطلبات الدراسية والتوقعات الاجتماعية والتعرض المستمر للإعلام الرقمي يمكن أن تؤثر على طريقة تفكيرهم وشعورهم وتصرفهم.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion in groups of four', titleAr: 'سؤال البحث والمناقشة', items: [
            q('Analyze', 'What are the main sources of stress in teenagers’ lives today, and how do digital habits change the way they experience that stress?', 'ما المصادر الرئيسية للضغط في حياة المراهقين اليوم؟ وكيف تغيّر العادات الرقمية طريقة شعورهم به؟',
              'The main sources are exams and academic demands, family expectations, social pressure and comparison with others. Digital habits make stress continuous: notifications, late-night scrolling and online comparison mean teenagers rarely have time to rest or switch off.',
              'المصادر الرئيسية هي الامتحانات والمتطلبات الدراسية، وتوقعات الأسرة، والضغط الاجتماعي، والمقارنة بالآخرين. والعادات الرقمية تجعل الضغط مستمرًا: الإشعارات والتصفح ليلًا والمقارنة على الإنترنت تجعل المراهق نادرًا ما يرتاح أو يفصل.'),
            q('Analyze', 'How might school, family, and social media affect teenagers’ mental health?', 'كيف تؤثر المدرسة والأسرة والسوشيال ميديا على الصحة النفسية للمراهقين؟',
              'School can cause exam stress; family can either support teenagers or add pressure through high expectations; social media can cause comparison, low self-esteem and poor sleep.',
              'المدرسة قد تسبب ضغط الامتحانات، والأسرة قد تدعم المراهق أو تضيف ضغطًا بالتوقعات العالية، والسوشيال ميديا قد تسبب المقارنة وانخفاض تقدير الذات وقلة النوم.'),
            q('Explain', 'How do teenagers usually deal with stress?', 'كيف يتعامل المراهقون عادة مع الضغط؟',
              'Some talk to family or friends, play sports or pray, while others escape to their phones, games or sleep, which may hide the stress without solving it.',
              'البعض يتحدث مع الأسرة أو الأصدقاء أو يمارس الرياضة أو يصلي، بينما يهرب آخرون إلى الموبايل أو الألعاب أو النوم، وهذا قد يخفي الضغط دون حله.'),
            q('Evaluate', 'To what extent can media affect teenagers’ behavior and feelings?', 'إلى أي مدى يمكن أن يؤثر الإعلام على سلوك المراهقين ومشاعرهم؟',
              'To a large extent, because teenagers spend many hours online and are still forming their identity, so the images and messages they see can shape how they feel about themselves and how they act.',
              'إلى حد كبير، لأن المراهقين يقضون ساعات طويلة على الإنترنت وما زالوا يكوّنون هويتهم، فالصور والرسائل التي يرونها تشكّل شعورهم تجاه أنفسهم وتصرفاتهم.'),
          ],
        },
        {
          type: 'listening', title: 'Listening – Under Pressure: Understanding Stress and Mental Health in Egyptian Teenagers', note: LISTEN_NOTE, groups: [
            {
              title: 'Listen and answer the following questions.', items: [
                { tag: 'Explain', q: 'According to the study, what percentage of teenagers reported high stress during exams? What were the four main causes?', qAr: 'وفقًا للدراسة، ما نسبة المراهقين الذين أبلغوا عن ضغط عالٍ أثناء الامتحانات؟ وما الأسباب الأربعة الرئيسية؟', a: '68% of participants reported moderate to high stress during examination periods. The four main causes were: academic pressure (82%), social media comparison (61%), insufficient sleep (57%) and family expectations (49%).', aAr: '68% من المشاركين أفادوا بضغط متوسط إلى عالٍ في فترات الامتحانات. والأسباب الأربعة: الضغط الدراسي (82%)، والمقارنة على السوشيال ميديا (61%)، وقلة النوم (57%)، وتوقعات الأسرة (49%).' },
                { tag: 'Analyze', q: 'What specific finding links physical activity to stress levels? What does “controlling for academic performance variables” mean?', qAr: 'ما النتيجة التي تربط النشاط البدني بمستويات الضغط؟ وماذا تعني عبارة "ضبط متغيرات الأداء الدراسي"؟', a: 'Teenagers who did regular physical activity (at least 30 minutes, four or more times a week) reported stress levels that were, on average, 34% lower than their sedentary peers. “Controlling for academic performance variables” means the researchers removed the effect of students’ grades from the comparison, so the link between activity and stress is not simply because active students also have better marks.', aAr: 'المراهقون الذين يمارسون نشاطًا بدنيًا منتظمًا (30 دقيقة على الأقل 4 مرات أو أكثر أسبوعيًا) كان الضغط لديهم أقل بنسبة 34% في المتوسط من أقرانهم الخاملين. ومعنى العبارة: إن الباحثين استبعدوا تأثير درجات الطلاب من المقارنة، بحيث تكون العلاقة بين النشاط والضغط حقيقية وليست لمجرد أن الطلاب النشيطين درجاتهم أعلى.' },
                { tag: 'Evaluate', q: 'How did collectivist and individualistic students differ in their coping strategies? Which approach was more effective in your opinion?', qAr: 'كيف اختلف الطلاب ذوو التوجه الجماعي عن ذوي التوجه الفردي في طرق التكيف؟ وأيهما أكثر فعالية في رأيك؟', a: 'Students from collectivist families were more likely to seek emotional support from parents or siblings, while students from individualistic homes relied on individual strategies such as listening to music, exercising alone or spending time in nature. The study found neither approach universally more effective; what mattered most was the availability and quality of support networks. In my opinion, a mix of both is best: family support plus personal habits like exercise.', aAr: 'طلاب الأسر الجماعية يطلبون الدعم العاطفي من الوالدين أو الإخوة، وطلاب البيئات الفردية يعتمدون على طرق فردية مثل الموسيقى أو الرياضة وحدهم أو الطبيعة. الدراسة وجدت أن لا أسلوب منهما أفضل دائمًا؛ الأهم هو توفر شبكات الدعم وجودتها. ورأيي أن المزج بينهما أفضل: دعم الأسرة مع عادات شخصية كالرياضة.' },
                { tag: 'Analyze', q: 'What difference did researchers find in access to school counseling? What type of further research did they call for, and why?', qAr: 'ما الفرق الذي وجده الباحثون في الحصول على الإرشاد المدرسي؟ وما نوع البحث الإضافي الذي طالبوا به ولماذا؟', a: '74% of urban schools offered some form of counseling, but only 31% of rural schools did. The study concluded that targeted mental health support programs in schools are needed, because they could meaningfully reduce stress among teenagers, especially where counseling is not available.', aAr: '74% من مدارس الحضر تقدم شكلًا من الإرشاد مقابل 31% فقط في مدارس الريف. وخلصت الدراسة إلى الحاجة لبرامج دعم نفسي موجّهة في المدارس لأنها يمكن أن تقلل الضغط عند المراهقين بشكل ملموس، خاصة حيث لا يتوفر الإرشاد.' },
              ],
            },
          ],
        },
        {
          type: 'qa', title: 'JRE & Speaking', titleAr: 'أسئلة JRE والمحادثة', items: [
            q('JRE', 'To what extent can a single study provide sufficient evidence for drawing conclusions about teenage mental health? Defend your position with reasons and evidence.', 'إلى أي مدى يمكن لدراسة واحدة أن تقدم دليلًا كافيًا لاستنتاجات عن الصحة النفسية للمراهقين؟',
              'A single study is useful but not sufficient. This study had 450 students aged 14–17, which is a small sample compared to all Egyptian teenagers, and it relied on what students reported about themselves. To draw strong conclusions, we need several studies with larger samples, different regions and different methods.',
              'الدراسة الواحدة مفيدة لكنها غير كافية. هذه الدراسة شملت 450 طالبًا بين 14 و17 سنة، وهي عينة صغيرة مقارنة بكل مراهقي مصر، واعتمدت على ما قاله الطلاب عن أنفسهم. ولاستنتاجات قوية نحتاج دراسات عديدة بعينات أكبر ومناطق وطرق مختلفة.'),
            q('JRE', 'To what extent do cultural perspectives influence the interpretation of mental health data? Support your answer with evidence.', 'إلى أي مدى تؤثر وجهات النظر الثقافية على تفسير بيانات الصحة النفسية؟',
              'To a large extent. In some cultures, people may not talk openly about stress or may see it as a private family matter, so they report fewer symptoms. Also, collectivist students may cope by talking to family, while individualistic students may prefer individual activities, so the same data can be understood differently.',
              'إلى حد كبير. في بعض الثقافات قد لا يتحدث الناس بصراحة عن الضغط أو يعتبرونه أمرًا عائليًا خاصًا فيبلّغون عن أعراض أقل. كما أن الطلاب ذوي التوجه الجماعي قد يتكيفون بالحديث مع الأسرة بينما يفضل الفرديون أنشطة فردية، فتُفهم نفس البيانات بشكل مختلف.'),
            q('Discuss', 'Which is more effective for managing stress: family support or individual activities?', 'أيهما أكثر فعالية في التحكم في الضغط: دعم الأسرة أم الأنشطة الفردية؟',
              'I think family support is more effective in Egyptian culture, because talking to parents or siblings makes us feel understood and less alone. However, individual activities such as sport or reading are a good addition.',
              'أعتقد أن دعم الأسرة أكثر فعالية في الثقافة المصرية لأن الحديث مع الوالدين أو الإخوة يجعلنا نشعر بأننا مفهومون وأقل وحدة، لكن الأنشطة الفردية كالرياضة والقراءة إضافة جيدة.'),
            q('Discuss', 'What questions would you still need to answer before fully trusting these results? Explain why each question matters.', 'ما الأسئلة التي تحتاج إجابتها قبل أن تثق تمامًا في النتائج؟',
              '1) Was the sample large and varied enough? – to know if the results apply to all teenagers. 2) How was stress measured? – self-reports can be exaggerated or hidden. 3) Who did the research and why? – to check for bias. 4) Have other studies found similar results? – to confirm the findings.',
              '1) هل العينة كبيرة ومتنوعة بما يكفي؟ لنعرف هل النتائج تنطبق على كل المراهقين. 2) كيف قيس الضغط؟ لأن الإجابات الذاتية قد تكون مبالغًا فيها. 3) من أجرى البحث ولماذا؟ لاكتشاف التحيز. 4) هل وجدت دراسات أخرى نتائج مشابهة؟ لتأكيد النتائج.'),
          ],
        },
        { type: 'grammar', ref: 'conditionals' },
        {
          type: 'qa', title: 'Grammar in Context – “If” conditionals', titleAr: 'تدريبات الشرط – محلولة', items: [
            q('Complete', 'A1. If teenagers exercise regularly, they ……', 'أكمل', 'If teenagers exercise regularly, they will feel less stressed / they may sleep better.', 'الشرط الأول: If + مضارع ← will/may + فعل. إذا مارس المراهقون الرياضة بانتظام، سيشعرون بضغط أقل.'),
            q('Complete', 'A2. If schools had offered health support earlier, fewer students …… stress.', 'أكمل', 'If schools had offered health support earlier, fewer students would have suffered from stress.', 'الشرط الثالث: If + had + p.p ← would have + p.p. لو كانت المدارس قدمت دعمًا صحيًا مبكرًا، لعانى عدد أقل من الطلاب من الضغط.'),
            q('Complete', 'A3. If social media were less popular, teenagers …… less pressure.', 'أكمل', 'If social media were less popular, teenagers would feel less pressure.', 'الشرط الثاني: If + ماضٍ ← would + فعل. لو كانت السوشيال ميديا أقل شعبية، لشعر المراهقون بضغط أقل.'),
            q('Write', 'B. Write THREE sentences about mental health in school life. Use conditional forms.', 'اكتب 3 جمل عن الصحة النفسية في المدرسة بأنواع الشرط.',
              '1) If students take short breaks, they will concentrate better.\n2) If every school had a counselor, students would feel more supported.\n3) If I had slept earlier before the exam, I would have felt less anxious.',
              '1) إذا أخذ الطلاب استراحات قصيرة، سيركزون أفضل. 2) لو كان في كل مدرسة أخصائي نفسي، لشعر الطلاب بدعم أكبر. 3) لو كنت نمت مبكرًا قبل الامتحان، لشعرت بقلق أقل.'),
          ],
        },
        {
          type: 'tip', items: [
            'الشرط مع hedging: استخدم may/might/could بدل will علشان تبقى حذر: If schools offer counseling, stress levels may fall.',
            'Type 2 مع were لكل الأشخاص: If social media were less popular… (أسلوب رسمي).',
            'Type 3 = ندم/نقد للماضي: If the study had included more schools, the findings would have been more conclusive.',
          ],
        },
      ],
    },

    /* ======================= 1.5 ======================= */
    {
      id: '1.5', section: 'Summative Assessment', title: 'Summative Assessment', titleAr: 'التقييم الختامي للوحدة الأولى',
      blocks: [
        {
          type: 'list', title: 'Writing Frame — Complete and Expand Each Sentence Starter', titleAr: 'إطار الكتابة', items: [
            p('The issue of …… is widely discussed today. This paragraph examines …… using evidence from the text.', 'قضية …… تُناقش على نطاق واسع اليوم. تتناول هذه الفقرة …… باستخدام أدلة من النص.'),
            p('Firstly, …… This suggests that ……', 'أولًا …… وهذا يشير إلى أن ……'),
            p('The text shows that …… Furthermore, …… This indicates that ……', 'يوضح النص أن …… علاوة على ذلك …… وهذا يدل على أن ……'),
            p('However, …… In contrast, the text highlights that ……', 'لكن …… وعلى العكس، يبرز النص أن ……'),
            p('Overall, it can be argued that …… because ……', 'بشكل عام، يمكن القول إن …… لأن ……'),
          ],
        },
        {
          type: 'writing', title: 'A. What does it mean to live a good life in today’s world?', task: 'Write an analytical paragraph of (150-180) words: What does it mean to live a good life in today’s world?', taskAr: 'ماذا يعني أن تعيش حياة جيدة في عالم اليوم؟', words: true,
          model: 'The issue of what makes a good life is widely discussed today. This paragraph examines the meaning of living well using evidence from the texts in this unit. Firstly, a good life depends on healthy daily habits. The text shows that teenagers need at least 60 minutes of physical activity a day and eight to ten hours of sleep, because exercise releases endorphins and sleep supports emotional control. This suggests that well-being starts with how we look after our bodies. Furthermore, a good life requires a healthy mind and strong relationships. Spending face-to-face time with friends and family reduces loneliness and builds resilience. However, living well is not only a personal matter. In contrast, the text highlights that structural barriers and social media pressure can limit people’s genuine choices and create unrealistic expectations. Overall, it can be argued that a good life today means keeping a balance between body, mind and relationships, because no single habit can guarantee well-being on its own.',
          modelAr: 'قضية ما يجعل الحياة جيدة تُناقش كثيرًا اليوم، وتتناول هذه الفقرة معنى العيش الجيد بأدلة من نصوص الوحدة. أولًا، الحياة الجيدة تعتمد على عادات يومية صحية؛ فالنص يوضح أن المراهقين يحتاجون 60 دقيقة نشاط يوميًا و8–10 ساعات نوم، لأن الرياضة تفرز الإندورفين والنوم يدعم التحكم في المشاعر. وهذا يشير إلى أن الرفاهية تبدأ من رعاية أجسامنا. علاوة على ذلك، تتطلب الحياة الجيدة عقلًا سليمًا وعلاقات قوية؛ فقضاء وقت وجهًا لوجه مع الأصدقاء والعائلة يقلل الوحدة ويبني المرونة. لكن العيش الجيد ليس أمرًا شخصيًا فقط؛ فالنص يبرز أن العوائق الهيكلية وضغط السوشيال ميديا قد يحدّان من الاختيارات ويخلقان توقعات غير واقعية. بشكل عام، يمكن القول إن الحياة الجيدة اليوم تعني التوازن بين الجسم والعقل والعلاقات، لأنه لا توجد عادة واحدة تضمن الرفاهية وحدها.',
        },
        {
          type: 'writing', title: 'B. Should social media be held responsible for influencing our lifestyle choices?', task: 'Write an analytical paragraph of (150-180) words: Should social media be held responsible for influencing our lifestyle choices?', taskAr: 'هل يجب تحميل السوشيال ميديا مسؤولية التأثير على اختيارات نمط حياتنا؟', words: true,
          model: 'The issue of social media’s influence on our lifestyles is widely discussed today. This paragraph examines whether social media should be held responsible, using evidence from the texts. Firstly, social media clearly shapes how teenagers think and feel. Many posts show only “perfect” moments, which creates the highlight-reel effect and encourages unfair social comparison. This suggests that platforms can push young people towards unrealistic expectations. Furthermore, brands invest billions in campaigns that target teenagers at an impressionable stage, which indicates that our choices are not always completely free. However, social media cannot be blamed for everything. The text highlights that individuals with high self-efficacy are more likely to maintain healthy behaviors, so users also have the power to choose what they follow and how long they spend online. Overall, it can be argued that social media should share the responsibility, because it influences our choices strongly, but users must also develop media literacy and make mindful decisions.',
          modelAr: 'تأثير السوشيال ميديا على أنماط حياتنا قضية تُناقش كثيرًا. أولًا، السوشيال ميديا تشكّل بوضوح تفكير المراهقين ومشاعرهم؛ فكثير من المنشورات تعرض لحظات "مثالية" فقط، مما يخلق تأثير أبرز اللقطات ويشجع المقارنة غير العادلة، وهذا يدفع الشباب لتوقعات غير واقعية. كما تستثمر الشركات المليارات في حملات تستهدف المراهقين في مرحلة سهلة التأثر، أي أن اختياراتنا ليست حرة تمامًا. لكن لا يمكن لوم السوشيال ميديا على كل شيء؛ فالنص يبرز أن أصحاب الكفاءة الذاتية العالية أكثر قدرة على الحفاظ على السلوك الصحي، أي أن المستخدمين يستطيعون اختيار ما يتابعونه ومدة استخدامهم. بشكل عام، يجب أن تشارك السوشيال ميديا في المسؤولية لأنها تؤثر بقوة، لكن على المستخدمين أيضًا تنمية الوعي الإعلامي واتخاذ قرارات واعية.',
        },
        {
          type: 'writing', title: 'C. How do cultural differences shape our understanding of well-being?', task: 'Write an analytical paragraph of (150-180) words: How do cultural differences shape our understanding of well-being?', taskAr: 'كيف تشكّل الاختلافات الثقافية فهمنا للرفاهية؟', words: true,
          model: 'The issue of how culture shapes well-being is widely discussed today. This paragraph examines this question using evidence from the unit. Firstly, in collectivist cultures such as Egypt, well-being is often connected to family and community. Shared meals, family visits and religious occasions give people support and a sense of belonging. This suggests that being well means being connected to others. Furthermore, Egyptian teenagers often cope with stress by talking to their families, which indicates that relationships are a key part of mental health. However, in individualistic cultures such as the USA, well-being is more often linked to personal goals, individual fitness and independence. In contrast, people there may prefer individual activities to manage stress. Overall, it can be argued that culture changes what people see as a “good life”, because it shapes their values, routines and sources of support. Therefore, we should be careful not to judge other people’s well-being only by our own cultural standards.',
          modelAr: 'تأثير الثقافة على الرفاهية قضية مطروحة اليوم. أولًا، في الثقافات الجماعية مثل مصر ترتبط الرفاهية غالبًا بالأسرة والمجتمع؛ فالوجبات المشتركة والزيارات والمناسبات الدينية تمنح الدعم والانتماء، أي أن أن تكون بخير يعني أن تكون مرتبطًا بالآخرين. كما أن المراهقين المصريين يتعاملون مع الضغط غالبًا بالحديث مع أسرهم، مما يدل على أن العلاقات جزء أساسي من الصحة النفسية. أما في الثقافات الفردية مثل أمريكا فترتبط الرفاهية أكثر بالأهداف الشخصية واللياقة الفردية والاستقلال، وقد يفضل الناس أنشطة فردية لمواجهة الضغط. بشكل عام، الثقافة تغيّر ما يراه الناس "حياة جيدة" لأنها تشكّل قيمهم وروتينهم ومصادر دعمهم، لذلك يجب ألا نحكم على رفاهية الآخرين بمعاييرنا الثقافية فقط.',
        },
        {
          type: 'qa', title: 'Reflection Questions', titleAr: 'أسئلة التأمل – أفكار للإجابة', items: [
            q('Discuss', 'How have your views about lifestyle and well-being changed throughout this unit?', 'كيف تغيرت آراؤك عن نمط الحياة والرفاهية خلال الوحدة؟', 'I used to think well-being was only about physical health. Now I understand that sleep, relationships, mindful consumption and social factors are just as important.', 'كنت أظن أن الرفاهية صحة جسدية فقط، والآن أفهم أن النوم والعلاقات والاستهلاك الواعي والعوامل الاجتماعية بنفس الأهمية.'),
            q('Discuss', 'Which claims in the unit were based on solid evidence, and which were mostly opinion?', 'أي الادعاءات كانت مبنية على أدلة قوية وأيها رأي؟', 'Claims based on studies (WHO study, Sleep Medicine research, Journal of Health Psychology) had solid evidence, while the social media post (“Health is a choice, always”) was mostly biased opinion.', 'الادعاءات المبنية على دراسات (منظمة الصحة العالمية، أبحاث النوم، مجلة علم النفس الصحي) كانت قوية، أما منشور السوشيال ميديا فكان رأيًا متحيزًا في الغالب.'),
            q('Discuss', 'What new analytical or rhetorical skills have you developed?', 'ما المهارات التحليلية أو البلاغية التي اكتسبتها؟', 'I can now identify bias, intensifiers and rhetorical questions, rewrite biased sentences using hedging, and write JRE analytical paragraphs.', 'أصبحت أستطيع اكتشاف التحيز والكلمات المقوية والأسئلة البلاغية، وإعادة كتابة الجمل المتحيزة بلغة حذرة، وكتابة فقرات JRE تحليلية.'),
          ],
        },
      ],
    },
  ],
}
