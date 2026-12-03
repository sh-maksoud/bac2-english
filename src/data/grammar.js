/* Detailed grammar guide – Ministry book, first term */
const p = (en, ar) => ({ en, ar })
const q = (q, qAr, a, aAr) => ({ q, qAr, a, aAr })
const m = (q, opts, ans, aAr) => ({ q, opts, ans, aAr })

export const GRAMMAR = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'hedging', unit: 1, title: 'Hedging, Neutral & Persuasive Language', titleAr: 'لغة التحوّط والحياد والإقناع',
    summary: 'الفرق بين اللغة المتحيزة (كلمات مطلقة ومقوية) واللغة المحايدة الحذرة (may / might / some research suggests).',
    blocks: [
      {
        type: 'list', title: 'What is hedging?', titleAr: 'يعني إيه Hedging؟', items: [
          p('Hedging = using cautious words to show that a claim is possible, not 100% certain.', 'التحوّط = استخدام كلمات حذرة توضح أن الكلام محتمل وليس مؤكدًا 100%. بنستخدمه في الكتابة الأكاديمية علشان نبقى دقيقين وعادلين.'),
          p('Modal verbs: may – might – could – can', 'أفعال ناقصة: قد / ربما / يمكن.'),
          p('Verbs: suggest – indicate – imply – appear – seem – tend to', 'أفعال: يشير – يدل – يوحي – يبدو – يميل إلى.'),
          p('Quantifiers: some – many – certain – a number of (instead of all / everyone)', 'محددات كمية: بعض – كثير – معين (بدل كل / الجميع).'),
          p('Phrases: Research suggests that… / Studies indicate that… / It is possible that… / It is likely that…', 'عبارات: تشير الأبحاث إلى… / تدل الدراسات على… / من المحتمل أن…'),
        ],
      },
      {
        type: 'table', title: 'Persuasive techniques', head: ['Technique', 'Words', 'Effect'],
        rows: [
          ['Absolute words', 'always, never, every, all, no one, NO excuses, completely', 'show full certainty – often biased'],
          ['Intensifiers', 'very, extremely, significantly, totally, really', 'make an idea stronger'],
          ['Evaluative adjectives', 'amazing, toxic, perfect, unrealistic, terrible', 'show the writer’s judgement'],
          ['Rhetorical questions', '“Do I really need this?”', 'make the reader think; no answer needed'],
          ['Hedging words', 'may, might, could, some, suggest', 'show caution – neutral and balanced'],
        ],
      },
      {
        type: 'table', title: 'Biased → Neutral (how to rewrite)', head: ['Biased', 'Neutral + hedging'],
        rows: [
          ['All teenagers are addicted to their phones.', 'Many teenagers may spend too much time on their phones.'],
          ['Sport always makes people happy.', 'Research suggests that sport can improve people’s mood.'],
          ['Fast food destroys your health.', 'Eating too much fast food might harm your health.'],
        ],
      },
      {
        type: 'tip', items: [
          'خطوات التحويل للحياد: ① شيل الكلمات المطلقة (all, always, never) ② حط some / many ③ استخدم may / might / could ④ ابدأ بـ Research suggests…',
          'في سؤال "Which technique is used?" بص على الكلمات:\nسؤال مش مستني إجابة ← Rhetorical question\nvery / extremely ← Intensifier\nmay / might ← Hedging\nalways / every ← Absolute',
        ],
      },
      {
        type: 'qa', title: 'Practice', titleAr: 'تدريبات محلولة', items: [
          m('Which of the following is an intensifier?', ['might', 'never', 'extremely', 'could'], 2, 'extremely كلمة مقوية. might/could = hedging، never = absolute.'),
          m('“Do we really want to live in a world full of pollution?” uses …', ['hedging words', 'intensifiers', 'a rhetorical question', 'absolute words'], 2, 'سؤال بلاغي.'),
          m('Which sentence is the most neutral?', ['Screens ruin every child’s eyes.', 'Screens are totally dangerous.', 'Long screen use may affect some children’s eyesight.', 'Nobody should ever use screens.'], 2, 'فيها may و some = محايدة.'),
          q('Rewrite neutrally: “Video games make all children violent.”', 'أعد الصياغة بشكل محايد.', 'Some studies suggest that certain violent video games might influence aggressive behaviour in some children.', 'بعض الدراسات تشير إلى أن ألعابًا عنيفة معينة قد تؤثر على سلوك بعض الأطفال.'),
          q('Rewrite neutrally: “Everyone knows that breakfast is essential.”', '', 'Many experts suggest that breakfast plays an important role in maintaining energy.', 'كثير من الخبراء يشيرون إلى أن الإفطار يلعب دورًا مهمًا.'),
        ],
      },
    ],
  },
  {
    id: 'participial', unit: 1, title: 'Participial Phrases (-ing / -ed)', titleAr: 'العبارات الاسمية (اسم الفاعل / اسم المفعول)',
    summary: 'عبارة تبدأ بفعل في صيغة ‎-ing أو ‎-ed تضيف معلومة للجملة الرئيسية وتختصر الكلام.',
    blocks: [
      {
        type: 'list', title: 'Form & use', titleAr: 'التكوين والاستخدام', items: [
          p('A participial phrase begins with a verb in its -ing or -ed form and adds detail to the main clause.', 'العبارة بتبدأ بفعل + ing أو التصريف الثالث (ed) وبتضيف تفاصيل للجملة الرئيسية.'),
          p('-ing (active): Exercising regularly, people reduce the risk of serious diseases.', 'ing = مبني للمعلوم: الفاعل هو اللي بيعمل الفعل (الناس هم اللي بيتمرنوا).'),
          p('-ed / V3 (passive): Motivated by their health goals, many individuals choose to adopt a more active lifestyle.', 'ed = مبني للمجهول: الفاعل وقع عليه الفعل (الناس اتحفزوا).'),
          p('After a noun: People eating healthy food stay fit. = People who eat healthy food stay fit.', 'ممكن تيجي بعد الاسم كاختصار لجملة الوصل.'),
          p('Research published in Sleep Medicine found that… = Research which was published…', 'published هنا اختصار لـ which was published.'),
        ],
      },
      {
        type: 'table', title: 'Combining two sentences', head: ['Two sentences', 'One sentence with a participial phrase'],
        rows: [
          ['Teenagers follow healthy habits. As a result, they improve their well-being.', 'Following healthy habits, teenagers improve their well-being.'],
          ['She was encouraged by her coach. She joined the team.', 'Encouraged by her coach, she joined the team.'],
          ['He walked to school. He saw an accident.', 'Walking to school, he saw an accident.'],
          ['He had finished his homework. He went out to play.', 'Having finished his homework, he went out to play.'],
        ],
      },
      {
        type: 'tip', items: [
          'فاعل العبارة لازم = فاعل الجملة الرئيسية. ✘ Walking in the park, the rain started. ✔ Walking in the park, I got caught in the rain.',
          'نستخدم Having + p.p. لما الحدث الأول يخلص قبل التاني: ✔ Having finished my homework, I went out.',
          'بعد العبارة في أول الجملة نحط فاصلة (,).',
        ],
      },
      {
        type: 'qa', title: 'Practice', titleAr: 'تدريبات محلولة', items: [
          m('…… by the results, the scientists repeated the experiment.', ['Surprising', 'Surprised', 'Surprise', 'To surprise'], 1, 'العلماء اتفاجئوا (وقع عليهم الفعل) → Surprised.'),
          m('…… regularly, you will feel more energetic.', ['Exercised', 'Exercise', 'Exercising', 'Exercises'], 2, 'أنت اللي بتتمرن → Exercising.'),
          m('Students …… more than eight hours concentrate better.', ['sleep', 'sleeping', 'slept', 'to sleep'], 1, 'Students sleeping = Students who sleep.'),
          q('Combine: Ahmed felt tired after the match. He went to bed early.', 'اربط.', 'Feeling tired after the match, Ahmed went to bed early.', 'وهو حاسس بالتعب بعد الماتش، نام أحمد بدري.'),
          q('Combine: The museum was built in 2002. It houses 100,000 artifacts.', 'اربط.', 'Built in 2002, the museum houses 100,000 artifacts.', 'المتحف اتبنى (مبني للمجهول) → Built.'),
        ],
      },
    ],
  },
  {
    id: 'relative', unit: 1, title: 'Relative Clauses (who / which / that / whose / where)', titleAr: 'جمل الوصل (الأسماء الموصولة)',
    summary: 'نستخدم who / which / that لإضافة معلومة عن اسم، وتعريف المصطلحات، وإضافة دليل للحجة.',
    blocks: [
      {
        type: 'table', title: 'Relative pronouns', head: ['Pronoun', 'Used for', 'Example'],
        rows: [
          ['who', 'people', 'Adolescents who sleep fewer than seven hours are more likely to report anxiety.'],
          ['which', 'things / ideas', 'Endorphins are chemicals which reduce stress.'],
          ['that', 'people or things (defining)', 'Mindfulness is a practice that reduces stress.'],
          ['whose', 'possession', 'The student whose project won is from Luxor.'],
          ['where', 'places', 'The GEM is a place where science and history meet.'],
          ['when', 'times', '2025 was the year when the GEM opened.'],
        ],
      },
      {
        type: 'list', title: 'Defining vs non-defining', titleAr: 'المحددة وغير المحددة', items: [
          p('Defining (no commas): Teenagers who exercise regularly sleep better. – tells us WHICH teenagers.', 'المحددة: بدون فواصل، ضرورية للمعنى، ونقدر نستخدم that.'),
          p('Non-defining (with commas): Benban, which is in Aswan, is a huge solar park. – extra information.', 'غير المحددة: بين فاصلتين، معلومة إضافية، وممنوع that.'),
        ],
      },
      {
        type: 'tip', items: [
          'ممنوع تكرار الضمير بعد who/which: ✘ The man who he helped me ✔ The man who helped me.',
          'نستخدم who للعاقل فقط، و which لغير العاقل (سؤال في Revision Test A): ✘ Teenagers which practise… ✔ Teenagers who practise…',
          'بعد الفاصلة ممنوع that: ✘ The GEM, that opened in 2025 ✔ The GEM, which opened in 2025.',
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          m('Teenagers …… practice mindfulness often manage stress more effectively.', ['which', 'who', 'whose', 'where'], 1, 'للعاقل → who.'),
          m('Karnak, …… was built over 2,000 years, is in Luxor.', ['that', 'which', 'who', 'where'], 1, 'بعد فاصلة لغير العاقل → which.'),
          m('Luxor is the city …… Farida started her campaign.', ['which', 'who', 'where', 'whose'], 2, 'مكان → where.'),
          q('Combine using a relative clause: Omar designed a solar heater. It can reduce bills by 40%.', 'اربط.', 'Omar designed a solar heater which (that) can reduce bills by 40%.', 'صمم عمر سخانًا يقلل الفاتورة 40%.'),
        ],
      },
    ],
  },
  {
    id: 'conditionals', unit: 1, title: '“If” Conditionals (with hedging)', titleAr: 'جمل الشرط If',
    summary: 'الشرط الأول (حقيقي)، الثاني (افتراضي)، الثالث (ماضٍ غير حقيقي) – واستخدام may/might للتحوّط.',
    blocks: [
      {
        type: 'table', title: 'The three conditionals', head: ['Type', 'If clause', 'Main clause', 'Example'],
        rows: [
          ['First (real / possible)', 'If + present simple', 'will / may / can + base verb', 'If schools offer counseling, stress levels may fall.'],
          ['Second (hypothetical)', 'If + past simple (were)', 'would / might / could + base verb', 'If more schools offered counseling, students would most likely feel better supported.'],
          ['Third (unreal past)', 'If + had + p.p.', 'would / might / could + have + p.p.', 'If the study had included more schools, the findings would have been more conclusive.'],
          ['Zero (facts)', 'If + present simple', 'present simple', 'If you heat ice, it melts.'],
        ],
      },
      {
        type: 'list', title: 'Meaning in Arabic', titleAr: 'المعنى', items: [
          p('First: possible in the future', 'الأول: شيء ممكن يحصل في المستقبل (إذا…).'),
          p('Second: imaginary / unlikely now', 'الثاني: تخيّل أو شيء غير محتمل الآن (لو…لـ).'),
          p('Third: impossible – about the past; regret or criticism', 'الثالث: مستحيل لأنه في الماضي – ندم أو نقد (لو كان… لكان).'),
          p('Unless = if … not: Unless you sleep well, you won’t concentrate.', 'Unless = إلا إذا / إن لم.'),
        ],
      },
      {
        type: 'tip', items: [
          'ممنوع will أو would في جملة If نفسها: ✘ If schools will offer… ✔ If schools offer…',
          'في النوع الثاني نستخدم were مع كل الضمائر في الأسلوب الرسمي: ✔ If I were you… ✔ If she were here…',
          'لو الجملة فيها had + p.p. في جزء If → الجواب would have + p.p.',
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          m('If schools …… counseling, students may feel better supported.', ['offer', 'offered', 'had offered', 'will offer'], 0, 'الجواب may + inf → النوع الأول → offer.'),
          m('If the program …… earlier, fewer students would have experienced severe exam stress.', ['starts', 'started', 'had started', 'would start'], 2, 'would have experienced → النوع الثالث → had started.'),
          m('Some students said that they …… more confident if counseling were available every day.', ['feel', 'will feel', 'would feel', 'would have felt'], 2, 'were → النوع الثاني → would feel.'),
          m('If the program continues next term, the school …… additional mindfulness activities.', ['organized', 'will organize', 'would organize', 'had organized'], 1, 'النوع الأول → will organize.'),
          q('Complete: If I had studied harder, ……', 'أكمل.', 'If I had studied harder, I would have passed the exam.', 'لو كنت ذاكرت أكثر لكنت نجحت.'),
        ],
      },
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'gerunds', unit: 2, title: 'Gerunds & Infinitives', titleAr: 'المصدر (to + inf) واسم الفعل (v + ing)',
    summary: 'أفعال يأتي بعدها v-ing، وأفعال يأتي بعدها to + inf، وأفعال يتغير معناها (stop – remember – try – forget – regret).',
    blocks: [
      {
        type: 'table', title: 'Which verbs take which form?', head: ['Verb + gerund (-ing)', 'Verb + to-infinitive', 'Verb + both'],
        rows: [
          ['enjoy doing', 'want to go', 'like / love'],
          ['avoid going', 'hope to visit', 'hate / prefer'],
          ['suggest trying', 'decide to start', 'begin / start'],
          ['consider taking', 'plan to do', 'remember'],
          ['practice speaking', 'choose to stay', 'stop'],
          ['finish reading', 'agree to help', 'try'],
          ['imagine living', 'manage to finish', 'forget / regret'],
          ['mind / keep / miss / deny', 'refuse / promise / learn / afford', 'continue'],
        ],
      },
      {
        type: 'list', title: 'Other uses', titleAr: 'استخدامات أخرى', items: [
          p('Gerund as a subject: Swimming is good for your health.', 'اسم الفعل كفاعل في أول الجملة.'),
          p('After prepositions → -ing: He is talented at painting. / She is skilled at expressing her emotions.', 'بعد حروف الجر (at, in, of, about, for, without, before, after) → ing.'),
          p('go + -ing for activities: Let’s go swimming / go shopping / go cycling.', 'go + ing للأنشطة.'),
          p('Adjective + to-infinitive: She was too shy to perform. / It is easy to learn.', 'صفة + to.'),
          p('Purpose → to-infinitive: He joined the choir to improve his voice.', 'الغرض (علشان) → to + inf.'),
        ],
      },
      {
        type: 'table', title: 'Verbs whose meaning changes', head: ['Verb', '+ -ing', '+ to-infinitive'],
        rows: [
          ['stop', 'stop doing = quit the activity: Stop comparing yourself to others.', 'stop to do = stop in order to do something: Omar stopped to buy a magazine.'],
          ['remember', 'remember doing = remember a past action: I remember seeing that documentary.', 'remember to do = not forget a duty: Remember to lock the door.'],
          ['try', 'try doing = experiment, see if it helps: Try eating more vegetables.', 'try to do = make an effort: Try to eat more vegetables.'],
          ['forget', 'forget doing = forget a past experience: I’ll never forget visiting Karnak.', 'forget to do = not remember a duty: He forgot to bring his book.'],
          ['regret', 'regret doing = be sorry about the past: I regret wasting time.', 'regret to tell = formal bad news: We regret to inform you…'],
        ],
      },
      {
        type: 'tip', items: [
          'خطأ شائع: ✘ She suggested to take a break ✔ She suggested taking a break (سؤال في المراجعة A).',
          'بعد التعبيرات دي to حرف جر، فبعدها فعل + ing:\nlook forward to / be used to\nget used to / object to\n✔ I look forward to meeting you.',
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          m('Many students enjoy …… music or painting in their free time.', ['create', 'creating', 'to creating', 'created'], 1, 'enjoy + ing.'),
          m('Nour decided …… the school orchestra.', ['joining', 'joined', 'to join', 'join'], 2, 'decide + to.'),
          m('She suggested …… a short break from the screen.', ['to take', 'taking', 'take', 'took'], 1, 'suggest + ing.'),
          m('On his way home, Omar stopped …… some bread.', ['buying', 'to buy', 'buy', 'bought'], 1, 'توقف لكي يشتري → to buy.'),
          m('I remember …… the pyramids when I was ten.', ['to visit', 'visit', 'visiting', 'visited'], 2, 'ذكرى ماضية → visiting.'),
          m('He managed …… the race despite the heat.', ['finishing', 'to finish', 'finish', 'finished'], 1, 'manage + to.'),
        ],
      },
    ],
  },
  {
    id: 'narrative', unit: 2, title: 'Narrative Tenses', titleAr: 'أزمنة السرد (الماضي البسيط والمستمر والتام)',
    summary: 'Past simple للأحداث الرئيسية، Past continuous للخلفية والحدث المستمر، Past perfect للحدث الأقدم.',
    blocks: [
      {
        type: 'table', title: 'The three narrative tenses', head: ['Tense', 'Form', 'Use', 'Example from the story'],
        rows: [
          ['Past simple', 'V2 (started, believed)', 'main events in order', 'We started early in the morning.'],
          ['Past continuous', 'was / were + -ing', 'background; an action in progress', 'Birds were settling on the bank. / My friend was making it look effortless.'],
          ['Past perfect', 'had + p.p.', 'an earlier action before another past action', 'I realized we had cycled much farther than I had expected.'],
          ['used to', 'used to + base verb', 'past habits / states that are no longer true', 'I used to believe that the best way to spend a free day was in complete stillness.'],
        ],
      },
      {
        type: 'list', title: 'Time words', titleAr: 'كلمات دالة', items: [
          p('when / as soon as / then / after that / finally → past simple', 'للأحداث المتتابعة.'),
          p('while / as / at that moment → past continuous', 'للحدث المستمر.'),
          p('by the time / before / after / already / never…before → past perfect', 'للحدث الأقدم: By the time we reached the river, the sun had already risen.'),
        ],
      },
      {
        type: 'tip', items: [
          'While + past continuous, past simple: While I was cycling, my phone rang.',
          'بعد By the time ماضي بسيط، والجملة التانية ماضي تام (سؤال في Revision Test A): ✔ By the time we arrived, the tour had started.',
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          m('By the time we reached the river, the sun ……', ['has already risen', 'had already risen', 'was already rise', 'had already rose'], 1, 'had + risen (التصريف الثالث لـ rise).'),
          m('While we …… along the Nile, the sun grew stronger.', ['cycled', 'were cycling', 'had cycled', 'cycle'], 1, 'حدث مستمر → were cycling.'),
          m('I realized that I …… my water bottle at home.', ['left', 'was leaving', 'had left', 'have left'], 2, 'نسيها قبل ما يدرك → had left.'),
          q('Join using “when”: I was watching a series. My friend called me.', 'اربط بـ when.', 'I was watching a series when my friend called me.', 'كنت أشاهد مسلسلًا عندما اتصل صديقي.'),
        ],
      },
    ],
  },
  {
    id: 'wordfamilies', unit: 2, title: 'Word Families (Word Formation)', titleAr: 'عائلات الكلمات (تكوين الكلمة)',
    summary: 'نفس الجذر يكوّن اسمًا وفعلًا وصفة وظرفًا – واختيار الشكل حسب مكانه في الجملة.',
    blocks: [
      {
        type: 'table', title: 'Common word families in the book', head: ['Noun', 'Verb', 'Adjective', 'Adverb'],
        rows: [
          ['action / activity', 'act / activate', 'active', 'actively'],
          ['significance', 'signify', 'significant', 'significantly'],
          ['participation', 'participate', 'participatory', '—'],
          ['competition', 'compete', 'competitive', 'competitively'],
          ['enjoyment', 'enjoy', 'enjoyable', 'enjoyably'],
          ['popularity', 'popularize', 'popular', 'popularly'],
          ['benefit', 'benefit', 'beneficial', 'beneficially'],
          ['communication', 'communicate', 'communicative', '—'],
          ['responsibility', '—', 'responsible', 'responsibly'],
          ['flexibility', 'flex', 'flexible', 'flexibly'],
          ['preservation', 'preserve', 'preserved', '—'],
          ['accuracy', '—', 'accurate', 'accurately'],
          ['access', 'access', 'accessible', '—'],
        ],
      },
      {
        type: 'list', title: 'How to choose the right form', titleAr: 'إزاي تختار الشكل الصح', items: [
          p('a / an / the / my + ___ + verb → NOUN: The popularity of social media…', 'بعد أداة أو ضمير ملكية وقبل فعل → اسم.'),
          p('___ + noun → ADJECTIVE: a significant impact', 'قبل اسم → صفة.'),
          p('be / become / seem / find + it + ___ → ADJECTIVE: online interaction can be beneficial', 'بعد be وأخواتها → صفة.'),
          p('verb + ___ → ADVERB: played competitively / participated actively', 'يصف فعلًا → ظرف (ly).'),
          p('to / can / do not + ___ → VERB: do not participate', 'بعد to أو فعل ناقص → فعل.'),
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          q('Creative activities improve cognitive …… (flexible).', '', 'flexibility', 'بعد صفة cognitive نحتاج اسم.'),
          q('The two teams played …… (competitive) until the final whistle.', '', 'competitively', 'يصف الفعل played.'),
          q('The students participated …… (active) in the competition.', '', 'actively', 'ظرف.'),
          q('Museums play an important role in the …… (preserve) of national heritage.', '', 'preservation', 'بعد the → اسم.'),
          q('Visitors should examine the …… (accurate) of online claims.', '', 'accuracy', 'بعد the → اسم.'),
          q('The new signs have made the exhibition more …… (access).', '', 'accessible', 'بعد more وmade → صفة.'),
        ],
      },
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'prepositions', unit: 3, title: 'Prepositional Phrases of Place and Time', titleAr: 'حروف الجر للمكان والزمان',
    summary: 'at / in / on / from…to / during / for / across / along – أساسية في الكتابة التاريخية والوصفية.',
    blocks: [
      {
        type: 'table', title: 'Place & time', head: ['Preposition', 'Use', 'Example'],
        rows: [
          ['at', 'a specific point / location', 'at the entrance / at the top of the hill / at noon'],
          ['in', 'an enclosed space / area / city; months, years, parts of the day', 'in the Hypostyle Hall / in Luxor / in 2025 / in the morning'],
          ['on', 'a surface; days and dates', 'on the wall / on the 14th of October / on Friday'],
          ['from … to …', 'start and end (time or place)', 'from the 12th century to the present day'],
          ['during', 'within a period', 'during the reign of Ramesses II'],
          ['for', 'duration (how long)', 'for more than two thousand years'],
          ['across', 'over a wide area', 'across the Nile Valley'],
          ['along', 'following a line', 'along the avenue of sphinxes / along the Nile'],
          ['since', 'from a point in the past until now', 'since 1858'],
          ['by', 'not later than', 'by 2100'],
        ],
      },
      {
        type: 'tip', items: [
          'فرّق بينهم:\nat the end of the day = في نهاية اليوم\nin the end = في النهاية (بعد كل شيء)',
          'مع arrive:\narrive in + مدينة أو دولة\narrive at + مكان محدد (the museum, the station)',
          'نقول in مع أجزاء اليوم، لكن at مع night:\nin the morning / afternoon / evening\nat night',
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          m('The statue stands …… the entrance to the museum.', ['at', 'in', 'on', 'from'], 0, 'at the entrance.'),
          m('The columns were built …… the reign of Seti I.', ['for', 'during', 'since', 'along'], 1, 'during the reign.'),
          m('Karnak was developed …… more than two thousand years.', ['during', 'since', 'for', 'at'], 2, 'مدة → for (أو over).'),
          m('We walked …… the Nile Corniche at sunset.', ['along', 'across', 'at', 'on'], 0, 'على طول → along.'),
          m('The GEM opened …… 4 November 2025.', ['in', 'at', 'on', 'by'], 2, 'تاريخ كامل → on.'),
        ],
      },
    ],
  },
  {
    id: 'concession', unit: 3, title: 'Concession Clauses', titleAr: 'جمل التنازل / الاعتراف بالرأي الآخر',
    summary: 'Although / Even though / While / Despite / Admittedly / It may be argued that… لعرض الرأي المعارض بأدب قبل رأيك.',
    blocks: [
      {
        type: 'table', title: 'Concession structures', head: ['Structure', 'Followed by', 'Example'],
        rows: [
          ['Although / Even though / Though', 'subject + verb', 'Although the GEM is very large, visitors can find their way easily with the help of guides.'],
          ['Despite / In spite of', 'noun / -ing', 'Despite its modern design, the GEM places ancient history at its heart.'],
          ['While it is true that…', 'clause', 'While it is true that the museum cannot display every artifact, it offers a remarkable selection.'],
          ['Admittedly, …; however, …', 'clause', 'Admittedly, building such a museum takes many years; however, the result is worth the wait.'],
          ['It may be argued that…; nevertheless, …', 'clause', 'It may be argued that digital tours are convenient; nevertheless, visiting in person is a unique experience.'],
          ['Despite the fact that…', 'clause', 'Despite the fact that it is modern, it preserves ancient history.'],
        ],
      },
      {
        type: 'tip', items: [
          '✘ Despite the museum is modern ✔ Although the museum is modern ✔ Despite the museum being modern ✔ Despite the fact that the museum is modern.',
          'ممنوع but مع although في نفس الجملة: ✘ Although it is old, but it is beautiful.',
          'التعبير In spite of نفس قاعدة Despite، ولازم of: ✘ In spite the museum… ✔ In spite of the museum…',
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          m('Choose the correct sentence:', ['Despite the museum is modern, it preserves ancient history.', 'Although the museum is modern, it preserves ancient history.', 'Although its modern design, it preserves ancient history.', 'In spite the museum is modern, it preserves ancient history.'], 1, 'Although + جملة كاملة.'),
          m('…… the heat, the narrator kept cycling.', ['Although', 'Despite', 'Even though', 'While'], 1, 'بعدها اسم → Despite.'),
          q('Rewrite using “Despite”: Although he was tired, he finished the race.', 'أعد الكتابة بـ Despite.', 'Despite being tired, he finished the race. / Despite his tiredness, he finished the race.', 'رغم تعبه أنهى السباق.'),
          q('Rewrite using “Although”: Despite the high price, many teenagers buy branded shoes.', '', 'Although the price is high, many teenagers buy branded shoes.', 'رغم ارتفاع السعر يشتري كثير من المراهقين أحذية الماركات.'),
        ],
      },
    ],
  },
  {
    id: 'passive', unit: 3, title: 'The Passive Voice (formal reporting)', titleAr: 'المبني للمجهول (في التقارير الرسمية)',
    summary: 'be + p.p. – نستخدمه في الأخبار والتقارير لما الفعل نفسه أهم من الفاعل: A tomb was discovered in Luxor.',
    blocks: [
      {
        type: 'table', title: 'Passive forms', head: ['Tense', 'Passive form', 'Example'],
        rows: [
          ['Present simple', 'am / is / are + p.p.', 'The discovery is considered very important.'],
          ['Past simple', 'was / were + p.p.', 'A royal tomb was discovered in Luxor this week.'],
          ['Present perfect', 'has / have been + p.p.', 'The objects have been taken to the laboratory.'],
          ['Future', 'will be + p.p.', 'More details will be revealed.'],
          ['Modal', 'can / must / should be + p.p.', 'Food labels should be made clearer.'],
          ['Present continuous', 'am / is / are being + p.p.', 'Crop production is being reduced.'],
        ],
      },
      {
        type: 'tip', items: [
          'المفعول يبقى فاعل، والفعل = be (بنفس زمن الجملة) + p.p.، والفاعل الأصلي بعد by (لو مهم).',
          'الفاعل جمع → were + التصريف الثالث (سؤال في المراجعة B): ✔ The inscriptions were translated by experts.',
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          m('Choose the correct sentence:', ['The inscriptions were translated by experts.', 'The inscriptions was translated by experts.', 'The inscriptions were translate by experts.', 'The inscriptions have translating by experts.'], 0, 'were + translated.'),
          q('Make passive: Archaeologists discovered a papyrus in the Delta.', 'حوّل للمجهول.', 'A papyrus was discovered in the Delta (by archaeologists).', 'اكتُشفت بردية في الدلتا.'),
          q('Make passive: Experts will restore the statue next year.', '', 'The statue will be restored next year.', 'سيتم ترميم التمثال العام القادم.'),
          q('Make passive: Visitors have shared the photos millions of times.', '', 'The photos have been shared millions of times.', 'تمت مشاركة الصور ملايين المرات.'),
        ],
      },
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'fronting', unit: 4, title: 'Fronting (and Inversion)', titleAr: 'التقديم (وقلب ترتيب الجملة)',
    summary: 'نقل كلمة أو عبارة لأول الجملة للتأكيد وتنويع الأسلوب في الكتابة الرسمية – ومع الكلمات السلبية يحصل inversion.',
    blocks: [
      {
        type: 'table', title: 'Types of fronting', head: ['Type', 'Fronted sentence', 'Normal order'],
        rows: [
          ['Time / place phrase', 'In Egypt, food waste is a serious problem.', 'Food waste is a serious problem in Egypt.'],
          ['Result / cause phrase', 'As a result of poor storage, bread goes bad quickly.', 'Bread goes bad quickly as a result of poor storage.'],
          ['Contrast phrase', 'Unlike large supermarkets, many small shops have limited storage space.', 'Many small shops have limited storage space, unlike large supermarkets.'],
          ['Object (emphasis)', 'That day, I will never forget.', 'I will never forget that day.'],
          ['At first glance', 'At first glance, the offer appears attractive.', 'The offer appears attractive at first glance.'],
        ],
      },
      {
        type: 'table', title: 'Negative fronting → Inversion (auxiliary + subject)', head: ['Fronted (inverted)', 'Normal order'],
        rows: [
          ['Rarely do consumers consider the environmental impact.', 'Consumers rarely consider the environmental impact.'],
          ['Only after comparing options do many people realize…', 'Many people realize … only after comparing options.'],
          ['Not until they reflect on their habits do they begin…', 'They do not begin … until they reflect on their habits.'],
          ['Never before have historical images reached so many people so quickly.', 'Historical images have never reached so many people so quickly before.'],
          ['On store shelves stand countless items.', 'Countless items stand on store shelves.'],
          ['Such is the influence of advertising that…', 'The influence of advertising is so great that…'],
        ],
      },
      {
        type: 'tip', items: [
          'بعد Never / Rarely / Seldom / Only after / Not until / Hardly في أول الجملة: نجيب do/does/did أو الفعل المساعد قبل الفاعل.',
          'في التقديم العادي (In Egypt, …) مفيش قلب؛ بس بنحط فاصلة بعد العبارة المقدمة.',
          'سؤال المراجعة: Which sentence uses fronting? → That day, I will never forget.',
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          m('Which sentence uses fronting?', ['I will never forget that day.', 'That day, I will never forget.', 'I forgot that day completely.', 'I will forget that day soon.'], 1, 'المفعول That day اتقدّم لأول الجملة.'),
          m('Choose the correct sentence:', ['At first glance, appears attractive the offer.', 'At first glance appears the offer attractive.', 'At the first glance, the offer appear attractive.', 'At first glance, the offer appears attractive.'], 3, 'التعبير At first glance + فاعل + فعل (appears مع المفرد).'),
          q('Rewrite starting with “Rarely”: People rarely check the source of viral posts.', 'ابدأ بـ Rarely.', 'Rarely do people check the source of viral posts.', 'نادرًا ما يتحقق الناس من مصدر المنشورات.'),
          q('Rewrite starting with “During Ramadan,”: Many families buy more food than they need during Ramadan.', '', 'During Ramadan, many families buy more food than they need.', 'في رمضان تشتري أسر كثيرة طعامًا أكثر من حاجتها.'),
        ],
      },
    ],
  },
  {
    id: 'presentperfect', unit: 4, title: 'The Present Perfect', titleAr: 'المضارع التام',
    summary: 'have/has + p.p. لحدث في الماضي نتيجته مهمة الآن – مع just / already / yet / ever / never / since / for.',
    blocks: [
      {
        type: 'table', title: 'Form & time markers', head: ['Use', 'Example'],
        rows: [
          ['have / has + past participle', 'Food waste has become a serious problem.'],
          ['Negative: haven’t / hasn’t + p.p.', 'Supermarkets haven’t changed their habits yet.'],
          ['Question: Have / Has + subject + p.p.?', 'Has Egypt introduced food waste laws?'],
          ['just (recently)', 'Scientists have just published new research on food waste.'],
          ['already (sooner than expected)', 'Some schools have already started teaching food literacy.'],
          ['yet (negative / question)', 'The government hasn’t acted on this problem yet.'],
          ['since + point in time', 'Food waste has been a problem since the 1990s.'],
          ['for + period of time', 'Egypt has faced this issue for many years.'],
          ['never / ever', 'This topic has never received enough attention. / Have you ever fallen for a sale trick?'],
        ],
      },
      {
        type: 'list', title: 'Present perfect vs past simple', titleAr: 'المضارع التام × الماضي البسيط', items: [
          p('Present perfect: no finished time; the result matters now – I have lost my phone (I don’t have it now).', 'التام: من غير وقت محدد في الماضي والنتيجة مهمة الآن.'),
          p('Past simple: finished time – I lost my phone yesterday.', 'الماضي البسيط: مع وقت منتهي (yesterday, last year, in 2020, ago).'),
        ],
      },
      {
        type: 'tip', items: [
          'المفرد والجمع:\nHe / She / It + المفرد ← has\nI / You / We / They + الجمع ← have',
          'Recently, in recent years, so far, up to now → present perfect: Food waste has become a serious global problem in recent years.',
          'كلمة yet تيجي في آخر الجملة: ✔ Many supermarkets have not changed their practices yet.',
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          m('Food waste …… a serious global problem in recent years.', ['has become', 'became', 'have become', 'is becoming'], 0, 'in recent years + مفرد → has become.'),
          m('Many supermarkets have not changed their wasteful practices ……', ['already', 'since', 'yet', 'ever'], 2, 'نفي → yet.'),
          q('Recently, food waste (1) …… (become) a major concern. Researchers (2) …… (already/show) that families often buy more food than they use. Some schools (3) …… (start) campaigns, and several supermarkets (4) …… (introduce) donation programs. However, many businesses (5) …… (not/change) their practices yet.', 'أكمل (من المراجعة B).', '(1) has become (2) have already shown (3) have started (4) have introduced (5) have not changed', 'كلها مضارع تام بسبب Recently / already / yet.'),
        ],
      },
    ],
  },
  {
    id: 'linking', unit: 4, title: 'Linking Words (Connectors)', titleAr: 'أدوات الربط',
    summary: 'However / therefore / because of / owing to / although / furthermore … – واختيار الأداة حسب المعنى وما بعدها (اسم أم جملة).',
    blocks: [
      {
        type: 'table', title: 'Connectors by meaning', head: ['Meaning', 'Connectors', 'Example'],
        rows: [
          ['Addition', 'Furthermore, Moreover, In addition, Also', 'Furthermore, teenagers who exercise sleep better.'],
          ['Contrast', 'However, Nevertheless, On the other hand, In contrast, whereas', 'Consumers have become more aware; however, many families still buy too much.'],
          ['Result', 'Therefore, Consequently, As a result, So', 'The app sends frequent notifications; therefore, users check it more often.'],
          ['Cause (+ noun)', 'because of, due to, owing to', 'Owing to poor storage, bread goes bad quickly.'],
          ['Cause (+ clause)', 'because, since, as', 'Because the ice melts, seas rise.'],
          ['Concession', 'Although, Even though, Despite', 'Although sales seem cheap, people spend more.'],
          ['Sequence', 'Firstly, Secondly, Finally', 'Firstly, … Secondly, … Finally, …'],
          ['Example', 'For example, For instance, such as', 'For instance, Benban produces clean energy.'],
          ['Conclusion', 'In conclusion, To sum up, Overall', 'In conclusion, balance is the key.'],
        ],
      },
      {
        type: 'tip', items: [
          'الترقيم مع however و therefore: في نص الجملة قبلها فاصلة منقوطة وبعدها فاصلة، أو في أول جملة جديدة وبعدها فاصلة. ✔ It was expensive; however, many people bought it. ✔ It was expensive. However, many people bought it.',
          'بعد because of اسم فقط، وبعد because جملة: ✘ because of users check it ✔ because users check it',
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          m('Consumers have become more aware of food waste; ……, many families still buy more than they need.', ['therefore', 'however', 'because of', 'owing to'], 1, 'تناقض → however.'),
          m('Choose the correct sentence:', ['The app sends frequent notifications; therefore, users check it more often.', 'The app sends frequent notifications because of users check it more often.', 'The app sends frequent notifications; therefore users checks it more often.', 'The app sends frequent notifications owing to users check it more often.'], 0, 'therefore + فاصلة + جملة صحيحة.'),
          m('……, the lower sale price seems attractive; however, it may encourage unnecessary spending.', ['At first glance', 'Because of', 'Although', 'As a result of'], 0, 'للوهلة الأولى.'),
        ],
      },
    ],
  },
  {
    id: 'comparatives', unit: 4, title: 'Comparatives (in brand writing)', titleAr: 'المقارنة (أفعل التفضيل)',
    summary: 'more + adj + than / adj-er than / the more…, the better… – كثيرة جدًا في مقال الماركات.',
    blocks: [
      {
        type: 'table', title: 'Forms', head: ['Form', 'Example from the text'],
        rows: [
          ['short adj + -er + than', 'stronger … than someone who does not'],
          ['more / less + long adj + than', 'more valuable than any single product'],
          ['far / much / considerably + comparative', 'far more famous than the company’s actual name'],
          ['the + superlative', 'one of the most recognized devices in the world'],
          ['The + comparative …, the + comparative …', 'The more aware we are, the better and freer our choices can become.'],
          ['as … as', 'not as exhausting as I had always imagined'],
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          q('Complete: The more you practise, the …… (good) you become.', '', 'better', 'كلما تمرنت أكثر، أصبحت أفضل.'),
          q('Complete: A branded product is almost always …… (expensive) than a similar unbranded one.', '', 'more expensive', 'أغلى.'),
        ],
      },
    ],
  },

  /* ---------------- Unit 5 ---------------- */
  {
    id: 'causeeffect', unit: 5, title: 'Cause-and-Effect Structures', titleAr: 'تراكيب السبب والنتيجة',
    summary: 'because of / due to / owing to + اسم – because / since / as + جملة – as a result / therefore / consequently – lead to / result in / cause.',
    blocks: [
      {
        type: 'table', title: 'Structures', head: ['Type', 'Connector', 'Followed by', 'Example'],
        rows: [
          ['Cause', 'because of / due to / owing to', 'noun phrase', 'Due to the heat, crops failed.'],
          ['Cause', 'because / since / as', 'full clause', 'Because the ice melts, seas rise.'],
          ['Effect', 'as a result / as a consequence', 'new sentence', 'As a result, sea levels rose.'],
          ['Effect', 'therefore / consequently', 'new sentence', 'Therefore, action is urgent.'],
          ['Verb', 'lead(s) to / result(s) in / cause(s)', 'noun phrase', 'This leads to rising temperatures.'],
          ['Verb (reverse)', 'result from / be caused by', 'noun phrase (the cause)', 'Rising seas result from melting ice.'],
        ],
      },
      {
        type: 'tip', items: [
          'فرّق بينهم:\nresult in = يؤدي إلى (بعدها النتيجة)\nresult from = ينتج عن (بعدها السبب)',
          'بعد As a result of اسم، لكن As a result, بعدها جملة: ✔ As a result of poor storage, … ✔ As a result, food was wasted.',
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          m('…… changing rainfall patterns, many regions are becoming dry.', ['Because', 'Owing to', 'Therefore', 'Since'], 1, 'بعدها اسم → Owing to.'),
          m('Burning fossil fuels …… higher temperatures.', ['leads to', 'results from', 'because', 'due to'], 0, 'يؤدي إلى → leads to.'),
          m('Habitats are shifting. ……, many species struggle to adapt.', ['Because of', 'Since', 'Consequently', 'Owing to'], 2, 'جملة جديدة بنتيجة → Consequently.'),
          q('Rewrite using “because of”: The crops failed because the weather was extremely hot.', '', 'The crops failed because of the extremely hot weather.', 'فشلت المحاصيل بسبب الطقس شديد الحرارة.'),
        ],
      },
    ],
  },
  {
    id: 'modals', unit: 5, title: 'Modal Verbs (presenting facts carefully)', titleAr: 'الأفعال الناقصة لعرض الحقائق بحذر',
    summary: 'can/could (قدرة/احتمال) – should/ought to (نصيحة) – may/might (احتمال غير مؤكد) – must (ضرورة).',
    blocks: [
      {
        type: 'table', title: 'Modals in the energy context', head: ['Modal', 'Function', 'Example'],
        rows: [
          ['can / could', 'possibility or potential / ability', 'Solar energy could power entire cities by 2050.'],
          ['should / ought to', 'recommendations or obligations', 'Households should switch to renewable energy sources.'],
          ['may / might', 'uncertainty / hedge debatable claims', 'Battery storage technology may solve the problem of intermittency.'],
          ['must', 'strong necessity or urgency', 'Governments must invest in clean energy infrastructure now.'],
          ['have to', 'external obligation', 'Factories have to reduce their emissions by law.'],
        ],
      },
      {
        type: 'list', title: 'Rules', titleAr: 'قواعد مهمة', items: [
          p('Modals never change their form — no -s, -ed or -ing.', 'الفعل الناقص لا يتغير شكله أبدًا: ✘ cans / coulded.'),
          p('Modal + base verb (no “to”, except ought to): It may rain. ✘ It may to rain.', 'بعده مصدر بدون to (ما عدا ought to).'),
          p('Negative: modal + not → should not / cannot / may not.', 'النفي: نضيف not بعده.'),
          p('Question: move the modal before the subject → Should schools install solar panels?', 'السؤال: نقدم الفعل الناقص.'),
          p('Past possibility: may / might / could + have + p.p. → It might have been destroyed by an earthquake.', 'الاحتمال في الماضي.'),
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          m('Governments …… invest more in renewable energy. (advice)', ['should', 'might', 'can', 'mustn’t'], 0, 'نصيحة → should.'),
          m('Electric vehicles …… become the global standard, although this is not certain.', ['must', 'should', 'might', 'have to'], 2, 'احتمال غير مؤكد → might.'),
          m('Wind farms …… generate enough electricity to power whole regions. (ability)', ['can', 'should', 'must', 'ought'], 0, 'قدرة → can.'),
          m('We …… act now — time is running out! (necessity)', ['might', 'must', 'could', 'may'], 1, 'ضرورة قوية → must.'),
        ],
      },
    ],
  },
  {
    id: 'adverbials', unit: 5, title: 'Adverbials of Degree, Frequency & Stance', titleAr: 'ظروف الدرجة والتكرار والموقف',
    summary: 'significantly / slightly (درجة) – regularly / rarely (تكرار) – clearly / undoubtedly (موقف الكاتب).',
    blocks: [
      {
        type: 'table', title: 'Types', head: ['Type', 'Examples', 'Function', 'In context (Egypt)'],
        rows: [
          ['Degree', 'significantly, much, slightly, extremely, to what extent', 'show how much', 'Egypt has significantly reduced its reliance on fossil fuels.'],
          ['Frequency', 'consistently, regularly, rarely, frequently, increasingly', 'show how often', 'Egypt is increasingly investing in clean energy solutions.'],
          ['Certainty / Stance', 'clearly, undoubtedly, arguably, currently, generally', 'express the writer’s point of view', 'Clearly, individual action alone is not enough to solve the crisis.'],
        ],
      },
      {
        type: 'tip', items: [
          'ظرف التكرار: قبل الفعل الأساسي (Egypt regularly invests) وبعد be (Waste is rarely sorted) وبين الفعل المساعد والأساسي (has significantly reduced).',
          'ظرف الموقف في أول الجملة وبعده فاصلة: Clearly, … / Undoubtedly, …',
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          q('Put the adverb in the correct place: Plastic bags are used in markets. (frequently)', '', 'Plastic bags are frequently used in markets.', 'بعد be.'),
          q('Put the adverb in the correct place: Egypt has increased its solar capacity. (significantly)', '', 'Egypt has significantly increased its solar capacity.', 'بين has والتصريف الثالث.'),
        ],
      },
    ],
  },
  {
    id: 'reported', unit: 5, title: 'Reported Speech & Reporting Verbs', titleAr: 'الكلام المنقول وأفعال النقل',
    summary: 'نقل كلام الآخرين: الزمن يرجع خطوة للماضي + تغيير الضمائر والظروف + أفعال نقل مثل explained / warned / added.',
    blocks: [
      {
        type: 'table', title: 'Tense changes (backshift)', head: ['Direct speech', 'Reported speech'],
        rows: [
          ['present simple: “The river is changing.”', 'past simple: She warned that the river was changing.'],
          ['present continuous: “We are developing solutions.”', 'past continuous: She said they were developing solutions.'],
          ['present perfect / past simple: “My team has designed / designed a heater.”', 'past perfect: He said his team had designed a heater.'],
          ['will: “The decisions will shape the future.”', 'would: She said the decisions would shape the future.'],
          ['can: “It can reduce bills.”', 'could: He explained that it could reduce bills.'],
          ['must: “We must act.”', 'had to: She said they had to act.'],
        ],
      },
      {
        type: 'table', title: 'Other changes', head: ['Direct', 'Reported'],
        rows: [
          ['now', 'then'], ['today', 'that day'], ['yesterday', 'the day before / the previous day'], ['tomorrow', 'the next day / the following day'], ['here', 'there'], ['this', 'that'], ['ago', 'before'],
        ],
      },
      {
        type: 'list', title: 'Reporting verbs from the text', titleAr: 'أفعال النقل', items: [
          p('said (that) / told + person (that): She told the participants that…', 'said بدون مفعول، told لازم بعدها شخص.'),
          p('explained / added / replied / warned / reminded + person + that', 'شرح / أضاف / رد / حذّر / ذكّر.'),
          p('encouraged / advised / asked + person + to + verb: She encouraged everyone to take action.', 'شجّع / نصح / طلب + شخص + to.'),
          p('Questions: asked + whether/if or wh-word + normal word order: asked him whether the technology was affordable.', 'الأسئلة: asked + whether/if + فاعل + فعل (بدون علامة استفهام).'),
        ],
      },
      {
        type: 'qa', title: 'Practice', items: [
          q('Report: Farida said, “I started a campaign with five friends.”', 'انقل.', 'Farida said that she had started a campaign with five friends.', 'قالت فريدة إنها بدأت حملة مع خمسة أصدقاء.'),
          q('Report: The journalist asked Omar, “Is the technology affordable?”', '', 'The journalist asked Omar whether (if) the technology was affordable.', 'سأل الصحفي عمر هل التقنية في المتناول.'),
          q('Report: Ms. Karim said to the delegates, “Egypt is specially positioned to lead.”', '', 'Ms. Karim told the delegates that Egypt was specially positioned to lead.', 'أخبرت المندوبين أن مصر في موقع مميز للقيادة.'),
          q('Report: “Take action in your community,” Farida told everyone.', '', 'Farida encouraged / told everyone to take action in their community.', 'الأمر: told/encouraged + شخص + to.'),
        ],
      },
    ],
  },
]
