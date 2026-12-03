import { p, q, mcq, tf, v, LISTEN_NOTE } from './h.js'

export const unit2 = {
  id: 2,
  concept: 'Experiences',
  title: 'Leisure Time',
  titleAr: 'وقت الفراغ',
  color: '#e76f51',
  overview: [
    {
      type: 'text', title: 'Unit Overview', titleAr: 'نظرة عامة على الوحدة', numbered: false, paras: [
        p('This unit explores the concept of experience by showing how young people choose to spend their leisure time and what those choices reveal about identity, values, responsibility and well-being. It examines four key leisure domains: screen-based activities, the creative arts, sports, and outdoor adventurous experiences, and considers the balance between passive and active leisure.',
          'تستكشف هذه الوحدة مفهوم "التجربة" من خلال توضيح كيف يختار الشباب قضاء وقت فراغهم، وما تكشفه هذه الاختيارات عن الهوية والقيم والمسؤولية والرفاهية. وتتناول أربعة مجالات رئيسية للترفيه: الأنشطة المعتمدة على الشاشات، والفنون الإبداعية، والرياضة، والتجارب المغامرة في الهواء الطلق، وتناقش التوازن بين الترفيه السلبي والنشط.'),
        p('You will evaluate how different forms of leisure affect mental health, academic performance, and social development. Through a research report, magazine articles, and a literary extract, you will practice reading critically, constructing JRE arguments, and writing analytically in context.',
          'ستقيّم كيف تؤثر أشكال الترفيه المختلفة على الصحة النفسية والأداء الدراسي والنمو الاجتماعي. ومن خلال تقرير بحثي ومقالات مجلات ومقتطف أدبي، ستتدرب على القراءة النقدية وبناء حجج JRE والكتابة التحليلية.'),
      ],
    },
    {
      type: 'table', title: 'The Leisure Spectrum — From Passive to Active', titleAr: 'طيف الترفيه من السلبي إلى النشط',
      head: ['Streaming', 'Social Media', 'Gaming', 'Creative Arts', 'Sport', 'Outdoor Exp.'],
      rows: [
        ['relaxing, sedentary', 'interactive but passive', 'cognitive stimulation', 'expressive, skill-building', 'physical, social', 'challenge, resilience'],
        ['Rest & Relaxation', 'Connection & Entertainment', 'Connection & Entertainment', 'Creativity & Self-expression', 'Physical & Mental Fitness', 'Growth & Resilience'],
      ],
      ar: 'كلما اتجهنا يمينًا في الجدول (من المشاهدة إلى المغامرة) زاد النشاط والفائدة على النمو والمرونة.',
    },
    {
      type: 'qa', title: 'Inquiry Question: How can young people manage their time between screens and real-life activities?', items: [
        q('Identify', 'Where would you place each leisure activity shown? Why?', 'أين تضع كل نشاط ترفيهي؟ ولماذا؟',
          'Streaming is the most passive because we only watch and relax; social media is interactive but still passive; gaming gives cognitive stimulation; creative arts and sport are active because we produce and move; outdoor experiences are the most active because they challenge us and build resilience.',
          'المشاهدة (Streaming) الأكثر سلبية لأننا نشاهد ونسترخي فقط؛ السوشيال ميديا تفاعلية لكنها سلبية؛ الألعاب تنشّط التفكير؛ الفنون والرياضة نشطة لأننا ننتج ونتحرك؛ والتجارب الخارجية الأكثر نشاطًا لأنها تتحدانا وتبني المرونة.'),
        q('Analyze', 'How far do you agree that passive leisure is less valuable than active leisure?', 'إلى أي مدى توافق أن الترفيه السلبي أقل قيمة من النشط؟',
          'I mostly agree, because active leisure builds skills, fitness and resilience. However, passive leisure is still useful for rest and relaxation, so the best choice is a healthy balance between the two.',
          'أوافق في الغالب لأن الترفيه النشط يبني المهارات واللياقة والمرونة، لكن الترفيه السلبي مفيد أيضًا للراحة والاسترخاء، فالأفضل هو التوازن بينهما.'),
      ],
    },
  ],
  lessons: [
    /* ======================= 2.1 ======================= */
    {
      id: '2.1', section: 'Section A: Leisure in a Digital World', title: 'Screen Time and Young People', titleAr: 'وقت الشاشة والشباب',
      blocks: [
        {
          type: 'text', title: 'What it means to navigate a screen-saturated world', titleAr: 'معنى أن تعيش في عالم مشبع بالشاشات', numbered: false, paras: [
            p('This research report explores how screen time affects teenagers’ mental health, self-image, and daily life. It also examines the benefits of taking breaks from screens and finding a healthy balance between online and offline activities.',
              'يستكشف هذا التقرير البحثي كيف يؤثر وقت الشاشة على الصحة النفسية للمراهقين وصورتهم عن أنفسهم وحياتهم اليومية. كما يتناول فوائد أخذ فترات راحة من الشاشات وإيجاد توازن صحي بين الأنشطة على الإنترنت وخارجه.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Questions & Discussion in pairs', titleAr: 'أسئلة البحث والمناقشة', items: [
            q('Explain', 'How does screen time affect teenagers’ mental health and social development?', 'كيف يؤثر وقت الشاشة على الصحة النفسية والنمو الاجتماعي للمراهقين؟',
              'Too much screen time, especially on social media, is linked to anxiety, loneliness and low self-esteem, and it reduces face-to-face time with friends and family, which is important for developing social skills.',
              'الإفراط في الشاشات، خاصة السوشيال ميديا، يرتبط بالقلق والوحدة وانخفاض تقدير الذات، ويقلل الوقت وجهًا لوجه مع الأصدقاء والأسرة، وهو مهم لتنمية المهارات الاجتماعية.'),
            q('Analyze', 'What is the difference between healthy and harmful screen use?', 'ما الفرق بين الاستخدام الصحي والضار للشاشات؟',
              'Healthy screen use is limited, purposeful and balanced with offline activities (learning, keeping in touch). Harmful use is excessive, uncontrolled and replaces sleep, exercise and real relationships.',
              'الاستخدام الصحي محدود وله هدف ومتوازن مع الأنشطة خارج الإنترنت (التعلم والتواصل). أما الضار فمفرط وغير منضبط ويحل محل النوم والرياضة والعلاقات الحقيقية.'),
            q('Analyze', 'Why do you think taking regular breaks from screens can improve teenagers’ well-being?', 'لماذا تعتقد أن أخذ فترات راحة من الشاشات يحسن رفاهية المراهقين؟',
              'Breaks rest the eyes and the brain, reduce comparison and stress, and give time for sleep, movement and real conversations, which all improve mood and concentration.',
              'الراحة تريح العين والمخ، وتقلل المقارنة والضغط، وتعطي وقتًا للنوم والحركة والحوار الحقيقي، وكلها تحسن المزاج والتركيز.'),
            q('Evaluate', 'Do you agree that teenagers should find a balance between online and offline activities? Why/Why not?', 'هل توافق أن على المراهقين إيجاد توازن بين الأنشطة على الإنترنت وخارجه؟',
              'Yes. Screens are useful for learning and communication, so banning them is unrealistic, but offline activities such as sport and creative hobbies offer benefits that screens cannot replicate. A balance gives teenagers the advantages of both.',
              'نعم. الشاشات مفيدة للتعلم والتواصل فمنعها غير واقعي، لكن الأنشطة خارج الإنترنت كالرياضة والهوايات الإبداعية تقدم فوائد لا تستطيع الشاشات تقديمها. التوازن يعطي المراهق مزايا الاثنين.'),
          ],
        },
        {
          type: 'listening', title: 'Listening – Screen Time and Young People (Research Report)', note: LISTEN_NOTE, groups: [
            {
              title: 'A. Choose the correct answer from a, b, c, or d', items: [
                { q: '1. What is the speaker’s main purpose in this text?', qAr: 'ما الهدف الرئيسي للمتحدث؟', opts: ['To prove that screens are completely harmful and should be banned.', 'To describe the problems of screen time and suggest ways to find a healthy balance.', 'To advertise the benefits of video gaming for teenagers.', 'To explain how social media platforms like TikTok work.'], a: 'b. To describe the problems of screen time and suggest ways to find a healthy balance.', aAr: 'الإجابة (b): وصف مشكلات وقت الشاشة واقتراح طرق للتوازن.' },
                { q: '2. According to the speaker, the most important message about screen use is ……', qAr: 'وفقًا للمتحدث، أهم رسالة عن استخدام الشاشات هي…', opts: ['screens are essential, so we should not worry about them.', 'the goal is to eliminate screen time completely', 'balance between screen use and offline activities is crucial', 'only social media is harmful, while gaming is always beneficial'], a: 'c. balance between screen use and offline activities is crucial', aAr: 'الإجابة (c): التوازن بين الشاشات والأنشطة خارجها أمر حاسم.' },
              ],
            },
            {
              title: 'B. Listen again and fill in the blanks.', titleAr: 'املأ الفراغات', items: [
                { q: 'Research consistently shows that taking regular breaks from screens can improve mood, (1) ……, and sleep quality. Outdoor activities and creative hobbies offer advantages that screens cannot (2) ……. Studies show that even short periods in nature can (3) …… feelings of stress. Experts recommend the “20-20-20 rule”: every 20 minutes, look at something (4) …… feet away for at least 20 seconds. Finally, young people who set clear boundaries, such as avoiding phones before bed, feel more in (5) …… of their habits.', qAr: 'تُظهر الأبحاث أن أخذ فترات راحة من الشاشات يحسن المزاج و(1)… وجودة النوم. والأنشطة الخارجية والهوايات الإبداعية تقدم مزايا لا تستطيع الشاشات (2)… . وحتى فترات قصيرة في الطبيعة يمكن أن (3)… الشعور بالضغط. قاعدة 20-20-20: كل 20 دقيقة انظر لشيء على بعد (4)… قدمًا لمدة 20 ثانية. والشباب الذين يضعون حدودًا واضحة يشعرون بـ(5)… أكبر في عاداتهم.', a: '(1) concentration   (2) replicate   (3) (significantly) reduce   (4) 20   (5) control', aAr: '(1) التركيز – (2) تكرر/تستنسخ – (3) تقلل (بشكل كبير) – (4) 20 قدمًا (قاعدة 20-20-20) – (5) تحكم: يشعرون بتحكم أكبر في عاداتهم.' },
              ],
            },
            {
              title: 'Listen again and answer the following questions.', items: [
                { tag: 'Identify', q: 'According to the audio, how long do teenagers spend on screens each day, not including school time?', qAr: 'كم يقضي المراهقون على الشاشات يوميًا بدون وقت المدرسة؟', a: 'About seven hours a day.', aAr: 'حوالي 7 ساعات يوميًا في المتوسط، وهذا لا يشمل وقت الشاشة الخاص بالمدرسة.' },
                { tag: 'Analyze', q: 'What does the audio say about the effect of social media on self-esteem? Use evidence from the audio.', qAr: 'ماذا يقول التسجيل عن تأثير السوشيال ميديا على تقدير الذات؟', a: 'It can harm self-esteem. Platforms like Instagram and TikTok show carefully chosen images of people’s lives, so young users compare themselves negatively to others. This can give them “a wrong sense of their own worth and appearance”, and the pressure to gain likes and followers can make them feel “never good enough”, so they may withdraw from real-world social activities.', aAr: 'يمكن أن تضر تقدير الذات؛ فمنصات مثل إنستجرام وتيك توك تعرض صورًا مختارة بعناية، فيقارن الشباب أنفسهم بالآخرين بشكل سلبي، مما يعطيهم إحساسًا خاطئًا بقيمتهم ومظهرهم، وضغط الحصول على الإعجابات والمتابعين يجعلهم يشعرون أنهم "ليسوا جيدين بما يكفي أبدًا" فينسحبون من الأنشطة الاجتماعية الواقعية.' },
                { tag: 'Analyze', q: 'What positive effects of gaming does the audio mention? What are the risks?', qAr: 'ما التأثيرات الإيجابية للألعاب التي يذكرها التسجيل؟ وما مخاطرها؟', a: 'Positive effects: gaming can develop problem-solving skills, hand-eye coordination and teamwork. Risks: when it becomes addictive (a person cannot stop even when they want to), it can interfere with sleep, schoolwork and real-world relationships; the WHO recognized gaming disorder as a mental health condition in 2019.', aAr: 'الإيجابيات: تنمّي مهارات حل المشكلات والتنسيق بين اليد والعين والعمل الجماعي. المخاطر: عندما تصبح إدمانًا (لا يستطيع الشخص التوقف حتى لو أراد) تؤثر على النوم والدراسة والعلاقات الواقعية، واعترفت منظمة الصحة العالمية باضطراب الألعاب كحالة نفسية عام 2019.' },
                { tag: 'Identify', q: 'What is the audio’s key message about screen time and balance?', qAr: 'ما الرسالة الأساسية عن وقت الشاشة والتوازن؟', a: 'Screens are not completely bad, but balance between screen use and offline activities is crucial.', aAr: 'الشاشات ليست سيئة تمامًا، لكن التوازن بين استخدامها والأنشطة خارجها أمر حاسم.' },
                { tag: 'Explain', q: 'The ‘20-20-20 rule’ in your own words.', qAr: 'اشرح قاعدة 20-20-20 بأسلوبك.', a: 'Every twenty minutes of screen use, you should look at something about twenty feet (six metres) away for at least twenty seconds to rest your eyes.', aAr: 'كل 20 دقيقة على الشاشة، انظر لشيء على بعد حوالي 20 قدمًا (6 أمتار) لمدة 20 ثانية على الأقل لتريح عينيك.' },
              ],
            },
          ],
        },
        {
          type: 'tfng', note: 'العبارة الأولى محلولة في الكتاب كمثال. التبرير من نص التسجيل.', items: [
            tf('Teenagers spend an average of seven hours on screens, including school screen time.', 'يقضي المراهقون في المتوسط 7 ساعات على الشاشات شاملة وقت المدرسة.', 'F', 'The seven-hour figure excludes school screen time.', 'رقم السبع ساعات لا يشمل وقت الشاشة في المدرسة.'),
            { s: 'Heavy social media use is linked to increased anxiety and loneliness.', sAr: 'الاستخدام المكثف للسوشيال ميديا مرتبط بزيادة القلق والوحدة.', a: 'T', j: '“Studies suggest that heavy social media use is linked to increased feelings of anxiety, loneliness, and depression.”', jAr: 'التسجيل يقول إن الدراسات تشير إلى أن الاستخدام المكثف مرتبط بزيادة القلق والوحدة والاكتئاب.' },
            { s: 'The WHO recognized gaming disorder as a mental health condition in 2019.', sAr: 'اعترفت منظمة الصحة العالمية باضطراب الألعاب كحالة نفسية عام 2019.', a: 'T', j: '“The World Health Organization officially recognized gaming disorder as a mental health condition in 2019.”', jAr: 'التسجيل: اعترفت منظمة الصحة العالمية رسميًا باضطراب الألعاب كحالة نفسية عام 2019.' },
            tf('Taking regular breaks from screens can improve mood and sleep quality.', 'أخذ فترات راحة منتظمة من الشاشات يمكن أن يحسن المزاج وجودة النوم.', 'T', '“Research consistently shows that taking regular breaks from screens can improve mood, concentration, and sleep quality.”', 'التسجيل يقول إن الأبحاث تُظهر أن الراحة من الشاشات تحسن المزاج وجودة النوم.'),
            { s: 'All forms of screen time are equally harmful to mental health.', sAr: 'كل أشكال وقت الشاشة ضارة بنفس الدرجة للصحة النفسية.', a: 'F', j: '“The key message from researchers is not that screens are entirely harmful … but that balance matters.” The audio also mentions positive effects of gaming.', jAr: 'التسجيل يذكر فوائد للألعاب بجانب المخاطر، ورسالته التوازن وليس أن كل الشاشات ضارة.' },
          ],
        },
        {
          type: 'vocab', key: '1-c  2-d  3-b  4-e  5-a  6-g  7-h  8-f', items: [
            v('replicate', 'يكرر / يستنسخ', 'to copy something exactly or produce something similar', 'Outdoor activities offer advantages that screens cannot replicate.'),
            v('interfere', 'يتدخل / يعيق', 'to affect a situation in a negative way or stop something from working properly', 'Late-night scrolling can interfere with sleep.'),
            v('fulfilling', 'مُرضٍ / يشعرك بالإنجاز', 'making you feel happy, satisfied, and complete'),
            v('mindful', 'واعٍ / منتبه', 'paying conscious attention to the present moment'),
            v('boundaries', 'حدود', 'limits or rules that show what is acceptable or allowed', 'Set clear boundaries, such as avoiding phones before bed.'),
            v('withdraw', 'ينسحب / يبتعد', 'to take or move out or back, or to remove'),
            v('addictive', 'يسبب الإدمان', 'causing a very strong need or desire to keep doing or using something'),
            v('anxiety', 'قلق', 'an uncomfortable feeling of nervousness or worry about something that is happening'),
          ],
        },
        {
          type: 'qa', title: 'Write TWO sentences using the vocabulary', items: [
            q('Write', 'Sentence 1', '', 'Checking notifications at night can interfere with your sleep and increase anxiety.', 'متابعة الإشعارات ليلًا قد تعيق نومك وتزيد القلق.'),
            q('Write', 'Sentence 2', '', 'Setting clear boundaries for screen use makes free time more fulfilling.', 'وضع حدود واضحة لاستخدام الشاشات يجعل وقت الفراغ أكثر إرضاءً.'),
          ],
        },
        {
          type: 'table', title: 'Screen Time Around the World', head: ['Country', 'Screen Time Trends', 'What Egypt Can Learn'],
          rows: [
            ['Egypt', 'increasing screen time; social media popular; limited outdoor space in cities', 'create safer outdoor spaces'],
            ['Finland', 'less screen time; more outdoor activities; excellent education system', 'balance screens with nature'],
            ['USA', 'high screen time; growing concern about mental health', 'provide mental health education'],
          ],
        },
        {
          type: 'qa', title: 'Compare and Contrast', items: [
            q('Analyze', 'How might cultural values in Egypt influence screen time habits?', 'كيف قد تؤثر القيم الثقافية في مصر على عادات استخدام الشاشات؟',
              'Egyptians value family connection, so many teenagers use WhatsApp and social media to stay in touch with relatives. Families also spend evenings together watching series, while limited outdoor spaces in cities push young people towards screens.',
              'المصريون يقدّرون الروابط الأسرية، فكثير من المراهقين يستخدمون واتساب والسوشيال ميديا للتواصل مع الأقارب، كما تقضي الأسر السهرات معًا أمام المسلسلات، وقلة المساحات المفتوحة في المدن تدفع الشباب للشاشات.'),
            q('Analyze', 'What can Egypt learn from countries that have lower screen time?', 'ماذا يمكن أن تتعلم مصر من الدول ذات وقت الشاشة الأقل؟',
              'From Finland, Egypt can learn to balance screens with nature by creating safer parks and outdoor spaces and including more outdoor activities in school life.',
              'من فنلندا يمكن أن تتعلم مصر موازنة الشاشات بالطبيعة عبر إنشاء حدائق ومساحات خارجية آمنة وزيادة الأنشطة الخارجية في المدارس.'),
            q('Analyze', 'What unique challenges do Egyptian teenagers face regarding screen time?', 'ما التحديات الخاصة التي يواجهها المراهقون المصريون؟',
              'Crowded cities with limited outdoor space, hot weather in summer, long study hours and private lessons, and the popularity of social media all make it harder to reduce screen time.',
              'المدن المزدحمة ذات المساحات المحدودة، والجو الحار صيفًا، وساعات المذاكرة الطويلة والدروس الخصوصية، وانتشار السوشيال ميديا، كلها تصعّب تقليل وقت الشاشة.'),
          ],
        },
        {
          type: 'qa', title: 'Speaking – Build your Ideas', titleAr: 'المحادثة – عبارات مفيدة: From my perspective… / The evidence suggests that… / I would argue that…, although I acknowledge that…', items: [
            q('Explain', 'What do you enjoy doing in your free time? How do you decide the way you spend your leisure time?', 'ماذا تحب أن تفعل في وقت فراغك؟',
              'From my perspective, I enjoy playing football and drawing. I decide according to my energy and homework: after a long study day I prefer something active to refresh my mind.',
              'من وجهة نظري، أحب كرة القدم والرسم، وأختار حسب طاقتي وواجباتي: بعد يوم مذاكرة طويل أفضّل نشاطًا حركيًا ينعش ذهني.'),
            q('Evaluate', 'Do you think screen time counts as a leisure activity? Why or why not?', 'هل تعتبر وقت الشاشة نشاطًا ترفيهيًا؟',
              'I would argue that it does count, although I acknowledge that it is mostly passive leisure. Watching a series helps us relax, but it does not build skills or fitness like active leisure.',
              'أرى أنه يُعتبر ترفيهًا، رغم أنني أعترف بأنه ترفيه سلبي في الغالب؛ فمشاهدة مسلسل تساعد على الاسترخاء لكنها لا تبني المهارات أو اللياقة.'),
          ],
        },
        {
          type: 'writing', title: 'Presentation Task – Topic B', task: 'Do the benefits of gaming outweigh the risks for young people today? Present both sides of the argument and give your own opinion with a reason.', taskAr: 'هل فوائد الألعاب الإلكترونية أكبر من مخاطرها على الشباب اليوم؟ اعرض الجانبين ورأيك.',
          model: 'Good morning, everyone. Today I will discuss whether the benefits of gaming outweigh its risks.\nOn the one hand, gaming can be useful. Many games improve problem-solving, quick thinking and teamwork, and online games allow friends to stay connected.\nOn the other hand, gaming can be harmful when it is excessive. It can become addictive, interfere with sleep and studying, and reduce physical activity. In fact, the WHO now recognizes gaming disorder as a mental health condition.\nIn conclusion, I believe that the risks are greater than the benefits for many teenagers, because most young people find it difficult to stop. However, if gaming is limited and balanced with offline activities, it can be a positive part of leisure time. Thank you for listening.',
          modelAr: 'صباح الخير. سأناقش اليوم هل فوائد الألعاب أكبر من مخاطرها. من ناحية، الألعاب مفيدة: كثير منها يحسن حل المشكلات وسرعة التفكير والعمل الجماعي، والألعاب الأونلاين تبقي الأصدقاء على تواصل. ومن ناحية أخرى، الألعاب ضارة عند الإفراط: قد تسبب الإدمان وتعيق النوم والمذاكرة وتقلل النشاط البدني، بل إن منظمة الصحة العالمية تعترف الآن باضطراب الألعاب كحالة نفسية. في الختام، أعتقد أن المخاطر أكبر لكثير من المراهقين لأن معظمهم يجدون صعوبة في التوقف، لكن إذا كانت الألعاب محدودة ومتوازنة مع أنشطة أخرى فقد تكون جزءًا إيجابيًا من وقت الفراغ. شكرًا لاستماعكم.',
        },
        {
          type: 'writing', title: 'Writing Task – Five sentences', task: 'Choose ONE topic and write five (5) sentences: To what extent is screen time more harmful than beneficial for teenagers?', taskAr: 'إلى أي مدى يُعد وقت الشاشة ضارًا أكثر منه مفيدًا للمراهقين؟ (5 جمل)',
          model: 'In my opinion, screen time is more harmful than beneficial when it is not controlled. Teenagers spend an average of about seven hours a day on screens outside school, which leaves little time for sleep, exercise and real conversations. Heavy social media use is linked to anxiety, loneliness and low self-esteem. Admittedly, screens can help students learn and stay in touch with friends. However, without clear boundaries, the harm is greater than the benefit.',
          modelAr: 'في رأيي، وقت الشاشة ضار أكثر منه مفيد عندما لا يكون منضبطًا. يقضي المراهقون حوالي 7 ساعات يوميًا على الشاشات خارج المدرسة، مما يترك وقتًا قليلًا للنوم والرياضة والحوار الحقيقي. والاستخدام المكثف للسوشيال ميديا مرتبط بالقلق والوحدة وانخفاض تقدير الذات. صحيح أن الشاشات تساعد على التعلم والتواصل، لكن بدون حدود واضحة يكون الضرر أكبر من الفائدة.',
        },
        {
          type: 'tip', items: [
            'Fact vs Opinion: الحقيقة يمكن إثباتها بأرقام أو دراسة (Teenagers spend about seven hours…). الرأي فيه I think / should / best / worst.',
            'في أسئلة "main purpose" اختار الإجابة المتوازنة؛ النصوص في الكتاب نادرًا ما تقول "completely harmful / banned".',
          ],
        },
      ],
    },

    /* ======================= 2.2 ======================= */
    {
      id: '2.2', section: 'Section A: Leisure in a Digital World', title: 'Creative Arts as Leisure Activities', titleAr: 'الفنون الإبداعية كأنشطة ترفيهية',
      blocks: [
        {
          type: 'text', title: 'What it means to grow through the arts', titleAr: 'معنى أن تنمو من خلال الفنون', numbered: false, paras: [
            p('Creative activities like drawing, making music, and writing play an important role in young people’s lives. While many teenagers spend long hours on screens, the creative arts offer a different and more meaningful experience. This text explores how creativity can improve the brain function, emotional well-being, and personal development. It also shows how creative activities help teenagers express themselves and build important life skills.',
              'تلعب الأنشطة الإبداعية مثل الرسم وصناعة الموسيقى والكتابة دورًا مهمًا في حياة الشباب. فبينما يقضي كثير من المراهقين ساعات طويلة أمام الشاشات، تقدم الفنون الإبداعية تجربة مختلفة وأكثر معنى. ويستكشف هذا النص كيف يمكن للإبداع أن يحسن وظائف المخ والصحة العاطفية والنمو الشخصي، ويوضح كيف تساعد الأنشطة الإبداعية المراهقين على التعبير عن أنفسهم وبناء مهارات حياتية مهمة.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion', items: [
            q('Analyze', 'How do creative arts contribute to teenagers’ self-expression and identity formation?', 'كيف تساهم الفنون الإبداعية في تعبير المراهقين عن أنفسهم وتكوين هويتهم؟',
              'Art gives teenagers a safe, non-judgmental space to explore who they are and express feelings that are hard to say in words. Traditional Egyptian arts such as calligraphy also connect them to their heritage, which strengthens their identity.',
              'الفن يمنح المراهقين مساحة آمنة بلا أحكام لاستكشاف من هم والتعبير عن مشاعر يصعب قولها بالكلمات، كما تربطهم الفنون المصرية التقليدية كالخط العربي بتراثهم فتقوى هويتهم.'),
            q('Explain', 'How do creative activities benefit young people’s mental health and development?', 'كيف تفيد الأنشطة الإبداعية الصحة النفسية للشباب ونموهم؟',
              'They reduce stress hormones, create a state of “flow”, strengthen the brain, teach teamwork and help young people accept failure and become more resilient.',
              'تقلل هرمونات التوتر، وتخلق حالة "التدفق"، وتقوي المخ، وتعلّم العمل الجماعي، وتساعد على تقبّل الفشل وزيادة المرونة.'),
            q('Evaluate', 'Should schools give students more time for creative leisure activities? Why?', 'هل يجب أن تعطي المدارس وقتًا أكثر للأنشطة الإبداعية؟',
              'Yes, because creative activities improve cognitive flexibility, emotional resilience and collaboration — skills that employers and universities value but that no classroom test can measure.',
              'نعم، لأنها تحسن المرونة الذهنية والمرونة النفسية والتعاون – وهي مهارات يقدّرها أصحاب العمل والجامعات ولا يقيسها أي اختبار.'),
          ],
        },
        {
          type: 'text', title: 'Creative Arts Are Good for Your Brain and Your Soul', titleAr: 'الفنون الإبداعية مفيدة لعقلك وروحك – النص كامل بالترجمة', paras: [
            p('Ask anyone who has ever lost themselves in a painting, a song, or a story, and they will tell you: creative activity is unlike anything else. Time slows down, worries fade, and there is only the work in front of you. Psychologists call this state “flow”: a condition of complete absorption in a meaningful task. Research suggests that even thirty minutes of creative engagement per day can measurably reduce levels of the stress hormone cortisol, offering young people a natural, accessible form of emotional recovery.',
              'اسأل أي شخص انغمس يومًا في لوحة أو أغنية أو قصة، وسيقول لك: النشاط الإبداعي لا يشبه أي شيء آخر. يتباطأ الوقت، وتتلاشى الهموم، ولا يبقى إلا العمل الذي أمامك. يسمي علماء النفس هذه الحالة "التدفق": حالة من الاستغراق الكامل في مهمة ذات معنى. وتشير الأبحاث إلى أن حتى ثلاثين دقيقة من المشاركة الإبداعية يوميًا يمكن أن تقلل بشكل قابل للقياس مستوى هرمون التوتر "الكورتيزول"، مما يمنح الشباب وسيلة طبيعية ومتاحة للتعافي العاطفي.'),
            p('The benefits of creative leisure go far beyond simple relaxation. Neuroscientists have found that making art, whether drawing, playing an instrument, or writing, activates multiple regions of the brain. It strengthens neural connections and improves cognitive flexibility. Unlike passive screen-based entertainment, creative activity demands that the brain produce rather than merely consume. In other words, creative hobbies literally make you smarter, and the evidence for this is growing stronger with each decade of research.',
              'وفوائد الترفيه الإبداعي تتجاوز بكثير مجرد الاسترخاء. فقد وجد علماء الأعصاب أن صناعة الفن – سواء كانت رسمًا أو عزفًا على آلة أو كتابة – تنشّط مناطق متعددة في المخ، وتقوي الروابط العصبية وتحسن المرونة الذهنية. وعلى عكس الترفيه السلبي المعتمد على الشاشات، يتطلب النشاط الإبداعي أن ينتج المخ لا أن يستهلك فقط. بمعنى آخر، الهوايات الإبداعية تجعلك أذكى حرفيًا، والأدلة على ذلك تزداد قوة مع كل عقد من البحث.'),
            p('For teenagers, creative arts offer something especially valuable: a space for authentic self-expression. During the teenage years, young people are constantly figuring out who they are, who they want to be, and how they fit into the world. Art provides a safe, non-judgmental arena for this exploration. In Egypt, traditional art forms such as calligraphy, arabesque design, music, and storytelling offer additional layers of cultural meaning, connecting young people to their heritage while allowing them to understand it in a new and contemporary way.',
              'وبالنسبة للمراهقين، تقدم الفنون الإبداعية شيئًا قيّمًا بشكل خاص: مساحة للتعبير الأصيل عن الذات. فخلال سنوات المراهقة، يحاول الشباب باستمرار معرفة من هم ومن يريدون أن يكونوا وكيف يجدون مكانهم في العالم. والفن يوفر ساحة آمنة بلا أحكام لهذا الاستكشاف. وفي مصر، تضيف الفنون التقليدية مثل الخط العربي والأرابيسك والموسيقى والحكي طبقات إضافية من المعنى الثقافي، فتربط الشباب بتراثهم وتسمح لهم بفهمه بطريقة جديدة ومعاصرة.'),
            p('Collaboration is another strong benefit. A school orchestra, a drama production, a street art collective — all of these require young people to listen to each other, and work toward a shared goal. These are skills that no classroom test can measure, yet employers and universities consistently rank them among the most valuable skills a young person can possess.',
              'والتعاون فائدة قوية أخرى. فأوركسترا المدرسة أو العرض المسرحي أو مجموعة فن الشارع – كلها تتطلب من الشباب أن يستمعوا لبعضهم ويعملوا نحو هدف مشترك. وهذه مهارات لا يستطيع أي اختبار مدرسي قياسها، ومع ذلك يصنفها أصحاب العمل والجامعات باستمرار ضمن أثمن المهارات التي يمكن أن يمتلكها الشاب.'),
            p('Perhaps most importantly, creative arts teach young people to embrace failure. In art, there is no single correct answer. A painting that does not turn out as planned is not a failure — it is a lesson. A musician who plays a wrong note in a concert learns more from that moment than from any perfect rehearsal. Research by Arts Council England showed that young people who regularly engage in creative activities show greater emotional resilience and are more likely to volunteer in their communities, suggesting that the benefits extend far beyond the individual.',
              'وربما الأهم من ذلك أن الفنون الإبداعية تعلّم الشباب تقبّل الفشل. ففي الفن لا توجد إجابة صحيحة واحدة. اللوحة التي لا تخرج كما خُطط لها ليست فشلًا – بل درس. والموسيقي الذي يعزف نغمة خاطئة في حفلة يتعلم من تلك اللحظة أكثر مما يتعلم من أي بروفة مثالية. وقد أظهر بحث لمجلس الفنون في إنجلترا أن الشباب الذين يشاركون بانتظام في أنشطة إبداعية يتمتعون بمرونة عاطفية أكبر وهم أكثر ميلًا للتطوع في مجتمعاتهم، مما يشير إلى أن الفوائد تمتد إلى ما هو أبعد من الفرد.'),
          ],
        },
        {
          type: 'qa', title: 'Match the titles (A–E) to the correct paragraph (1–5)', titleAr: 'وصّل العنوان بالفقرة', items: [
            q('Choose', 'Paragraph 1', '', 'C. The Psychological Benefits of “Flow”', 'الفوائد النفسية لحالة "التدفق" – لأنها تتحدث عن flow والكورتيزول.'),
            q('Choose', 'Paragraph 2', '', 'E. Creative Hobbies and Cognitive Growth', 'الهوايات الإبداعية والنمو المعرفي – تنشيط المخ والمرونة الذهنية.'),
            q('Choose', 'Paragraph 3', '', 'D. Self-Expression and Cultural Identity', 'التعبير عن الذات والهوية الثقافية – الخط العربي والأرابيسك.'),
            q('Choose', 'Paragraph 4', '', 'A. Developing Valuable Collaborative Skills', 'تنمية مهارات التعاون – الأوركسترا والمسرح.'),
            q('Choose', 'Paragraph 5', '', 'B. Building Resilience Through Failure', 'بناء المرونة من خلال الفشل.'),
          ],
        },
        {
          type: 'qa', title: 'JRE (Justify – Reason – Evidence)', items: [
            q('JRE', 'To what extent do you think failure is important for learning? Give an example from the text.', 'إلى أي مدى تعتقد أن الفشل مهم للتعلم؟ اعط مثالًا من النص.',
              'Failure is very important for learning, because it shows us what to improve. The text says that a musician who plays a wrong note in a concert “learns more from that moment than from any perfect rehearsal”, and that a painting that does not turn out as planned “is not a failure — it is a lesson”.',
              'الفشل مهم جدًا للتعلم لأنه يوضح ما يجب تحسينه. يقول النص إن الموسيقي الذي يعزف نغمة خاطئة "يتعلم من تلك اللحظة أكثر من أي بروفة مثالية"، وإن اللوحة التي لم تخرج كما خُطط لها "ليست فشلًا بل درس".'),
            q('JRE', 'How do creative hobbies make people smarter? Mention scientific evidence from the text.', 'كيف تجعل الهوايات الإبداعية الناس أذكى؟ اذكر دليلًا علميًا.',
              'Neuroscientists have found that making art activates multiple regions of the brain, strengthens neural connections and improves cognitive flexibility, because the brain has to produce rather than merely consume.',
              'وجد علماء الأعصاب أن صناعة الفن تنشّط مناطق متعددة في المخ وتقوي الروابط العصبية وتحسن المرونة الذهنية، لأن المخ يُضطر للإنتاج لا للاستهلاك فقط.'),
            q('JRE', 'Is collaboration one of the benefits of creative arts? Explain your opinion using evidence from the passage.', 'هل التعاون من فوائد الفنون الإبداعية؟',
              'Yes. A school orchestra, a drama production or a street art collective requires young people to listen to each other and work toward a shared goal, and employers and universities rank these skills among the most valuable.',
              'نعم. أوركسترا المدرسة أو العرض المسرحي أو مجموعة فن الشارع تتطلب الاستماع للآخرين والعمل نحو هدف مشترك، ويصنف أصحاب العمل والجامعات هذه المهارات من الأثمن.'),
            q('JRE', 'To what extent are creative arts important for teenagers’ brain development? Find evidence from the passage to justify your opinion.', 'إلى أي مدى تُعد الفنون مهمة لنمو مخ المراهقين؟',
              'They are very important. The passage explains that creative activity strengthens neural connections and improves cognitive flexibility, and that “creative hobbies literally make you smarter”. It also reduces cortisol, which protects the brain from the effects of stress.',
              'مهمة جدًا. يوضح النص أن النشاط الإبداعي يقوي الروابط العصبية ويحسن المرونة الذهنية، وأن "الهوايات الإبداعية تجعلك أذكى حرفيًا"، كما يقلل الكورتيزول فيحمي المخ من آثار التوتر.'),
          ],
        },
        {
          type: 'qa', title: 'Comprehension Check', items: [
            q('Identify', 'In the first paragraph, what word does the writer use to describe the state of complete absorption in a task?', 'ما الكلمة التي تصف حالة الاستغراق الكامل في مهمة؟', '“Flow”.', '"التدفق" (flow).'),
            q('Analyze', 'According to the article, how do creative activities affect the brain? Use evidence from the text.', 'كيف تؤثر الأنشطة الإبداعية على المخ؟',
              'They activate multiple regions of the brain, strengthen neural connections and improve cognitive flexibility. They also reduce the stress hormone cortisol; even thirty minutes a day can lower it measurably.',
              'تنشّط مناطق متعددة في المخ وتقوي الروابط العصبية وتحسن المرونة الذهنية، كما تقلل هرمون الكورتيزول؛ حتى 30 دقيقة يوميًا تخفضه بشكل ملحوظ.'),
            q('Analyze', 'What does the article say about teenagers and identity? Why are the creative arts particularly valuable at this stage?', 'ماذا يقول المقال عن المراهقين والهوية؟ ولماذا الفنون قيّمة في هذه المرحلة؟',
              'Teenagers are constantly figuring out who they are, who they want to be and how they fit into the world. Creative arts are valuable because they provide a safe, non-judgmental arena for this exploration and connect them to their cultural heritage.',
              'المراهقون يحاولون باستمرار معرفة من هم ومن يريدون أن يكونوا وكيف يجدون مكانهم. والفنون قيّمة لأنها توفر ساحة آمنة بلا أحكام لهذا الاستكشاف وتربطهم بتراثهم.'),
            q('Explain', 'Name two social benefits of creative collaboration mentioned in the article.', 'اذكر فائدتين اجتماعيتين للتعاون الإبداعي.',
              '1) Young people learn to listen to each other and work toward a shared goal. 2) They are more likely to volunteer in their communities.',
              '1) يتعلم الشباب الاستماع لبعضهم والعمل لهدف مشترك. 2) يصبحون أكثر ميلًا للتطوع في مجتمعاتهم.'),
            q('Evaluate', 'The writer says that “embracing failure” is an important benefit of the creative arts. Do you agree? Why?', 'هل توافق أن "تقبّل الفشل" فائدة مهمة للفنون؟',
              'Yes, I agree. In art there is no single correct answer, so mistakes become lessons instead of disasters. This builds emotional resilience, which helps teenagers deal with difficulties in school and life.',
              'نعم. في الفن لا توجد إجابة صحيحة واحدة، فتصبح الأخطاء دروسًا لا كوارث، وهذا يبني المرونة العاطفية التي تساعد المراهق على مواجهة صعوبات الدراسة والحياة.'),
          ],
        },
        {
          type: 'vocab', key: '1-c  2-a  3-b  4-e  5-f  6-d', items: [
            v('engagement', 'انخراط / مشاركة', 'the act of being involved or interested in an activity', 'thirty minutes of creative engagement per day'),
            v('cognitive', 'معرفي / ذهني', 'relating to mental processes such as thinking, understanding, and learning'),
            v('flexibility', 'مرونة', 'the ability to change or adapt easily to new situations'),
            v('authentic', 'أصيل / حقيقي', 'real and genuine, not false or copied'),
            v('arena', 'ساحة / مجال', 'a place or situation where a particular activity happens'),
            v('rehearsal', 'بروفة', 'a practice session for a performance before the real event'),
            v('flow', 'حالة التدفق', 'a condition of complete absorption in a meaningful task'),
            v('cortisol', 'الكورتيزول (هرمون التوتر)', 'the stress hormone'),
            v('neural connections', 'روابط عصبية', 'links between cells in the brain'),
            v('calligraphy', 'فن الخط', 'the art of beautiful handwriting'),
            v('embrace failure', 'يتقبل الفشل', 'to accept mistakes as part of learning'),
          ],
        },
        { type: 'grammar', ref: 'gerunds' },
        {
          type: 'qa', title: 'Grammar in Context – Complete with the correct form (gerund or infinitive)', titleAr: 'أكمل بالـ gerund أو infinitive', items: [
            q('Complete', '1. She enjoys …… (paint) in her free time. She says it is a form of emotional and mental relief.', '', 'painting', 'enjoy + v-ing دائمًا.'),
            q('Complete', '2. He decided …… (join) the school orchestra despite being nervous.', '', 'to join', 'decide + to + inf.'),
            q('Complete', '3. I remember …… (see) that documentary about Egyptian street art — it was inspiring.', '', 'seeing', 'remember + v-ing = أتذكر حدثًا حصل في الماضي (شُفته فعلًا).'),
            q('Complete', '4. Stop …… (compare) yourself to others on social media.', '', 'comparing', 'stop + v-ing = بطّل تعمل الشيء نفسه.'),
            q('Complete', '5. She is skilled at …… (express) her emotions through poetry.', '', 'expressing', 'بعد حرف الجر (at) يأتي v-ing.'),
            q('Complete', '6. On his way home, Omar stopped …… (buy) his mom her favorite magazine.', '', 'to buy', 'stop + to + inf = توقف (عن ما كان يفعله) لكي يشتري – غرض.'),
          ],
        },
        {
          type: 'writing', title: 'Writing – Opinion Paragraph (150–180 words)', task: 'Do you think young people today spend too much time on screens and not enough time on creative or physical activities? Include: verbs + gerunds (at least two), verbs + infinitives (at least two), verbs whose meanings change (at least one).', taskAr: 'هل تعتقد أن الشباب اليوم يقضون وقتًا طويلًا على الشاشات ووقتًا غير كافٍ في الأنشطة الإبداعية أو البدنية؟', words: true,
          plan: ['Opinion (Claim) → State your opinion clearly.', 'Reason → Give a reason to support your opinion.', 'Example / Evidence → Add an example or explanation.', 'Conclusion → Restate your opinion in a different way.'],
          model: 'In my opinion, young people today spend far too much time on screens and not enough time on creative or physical activities. This is because many teenagers enjoy scrolling through social media and avoid doing anything that requires effort after a long school day. For example, research shows that teenagers spend about seven hours a day on screens outside school, while more than 80% fail to meet the recommended daily activity levels. As a result, they miss the benefits that screens cannot replicate. Creative hobbies such as drawing or playing music reduce stress and make the brain produce rather than merely consume, and sport improves both mood and fitness. I remember trying to paint for the first time last summer, and I was surprised by how relaxed I felt. Therefore, teenagers should try to set clear boundaries, decide to switch off their phones for at least an hour a day and choose to join a club or team. In conclusion, I believe that a better balance would make young people healthier, happier and more creative.',
          modelAr: 'في رأيي، يقضي الشباب اليوم وقتًا طويلًا جدًا على الشاشات ووقتًا غير كافٍ في الأنشطة الإبداعية أو البدنية، لأن كثيرًا منهم يستمتعون بتصفح السوشيال ميديا ويتجنبون أي شيء يتطلب مجهودًا بعد يوم دراسي طويل. فالأبحاث تُظهر أن المراهقين يقضون حوالي 7 ساعات يوميًا على الشاشات خارج المدرسة، بينما لا يصل أكثر من 80% لمستوى النشاط اليومي الموصى به. ونتيجة لذلك تفوتهم فوائد لا تستطيع الشاشات تقديمها؛ فالهوايات الإبداعية كالرسم والموسيقى تقلل التوتر وتجعل المخ ينتج لا يستهلك فقط، والرياضة تحسن المزاج واللياقة. أتذكر أنني جربت الرسم أول مرة الصيف الماضي وفوجئت بمدى استرخائي. لذلك يجب أن يحاول المراهقون وضع حدود واضحة، وأن يقرروا إغلاق الموبايل ساعة يوميًا على الأقل، وأن يختاروا الانضمام لنادٍ أو فريق. في الختام، أعتقد أن توازنًا أفضل سيجعل الشباب أصح وأسعد وأكثر إبداعًا.',
        },
        {
          type: 'tip', items: [
            'في الموديل: Gerunds → enjoy scrolling / avoid doing. Infinitives → try to set / decide to switch off / choose to join. فعل يتغير معناه → remember trying.',
            'try + to = يحاول (مجهود) | try + ing = يجرب (يشوف هتنفع ولا لأ).',
            'Let’s go swimming / go shopping / go cycling = تعبيرات ثابتة بـ go + ing.',
          ],
        },
      ],
    },

    /* ======================= 2.3 ======================= */
    {
      id: '2.3', section: 'Section B: Lifelong Activity', title: 'Sport and Physical Activity as Leisure', titleAr: 'الرياضة والنشاط البدني كترفيه',
      blocks: [
        {
          type: 'text', title: 'What it means to move, compete, and belong', titleAr: 'معنى أن تتحرك وتتنافس وتنتمي', numbered: false, paras: [
            p('Sport is one of the most beneficial leisure activities for young people. It improves not only physical health but also mental well-being. However, many teenagers today are becoming less active due to screens and academic pressure. In this lesson, we will discover why moving more can change your life.',
              'الرياضة من أكثر الأنشطة الترفيهية فائدة للشباب؛ فهي لا تحسن الصحة الجسدية فقط بل الصحة النفسية أيضًا. لكن كثيرًا من المراهقين اليوم أصبحوا أقل نشاطًا بسبب الشاشات والضغط الدراسي. وفي هذا الدرس سنكتشف لماذا يمكن أن تغيّر الحركةُ الأكثر حياتَك.'),
          ],
        },
        {
          type: 'table', title: 'The Benefits of Sports Pyramid: From Foundation to Peak', head: ['Level', 'Benefits'],
          rows: [
            ['PEAK', 'Life Skills & Character'],
            ['SOCIAL', 'Teamwork – Leadership – Belonging – Communication'],
            ['MENTAL', 'Reduced anxiety – Improved mood – Self-esteem – Emotional regulation'],
            ['PHYSICAL FOUNDATION', 'Cardiovascular fitness – Strength – Coordination – Endurance – Healthy weight'],
          ],
          ar: 'الهرم يبدأ من الأساس البدني (اللياقة والقوة) ثم الفوائد النفسية ثم الاجتماعية وفي القمة المهارات الحياتية والشخصية.',
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion', items: [
            q('Explain', 'What are the physical, mental, and social benefits of sport for young people?', 'ما الفوائد البدنية والنفسية والاجتماعية للرياضة؟',
              'Physical: fitness, strength, coordination, endurance and a healthy weight. Mental: less anxiety, better mood, higher self-esteem and emotional regulation. Social: teamwork, leadership, communication and a sense of belonging.',
              'بدنيًا: اللياقة والقوة والتوافق والتحمل والوزن الصحي. نفسيًا: قلق أقل ومزاج أفضل وتقدير ذات أعلى وتحكم في المشاعر. اجتماعيًا: العمل الجماعي والقيادة والتواصل والانتماء.'),
            q('Explain', 'Why do many teenagers stop playing sports as they get older? What can be done to keep them engaged?', 'لماذا يتوقف كثير من المراهقين عن الرياضة مع التقدم في العمر؟ وكيف نحافظ على مشاركتهم؟',
              'They stop because of academic pressure, screens, the cost of clubs and a lack of nearby facilities, or because sport becomes too competitive. To keep them engaged, schools and families can offer affordable, enjoyable activities and let teenagers choose the sport they like.',
              'يتوقفون بسبب ضغط الدراسة والشاشات وتكلفة النوادي ونقص الملاعب القريبة أو لأن الرياضة تصبح تنافسية جدًا. وللحفاظ عليهم توفر المدارس والأسر أنشطة ممتعة بأسعار مناسبة وتترك لهم اختيار الرياضة التي يحبونها.'),
            q('Analyze', 'Using the pyramid, discuss how sport builds from physical fitness up to life skills and character.', 'باستخدام الهرم، ناقش كيف تبني الرياضة من اللياقة حتى المهارات الحياتية.',
              'First, sport builds a physical foundation of fitness and strength. This healthy body supports mental benefits such as better mood and self-esteem. Playing with others then develops social skills like teamwork and leadership, and finally all these experiences shape life skills and character, such as perseverance and handling loss.',
              'أولًا تبني الرياضة أساسًا بدنيًا من اللياقة والقوة، والجسم الصحي يدعم الفوائد النفسية كالمزاج الأفضل وتقدير الذات، ثم اللعب مع الآخرين ينمي المهارات الاجتماعية كالعمل الجماعي والقيادة، وأخيرًا تشكّل كل هذه التجارب المهارات الحياتية والشخصية كالمثابرة وتقبل الخسارة.'),
          ],
        },
        {
          type: 'qa', title: 'Listening – “Moving More: Why Sport Matters for Young People”', titleAr: 'الاستماع – اختر الإجابة الصحيحة', note: 'نص التسجيل كامل بترجمته موجود فوق الأسئلة مباشرة.', items: [
            mcq('1. According to the recording, what has caused the “movement crisis” among young people?', 'ما الذي سبب "أزمة الحركة" بين الشباب؟', ['Lack of sports facilities in schools', 'Screen time and academic pressure', 'Parents not encouraging sport', 'The cost of sports equipment'], 1, 'A “movement crisis” has been created by screen time and academic pressure.', 'أزمة الحركة سببها وقت الشاشة والضغط الدراسي.'),
            mcq('2. What psychological benefits of team sports does the speaker mention?', 'ما الفوائد النفسية للرياضات الجماعية؟', ['Better grades and exam results', 'Higher self-esteem, emotional regulation, and social competence', 'Enhanced long-term memory capacity and sharp focus', 'Increased competitiveness'], 1, 'The psychological benefits include better self-esteem and emotional regulation.', 'الفوائد النفسية تشمل تقدير ذات أفضل والتحكم في المشاعر.'),
            mcq('3. What life skills does sport teach, according to the recording?', 'ما المهارات الحياتية التي تعلمها الرياضة؟', ['How to win at all costs', 'How to handle loss, support teammates, and persevere', 'How to avoid failure', 'How to compete alone'], 1, 'Sport teaches life skills like losing gracefully and persevering.', 'تعلّم الرياضة تقبّل الخسارة بلباقة والمثابرة.'),
            mcq('4. Why do some young people have no access to sport?', 'لماذا لا يصل بعض الشباب للرياضة؟', ['They are not interested', 'A lack of free time due to conflicting personal commitments', 'Because of cost, location, or lack of resources', 'Their parents don’t allow it'], 2, 'Cost, location, and lack of resources can prevent participation.', 'التكلفة والموقع ونقص الموارد قد تمنع المشاركة.'),
            mcq('5. What is the most important factor for staying active according to the recording?', 'ما أهم عامل للاستمرار في النشاط؟', ['Having expensive equipment', 'Being forced to compete', 'Finding personal enjoyment', 'Having a personal trainer'], 2, 'Finding personal enjoyment.', 'إيجاد المتعة الشخصية.'),
          ],
        },
        {
          type: 'qa', title: 'Complete the summary using words from the box: access – competitive – enjoyment – inactive – life skills – psychological – team', items: [
            q('Complete', '1. Many teenagers are …… . A “movement crisis” has been created by screen time and academic pressure.', '', 'inactive', 'غير نشيطين.'),
            q('Complete', '2. The …… benefits of sport include better self-esteem and emotional regulation. Sport also teaches …… like losing gracefully and persevering.', '', 'psychological … life skills', 'النفسية … المهارات الحياتية.'),
            q('Complete', '3. …… to sport is not equal for everyone. Cost, location, and lack of resources can prevent participation.', '', 'Access', 'إمكانية الوصول.'),
          ],
        },
        {
          type: 'tfng', note: 'التبرير من نص التسجيل.', items: [
            tf('The WHO recommends at least 60 minutes of physical activity per day for young people aged 5 - 17.', 'منظمة الصحة العالمية توصي بـ60 دقيقة نشاط يوميًا للأعمار 5–17.', 'T', '“The WHO recommends that young people aged 5 to 17 should get at least 60 minutes of medium to hard physical activity every day.”', 'التسجيل: توصي المنظمة بـ60 دقيقة على الأقل من النشاط المتوسط إلى الشاق يوميًا للأعمار 5–17.'),
            tf('The 2024 Egyptian survey found that most secondary students met the activity targets.', 'وجد استطلاع مصري 2024 أن معظم طلاب الثانوي حققوا أهداف النشاط.', 'F', 'The survey found that “fewer than one in three secondary school students met the recommended weekly activity levels.”', 'الاستطلاع وجد أن أقل من طالب من كل ثلاثة حقق مستويات النشاط الموصى بها.'),
            tf('Team sports help young people develop self-esteem and emotional regulation.', 'الرياضات الجماعية تساعد على تنمية تقدير الذات والتحكم في المشاعر.', 'T', 'Young people in team sports show “higher levels of self-esteem, better emotional regulation, and greater social competence”.', 'الفوائد النفسية للرياضات الجماعية تشمل ذلك.'),
            tf('All young people have equal access to sports facilities.', 'كل الشباب لديهم نفس إمكانية الوصول للملاعب.', 'F', 'Access to sport is not equal for everyone; cost, location and lack of resources can prevent participation.', 'الوصول للرياضة غير متساوٍ؛ التكلفة والموقع ونقص الموارد تمنع المشاركة.'),
            tf('Enjoyment is the strongest predictor of long-term participation in sport.', 'المتعة أقوى مؤشر على الاستمرار في الرياضة لفترة طويلة.', 'T', '“Enjoyment is the strongest predictor of long-term participation.”', 'أهم عامل للاستمرار في النشاط هو إيجاد المتعة الشخصية.'),
          ],
        },
        {
          type: 'qa', title: 'JRE & Speaking', items: [
            q('JRE', 'To what extent are the mental and social benefits of sport more important than the physical ones? Explain your view.', 'إلى أي مدى الفوائد النفسية والاجتماعية للرياضة أهم من البدنية؟',
              'I believe they are equally important, but the mental and social benefits last longer. Sport reduces anxiety and improves self-esteem, and it teaches teamwork and how to lose gracefully — skills that help us in school and work long after we stop playing.',
              'أعتقد أنها بنفس الأهمية، لكن الفوائد النفسية والاجتماعية تدوم أطول؛ فالرياضة تقلل القلق وترفع تقدير الذات وتعلّم العمل الجماعي وتقبّل الخسارة، وهي مهارات تفيدنا في الدراسة والعمل حتى بعد التوقف عن اللعب.'),
            q('JRE', 'How far can sport help young people succeed in academic and professional life? Give reasons.', 'إلى أي مدى تساعد الرياضة على النجاح الدراسي والمهني؟',
              'To a great extent. Exercise improves concentration and sleep, which helps studying, and team sports develop leadership, communication and perseverance, which employers value highly.',
              'إلى حد كبير. الرياضة تحسن التركيز والنوم فتساعد على المذاكرة، والرياضات الجماعية تنمي القيادة والتواصل والمثابرة التي يقدّرها أصحاب العمل.'),
            q('Evaluate', 'Argue for or against: “Physical education should be compulsory every day in Egyptian secondary schools.” Give two arguments and one counter-argument.', 'مع أو ضد: يجب أن تكون التربية البدنية إجبارية يوميًا في المدارس الثانوية المصرية.',
              'For: (1) Many teenagers are inactive because of screens and study pressure, so daily PE guarantees at least some activity. (2) Exercise improves mood and concentration, which can raise academic performance. Counter-argument: Some say there is not enough time in the school day for exams subjects. However, even 30 minutes of PE can make students more focused in other lessons.',
              'مع: (1) كثير من المراهقين غير نشيطين بسبب الشاشات وضغط الدراسة، فالحصة اليومية تضمن حدًا أدنى من النشاط. (2) الرياضة تحسن المزاج والتركيز فترفع الأداء الدراسي. الرأي المعارض: البعض يقول إن اليوم الدراسي لا يتسع. لكن حتى 30 دقيقة تجعل الطلاب أكثر تركيزًا في باقي الحصص.'),
          ],
        },
        { type: 'grammar', ref: 'wordfamilies' },
        {
          type: 'qa', title: 'Writing in Action – Word Families: complete with the correct form', items: [
            q('Complete', '1. Sport has a …… (significance / significant) impact on teenagers’ mental health.', '', 'significant', 'قبل الاسم (impact) نحتاج صفة.'),
            q('Complete', '2. Many students do not …… (participation / participate) in any physical activity.', '', 'participate', 'بعد do not نحتاج فعلًا.'),
            q('Complete', '3. The game was played …… (competitively / competition), with both teams trying their best.', '', 'competitively', 'يصف الفعل played → ظرف (ly).'),
            q('Complete', '4. Young people find sport more …… (enjoyable / enjoyment) when they choose it freely.', '', 'enjoyable', 'find + something + صفة.'),
          ],
        },
        {
          type: 'table', title: 'Word formation and Error Analysis – Answer', titleAr: 'تحليل الأخطاء – الحل',
          head: ['Incorrect Form', 'Correct Form', 'Explanation'],
          rows: [
            ['The increasing popular of social media', 'popularity', 'After “the increasing” we need a noun, not an adjective.'],
            ['online interaction can be benefit', 'beneficial', 'After “can be” we need an adjective to describe interaction.'],
            ['reduce face-to-face communicate', 'communication', 'After the verb “reduce” and the adjective “face-to-face” we need a noun.'],
            ['the responsibly use of technology', 'responsible', 'Before the noun “use” we need an adjective, not an adverb.'],
          ],
          ar: 'الفقرة المصححة: The increasing popularity of social media has changed the way young people communicate. While online interaction can be beneficial, excessive use may have negative effects on users’ confidence on digital platforms, which may reduce face-to-face communication. Therefore, it is important to promote the responsible use of technology.',
        },
        {
          type: 'writing', title: 'Use at least four words from the word families in a short paragraph', task: 'Explain why some students remain motivated to exercise while others lose motivation.', taskAr: 'اشرح لماذا يظل بعض الطلاب متحمسين للرياضة بينما يفقد آخرون الحماس.',
          model: 'Some students remain motivated to exercise because they find sport enjoyable and choose activities they love. Their active participation in a team gives them a sense of belonging and makes training a significant part of their routine. Others lose motivation when sport becomes too competitive or when they cannot participate because of cost or distance. Therefore, schools should make sport accessible and focus on enjoyment, not only on winning.',
          modelAr: 'يظل بعض الطلاب متحمسين للرياضة لأنهم يجدونها ممتعة ويختارون أنشطة يحبونها، ومشاركتهم النشطة في فريق تمنحهم إحساسًا بالانتماء وتجعل التدريب جزءًا مهمًا من روتينهم. ويفقد آخرون الحماس عندما تصبح الرياضة تنافسية جدًا أو عندما لا يستطيعون المشاركة بسبب التكلفة أو البعد، لذلك يجب أن تجعل المدارس الرياضة متاحة وتركز على المتعة لا الفوز فقط.',
        },
        {
          type: 'tip', items: [
            'تريك word forms: قبل الاسم = صفة (significant impact). بعد a/the/my = اسم. بعد to/can/do not = فعل. يصف فعل = ظرف بـ ly.',
            'نهايات الأسماء: -tion, -ity, -ment, -ance, -ness. الصفات: -ful, -ive, -able, -ous, -al. الظروف: -ly.',
          ],
        },
      ],
    },

    /* ======================= 2.4 ======================= */
    {
      id: '2.4', section: 'Section B: Lifelong Activity', title: 'Not Exactly a Relaxing Day', titleAr: 'لم يكن يومًا مريحًا تمامًا',
      blocks: [
        {
          type: 'text', title: 'What it means to find meaning through unexpected outdoor experiences', titleAr: 'معنى أن تجد قيمة في تجارب خارجية غير متوقعة', numbered: false, paras: [
            p('When we face unexpected situations outdoors, we often learn lessons that contribute to our personal experience and mental growth. For instance, being caught in a sudden rainstorm or navigating a difficult trail forces us to be fully present in the moment. This shift in focus moves us away from daily stressors and towards the immediate environment. Ultimately, overcoming these obstacles provides a sense of excitement and achievement that makes the experience truly meaningful.',
              'عندما نواجه مواقف غير متوقعة في الهواء الطلق، نتعلم غالبًا دروسًا تضيف لتجربتنا الشخصية ونمونا النفسي. فمثلًا، أن تفاجئك عاصفة ممطرة أو أن تسلك طريقًا صعبًا يجبرك على أن تكون حاضرًا تمامًا في اللحظة. وهذا التحول في التركيز يبعدنا عن ضغوط الحياة اليومية ويقربنا من البيئة المحيطة. وفي النهاية، التغلب على هذه العقبات يمنح إحساسًا بالإثارة والإنجاز يجعل التجربة ذات معنى حقيقي.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Brainstorming', items: [
            q('Evaluate', 'What does genuine leisure require: comfort, challenge, or something else?', 'ماذا يتطلب الترفيه الحقيقي: الراحة أم التحدي أم شيئًا آخر؟',
              'Genuine leisure needs a balance: comfort helps us rest, but some challenge gives a sense of achievement and growth. The narrator discovered that effort can make a free day more meaningful than doing nothing.',
              'الترفيه الحقيقي يحتاج توازنًا: الراحة تساعدنا على الاسترخاء، لكن بعض التحدي يعطي إحساسًا بالإنجاز والنمو. والراوي اكتشف أن المجهود يمكن أن يجعل يوم الإجازة أكثر معنى من عدم فعل شيء.'),
            q('Explain', 'Can difficulty or physical effort make a leisure experience more meaningful?', 'هل يمكن أن تجعل الصعوبة أو المجهود البدني تجربة الترفيه أكثر معنى؟',
              'Yes. When we push past difficulty, we feel proud and discover that we are more capable than we thought, so we remember the experience for a long time.',
              'نعم. عندما نتجاوز الصعوبة نشعر بالفخر ونكتشف أننا أقدر مما ظننا، فنتذكر التجربة طويلًا.'),
          ],
        },
        {
          type: 'text', title: 'Not Exactly a Relaxing Day – Literary Extract: A personal narrative set along the Nile', titleAr: 'المقتطف الأدبي كامل بالترجمة', paras: [
            p('My idea of leisure was simple: stay at home, watch a series, and do absolutely nothing. I used to believe that the best way to spend a free day was in complete stillness — a full afternoon on the sofa, curtains half-closed against the afternoon sun, and a cold glass of water on the table beside me. However, my friend insisted that I join him on a cycling trip along the Nile. “It will be relaxing,” he said. “You’ll feel amazing afterwards.” I believed him.',
              'كانت فكرتي عن الترفيه بسيطة: أن أبقى في البيت، وأشاهد مسلسلًا، ولا أفعل أي شيء على الإطلاق. كنت أعتقد أن أفضل طريقة لقضاء يوم إجازة هي السكون التام – ظهيرة كاملة على الكنبة، والستائر نصف مغلقة أمام شمس العصر، وكوب ماء بارد على الطاولة بجانبي. لكن صديقي أصرّ أن أنضم إليه في رحلة بالدراجات على طول النيل. قال: "ستكون مريحة. ستشعر بشعور رائع بعدها." وصدّقته.'),
            p('We started early in the morning, before the city had fully woken up. The air was still cool, the road was quiet, and the Nile shimmered softly beside us. For the first hour, everything felt exactly as promised. We cycled slowly, enjoying the view of the river, the sound of the water, and the occasional call of birds settling on the bank. I even began to think that outdoor activities were not as exhausting as I had always imagined and that my friend had been right all along.',
              'بدأنا مبكرًا في الصباح، قبل أن تستيقظ المدينة بالكامل. كان الهواء ما زال باردًا، والطريق هادئًا، والنيل يتلألأ بهدوء بجانبنا. وفي الساعة الأولى، بدا كل شيء تمامًا كما وُعدت. ركبنا ببطء مستمتعين بمنظر النهر وصوت الماء ونداء الطيور التي تحط على الضفة من حين لآخر. بل بدأت أظن أن الأنشطة الخارجية ليست مرهقة كما كنت أتخيل دائمًا، وأن صديقي كان على حق منذ البداية.'),
            p('Then, things changed. The road became longer and less shaded. The sun, which had been gentle and golden at dawn, grew stronger and more direct as the morning wore on. My energy began to disappear. My friend, who clearly had considerably more experience, continued cycling as if nothing had happened, as if the heat were simply decoration and the distance were a minor detail. Meanwhile, I struggled to keep up. My legs ached. My breathing was uneven. At one point, I seriously considered giving up and calling a taxi home.',
              'ثم تغيرت الأمور. أصبح الطريق أطول وأقل ظلًا. والشمس، التي كانت لطيفة وذهبية عند الفجر، ازدادت قوة ومباشرة مع مرور الصباح. بدأت طاقتي تختفي. أما صديقي، الذي كان من الواضح أن لديه خبرة أكبر بكثير، فاستمر في القيادة وكأن شيئًا لم يحدث، وكأن الحرارة مجرد زينة والمسافة تفصيلة صغيرة. وفي الوقت نفسه، كنت أجاهد لألحق به. آلمتني ساقاي، وكان تنفسي غير منتظم. وفي لحظة ما، فكرت جديًا في الاستسلام وطلب تاكسي للعودة إلى البيت.'),
            p('But something stopped me. Perhaps it was pride, the unwillingness to admit defeat in front of someone who was making it look so effortless. Or perhaps it was something less comfortable to admit: I was genuinely curious whether I could finish. Step by step, I kept going. We took short breaks in the shade, drank water, laughed at my complaints, and continued moving forward. Each time I thought about stopping, I took one more pedal stroke instead.',
              'لكن شيئًا ما أوقفني. ربما كان الكبرياء – عدم الرغبة في الاعتراف بالهزيمة أمام شخص يجعل الأمر يبدو سهلًا جدًا. أو ربما كان شيئًا أصعب في الاعتراف به: كنت فضوليًا حقًا لأعرف هل أستطيع إكمال الرحلة. خطوة بخطوة، واصلت. أخذنا استراحات قصيرة في الظل، وشربنا الماء، وضحكنا على شكواي، واستمررنا في التقدم. وفي كل مرة فكرت فيها في التوقف، كنت أضغط دواسة الدراجة مرة أخرى بدلًا من ذلك.'),
            p('When we finally stopped, I realized we had cycled much farther than I had expected. I was exhausted in a way I had never quite experienced before — a deep, physical tiredness that sat in my legs and shoulders like warm sand. But I was also strangely satisfied. Sitting beside the Nile, drinking cold juice, watching the afternoon light change on the water, I felt a sense of achievement that no quiet afternoon at home could ever have given me.',
              'وعندما توقفنا أخيرًا، أدركت أننا قطعنا مسافة أبعد بكثير مما توقعت. كنت منهكًا بطريقة لم أختبرها من قبل – تعب جسدي عميق استقر في ساقيّ وكتفيّ كالرمل الدافئ. لكنني كنت أيضًا راضيًا بشكل غريب. وأنا جالس بجانب النيل أشرب عصيرًا باردًا وأشاهد ضوء العصر يتغير على الماء، شعرت بإحساس بالإنجاز لم تكن أي ظهيرة هادئة في البيت لتمنحني إياه أبدًا.'),
            p('That day changed my understanding of leisure. It is not always about comfort or doing nothing. Sometimes, the best moments come from effort, from pushing past the point where you wanted to stop, and from discovering — with some surprise — that you were more capable than you thought.',
              'ذلك اليوم غيّر فهمي للترفيه. فهو ليس دائمًا عن الراحة أو عدم فعل شيء. أحيانًا تأتي أفضل اللحظات من المجهود، ومن تجاوز النقطة التي أردت عندها التوقف، ومن اكتشاف – ببعض الدهشة – أنك أقدر مما كنت تظن.'),
          ],
        },
        {
          type: 'table', title: 'The Narrator’s Emotional Journey: From Expectation to Reflection', head: ['Stage', 'Story Details', 'Narrator’s Emotions'],
          rows: [
            ['1', '“It will be relaxing”', 'Confident'],
            ['2', 'First hour: calm & hopeful', 'Relaxed'],
            ['3', 'Mid-morning: sun stronger, doubt creeps in', 'Uncertain'],
            ['4', 'Low point: considering giving up', 'Tempted to quit'],
            ['5', 'Turning point: pride takes over, keeps going', 'Determined'],
            ['6', 'End: exhausted but fulfilled', 'Satisfied & changed'],
          ],
        },
        {
          type: 'qa', title: 'Reading tasks & JRE', items: [
            q('Find', 'Underline the words or phrases that show how the narrator’s feelings shift.', 'ضع خطًا تحت الكلمات التي توضح تغير مشاعر الراوي.',
              'everything felt exactly as promised → Then, things changed → My energy began to disappear → I struggled to keep up → considered giving up → But something stopped me → I kept going → exhausted … But I was also strangely satisfied → a sense of achievement.',
              'كل شيء كان كما وُعدت ← ثم تغيرت الأمور ← بدأت طاقتي تختفي ← أجاهد لألحق به ← فكرت في الاستسلام ← لكن شيئًا أوقفني ← واصلت ← منهك لكن راضٍ ← إحساس بالإنجاز.'),
            q('Write', 'Give one sentence that summarizes the narrator’s initial experience (paragraph 2).', 'اكتب جملة تلخص تجربة الراوي في البداية.',
              'At first, the trip was calm and pleasant, and the narrator began to believe that outdoor activities were not as tiring as he had imagined.',
              'في البداية كانت الرحلة هادئة وممتعة، وبدأ الراوي يعتقد أن الأنشطة الخارجية ليست متعبة كما تخيل.'),
            q('JRE', 'To what extent does the friend play an important role in the narrator’s experience?', 'إلى أي مدى لعب الصديق دورًا مهمًا في تجربة الراوي؟',
              'The friend plays a very important role. He insisted that the narrator join the trip, so without him the experience would never have happened. Also, his effortless cycling made the narrator too proud to admit defeat, which pushed him to keep going.',
              'لعب دورًا مهمًا جدًا؛ فهو أصرّ على مشاركة الراوي، ولولاه لما حدثت التجربة. كما أن قيادته السهلة جعلت الراوي يرفض الاعتراف بالهزيمة بدافع الكبرياء، فدفعه للاستمرار.'),
            q('JRE', 'Difficult experiences can lead to greater satisfaction. To what extent do you agree? Give evidence from the text.', 'التجارب الصعبة قد تؤدي إلى رضا أكبر. إلى أي مدى توافق؟',
              'I strongly agree. The narrator was exhausted, yet he says he felt “a sense of achievement that no quiet afternoon at home could ever have given me”. The effort made the reward much greater.',
              'أوافق بشدة. الراوي كان منهكًا ومع ذلك يقول إنه شعر "بإحساس بالإنجاز لم تكن أي ظهيرة هادئة في البيت لتمنحه إياه". المجهود جعل المكافأة أكبر بكثير.'),
            q('Evaluate', 'Look at the table. At which stage do you think the narrator felt most uncomfortable?', 'في أي مرحلة شعر الراوي بأكبر انزعاج؟',
              'At Stage 4, the low point, when his legs ached, his breathing was uneven and he seriously considered giving up and calling a taxi.',
              'في المرحلة 4 (أدنى نقطة) عندما آلمته ساقاه واضطرب تنفسه وفكر جديًا في الاستسلام وطلب تاكسي.'),
          ],
        },
        {
          type: 'qa', title: 'Comprehension Check', items: [
            q('Analyze', 'How does the narrator describe his ideal leisure day at the beginning of the extract? What does this suggest about his personality?', 'كيف يصف الراوي يوم الإجازة المثالي؟ وماذا يدل ذلك على شخصيته؟',
              'He describes it as staying at home, watching a series and doing absolutely nothing — a full afternoon on the sofa with the curtains half-closed and a cold glass of water. This suggests he likes comfort and passive leisure and avoids physical effort.',
              'يصفه بالبقاء في البيت ومشاهدة مسلسل وعدم فعل أي شيء – ظهيرة كاملة على الكنبة والستائر نصف مغلقة وكوب ماء بارد. وهذا يدل على أنه يحب الراحة والترفيه السلبي ويتجنب المجهود البدني.'),
            q('Analyze', 'What stopped the narrator from giving up? Give TWO reasons from the text in your own words.', 'ما الذي منع الراوي من الاستسلام؟ اذكر سببين بأسلوبك.',
              '1) Pride: he did not want to admit defeat in front of his friend, who made it look so easy. 2) Curiosity: he really wanted to know whether he was able to finish.',
              '1) الكبرياء: لم يرد الاعتراف بالهزيمة أمام صديقه الذي جعل الأمر يبدو سهلًا. 2) الفضول: أراد حقًا أن يعرف هل يستطيع الإكمال.'),
            q('Identify', 'How does the narrator describe the first hour of cycling? What two things changed as the morning continued?', 'كيف وصف الساعة الأولى؟ وما الشيئان اللذان تغيرا مع مرور الصباح؟',
              'The first hour felt exactly as promised: the air was cool, the road was quiet, the Nile shimmered and they cycled slowly enjoying the view. Later, the road became longer and less shaded, and the sun grew stronger and more direct.',
              'كانت كما وُعد تمامًا: الهواء بارد والطريق هادئ والنيل يتلألأ وهم يقودون ببطء مستمتعين بالمنظر. ثم أصبح الطريق أطول وأقل ظلًا، والشمس أقوى وأكثر مباشرة.'),
            q('Evaluate', 'Do you think the cycling trip changed the narrator for the better? Why or why not?', 'هل غيّرت الرحلة الراوي للأفضل؟',
              'Yes. He says “That day changed my understanding of leisure.” He learned that the best moments can come from effort and discovered that he was more capable than he thought, which will give him more confidence.',
              'نعم. يقول "ذلك اليوم غيّر فهمي للترفيه". تعلّم أن أفضل اللحظات قد تأتي من المجهود واكتشف أنه أقدر مما ظن، مما سيمنحه ثقة أكبر.'),
          ],
        },
        {
          type: 'vocab', key: '1-b  2-e  3-c  4-a  5-f  6-d', items: [
            v('insisted', 'أصرّ', 'demanded firmly and repeatedly that someone do something', 'My friend insisted that I join him.'),
            v('wore on', 'مرّ (الوقت) تدريجيًا', 'passed gradually (used of time)', 'as the morning wore on'),
            v('struggled to keep up', 'جاهد ليلحق بـ', 'had difficulty moving at the same speed as someone else'),
            v('shimmered', 'تلألأ', 'to shine with a soft, slightly moving light', 'The Nile shimmered softly beside us.'),
            v('pedal stroke', 'ضغطة دواسة', 'a single push of the pedal when cycling'),
            v('sense of achievement', 'إحساس بالإنجاز', 'a strong, proud feeling gained from completing something difficult'),
            v('kept going', 'استمر / كمّل', 'continued doing something even though it was difficult'),
            v('stillness', 'سكون', 'a state of no movement or activity'),
            v('ached', 'تألّم / وجع', 'felt a continuous dull pain'),
            v('effortless', 'بلا مجهود / سهل', 'needing no effort'),
            v('unwillingness', 'عدم الرغبة', 'not wanting to do something'),
          ],
        },
        {
          type: 'qa', title: 'B. Complete each sentence with the correct word or phrase from the box: wore on – insisted – struggled to keep up – sense of achievement – kept going', items: [
            q('Complete', '1. As the afternoon ……, the heat became increasingly difficult to bear.', '', 'wore on', 'مع مرور العصر.'),
            q('Complete', '2. Although she was exhausted, she …… and eventually crossed the finish line.', '', 'kept going', 'استمرت.'),
            q('Complete', '3. My coach …… that we train every day, even during the holidays.', '', 'insisted', 'أصرّ.'),
            q('Complete', '4. She …… during the first few weeks, but her fitness gradually improved.', '', 'struggled to keep up', 'جاهدت لتلحق بالآخرين.'),
            q('Complete', '5. Finishing the race gave her an enormous …… that she had never felt before.', '', 'sense of achievement', 'إحساس بالإنجاز.'),
          ],
        },
        { type: 'grammar', ref: 'narrative' },
        {
          type: 'writing', title: 'Writing – Diary Entry (150–180 words)', task: 'You are the narrator of the extract. Write a diary entry from Saturday evening. Describe what happened, how you felt, and what you have learned about leisure and happiness.', taskAr: 'أنت راوي القصة. اكتب يوميات مساء السبت تصف ما حدث وشعورك وما تعلمته عن الترفيه والسعادة.', words: true,
          plan: ['Date and salutation (Dear Diary,)', 'Opening: set the scene', 'The story: first hour → turning point → decision to keep going (narrative tenses)', 'Turning point: what stopped you? (Past Continuous)', 'The ending: a simile or vivid detail', 'Reflection + a memorable final sentence'],
          model: 'Saturday, 10 October\nDear Diary,\nI have just got home, and every muscle in my body is aching! This morning, my friend had persuaded me to join him on a cycling trip along the Nile. He promised it would be relaxing, and I believed him.\nFor the first hour, it really was. The air was cool, the Nile was shimmering beside us and birds were singing on the bank. But as the morning wore on, the sun grew stronger and the road had no shade. My legs were burning and I was breathing heavily. I struggled to keep up, and I nearly called a taxi.\nWhile my friend was cycling ahead as if it were nothing, something inside me refused to give up. Maybe it was pride, or maybe I just wanted to know if I could do it. So I kept going, one pedal stroke at a time.\nWhen we finally stopped, I felt as heavy as a sack of warm sand, but I was happier than I had been in weeks.\nToday I learned that leisure is not always about comfort. Sometimes the sofa can wait!',
          modelAr: 'السبت 10 أكتوبر. عزيزتي المذكرات، وصلت البيت للتو وكل عضلة في جسمي تؤلمني! هذا الصباح أقنعني صديقي بالانضمام لرحلة دراجات على النيل، ووعدني أنها مريحة فصدقته. في الساعة الأولى كانت كذلك فعلًا: الهواء بارد والنيل يتلألأ والطيور تغني على الضفة. لكن مع مرور الصباح اشتدت الشمس ولم يكن في الطريق ظل. كانت ساقاي تحترقان وأتنفس بصعوبة، وجاهدت لألحق به وكدت أطلب تاكسي. وبينما كان صديقي يقود أمامي وكأن الأمر لا شيء، رفض شيء بداخلي الاستسلام – ربما الكبرياء أو ربما أردت أن أعرف هل أستطيع. فواصلت ضغطة بعد ضغطة. وعندما توقفنا أخيرًا شعرت بثقل كيس رمل دافئ، لكنني كنت أسعد مما كنت منذ أسابيع. تعلمت اليوم أن الترفيه ليس دائمًا راحة. أحيانًا يمكن للكنبة أن تنتظر!',
        },
        {
          type: 'tip', items: [
            'الـ 3 أزمنة السردية: Past Simple للأحداث الرئيسية (We started early) – Past Continuous للخلفية (birds were singing) – Past Perfect للحدث الأقدم (I had always imagined).',
            'الـ simile تشبيه بـ like أو as…as: tiredness that sat in my legs like warm sand.',
            'اليوميات: تاريخ + Dear Diary + ضمير المتكلم I + مشاعر + درس مستفاد + جملة ختامية مميزة.',
          ],
        },
      ],
    },

    /* ======================= 2.5 ======================= */
    {
      id: '2.5', section: 'Summative Assessment', title: 'Summative Assessment', titleAr: 'التقييم الختامي للوحدة الثانية',
      blocks: [
        {
          type: 'list', title: 'Writing Frame — Complete and Expand Each Sentence Starter', items: [
            p('The question of …… is widely debated today. This paragraph examines …… using evidence from the text.', 'مسألة …… محل جدل اليوم. تتناول هذه الفقرة …… بأدلة من النص.'),
            p('I believe that …… because …… This is an important issue as ……', 'أعتقد أن …… لأن …… وهذه قضية مهمة لأن ……'),
            p('One reason is that …… This means that …… For instance, ……', 'أحد الأسباب أن …… وهذا يعني أن …… على سبيل المثال ……'),
            p('In conclusion, I strongly believe that ……', 'في الختام، أعتقد بشدة أن ……'),
          ],
        },
        {
          type: 'writing', title: 'A. What does it mean to have a balanced leisure life in today’s world?', task: 'Write an opinion paragraph of (150-180) words: What does it mean to have a balanced leisure life in today’s world?', taskAr: 'ماذا يعني أن تكون لديك حياة ترفيهية متوازنة في عالم اليوم؟', words: true,
          model: 'The question of how to spend our free time is widely debated today. This paragraph examines what a balanced leisure life means using evidence from the texts. I believe that a balanced leisure life means mixing passive and active activities because each one gives us something different. This is an important issue as teenagers spend about seven hours a day on screens outside school. One reason is that screens are useful for rest and connection, but they cannot replicate the benefits of creative and physical activities. This means that we need time for art, which reduces cortisol and makes the brain produce rather than consume, and time for sport, which improves fitness, mood and teamwork. For instance, the narrator in “Not Exactly a Relaxing Day” discovered that a challenging cycling trip gave him a sense of achievement that no afternoon on the sofa could give. In conclusion, I strongly believe that a balanced leisure life is not about avoiding screens completely, but about setting boundaries and making room for activities that help us grow.',
          modelAr: 'مسألة قضاء وقت الفراغ محل جدل اليوم. أعتقد أن الحياة الترفيهية المتوازنة تعني المزج بين الأنشطة السلبية والنشطة لأن كل منها يعطي شيئًا مختلفًا، وهي قضية مهمة لأن المراهقين يقضون حوالي 7 ساعات يوميًا على الشاشات. أحد الأسباب أن الشاشات مفيدة للراحة والتواصل لكنها لا تعوض فوائد الأنشطة الإبداعية والبدنية؛ فنحن نحتاج وقتًا للفن الذي يقلل الكورتيزول ويجعل المخ ينتج، ووقتًا للرياضة التي تحسن اللياقة والمزاج والعمل الجماعي. فمثلًا اكتشف راوي القصة أن رحلة دراجات صعبة منحته إنجازًا لم تمنحه إياه أي ظهيرة على الكنبة. في الختام، الحياة المتوازنة ليست تجنب الشاشات تمامًا بل وضع حدود وإفساح مجال لأنشطة تساعدنا على النمو.',
        },
        {
          type: 'writing', title: 'B. Should young people be held responsible for their own leisure choices, or does society play a greater role?', task: 'Write an opinion paragraph of (150-180) words.', taskAr: 'هل الشباب مسؤولون عن اختياراتهم الترفيهية أم للمجتمع دور أكبر؟', words: true,
          model: 'The question of who is responsible for young people’s leisure choices is widely debated today. I believe that young people are responsible for their choices, but society plays an equally important role because it decides which choices are available. This is an important issue as more than 80% of teenagers worldwide do not get enough physical activity. On the one hand, teenagers can decide to put their phones away, join a club or try a creative hobby. On the other hand, access to sport is not equal: cost, location and a lack of resources can prevent participation, and Egyptian cities have limited safe outdoor spaces. This means that a teenager who wants to be active may simply have nowhere to go. For instance, a student living far from any sports club cannot easily choose football over gaming. In conclusion, I strongly believe that young people should take responsibility for their free time, but schools, families and the government must create affordable and safe opportunities so that the healthy choice becomes the easy choice.',
          modelAr: 'أعتقد أن الشباب مسؤولون عن اختياراتهم، لكن للمجتمع دورًا مساويًا لأنه يحدد الاختيارات المتاحة، خاصة أن أكثر من 80% من المراهقين لا يمارسون نشاطًا كافيًا. فمن ناحية يستطيع المراهق أن يترك الموبايل وينضم لنادٍ أو يجرب هواية إبداعية، ومن ناحية أخرى الوصول للرياضة غير متساوٍ بسبب التكلفة والموقع ونقص الموارد وقلة المساحات الآمنة في المدن المصرية، فقد لا يجد من يريد النشاط مكانًا يذهب إليه. في الختام، يجب أن يتحمل الشباب مسؤولية وقتهم، لكن على المدارس والأسر والحكومة توفير فرص آمنة وبأسعار مناسبة ليصبح الاختيار الصحي هو الأسهل.',
        },
        {
          type: 'writing', title: 'C. How do cultural differences — including Egyptian values — shape what we consider to be worthwhile leisure?', task: 'Write an opinion paragraph of (150-180) words.', taskAr: 'كيف تشكّل الاختلافات الثقافية – ومنها القيم المصرية – ما نعتبره ترفيهًا مفيدًا؟', words: true,
          model: 'The question of what makes leisure worthwhile is widely debated today, and culture plays a key role in the answer. I believe that Egyptian values make us see leisure as something to share with family and community rather than something done alone. This is an important issue as leisure habits shape our identity. One reason is that many Egyptian families spend their free time together, visiting relatives, sharing meals or watching series in the evening. This means that a worthwhile free day is often a social one. For instance, traditional arts such as calligraphy, arabesque design and storytelling connect young Egyptians to their heritage, so they are valued as more than a hobby. In contrast, countries such as Finland value outdoor activities and nature, while in the USA leisure is often more individual. In conclusion, I strongly believe that culture shapes our idea of worthwhile leisure, and Egyptian teenagers can combine their family values with more active and creative activities.',
          modelAr: 'أعتقد أن القيم المصرية تجعلنا نرى الترفيه شيئًا نتشاركه مع الأسرة والمجتمع لا شيئًا نفعله وحدنا؛ فكثير من الأسر تقضي وقت الفراغ معًا في الزيارات والوجبات ومشاهدة المسلسلات، أي أن يوم الإجازة المفيد غالبًا يوم اجتماعي. كما تربط الفنون التقليدية كالخط والأرابيسك والحكي الشباب بتراثهم فتُقدَّر كأكثر من هواية. وعلى العكس تقدّر دول مثل فنلندا الطبيعة والأنشطة الخارجية، بينما الترفيه في أمريكا أكثر فردية. في الختام، الثقافة تشكّل فكرتنا عن الترفيه المفيد، ويستطيع المراهق المصري الجمع بين قيم الأسرة وأنشطة أكثر حركة وإبداعًا.',
        },
      ],
    },
  ],
}
