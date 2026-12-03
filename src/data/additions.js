/* Extra book activities added after the page-by-page audit (presentations, speaking, reflections, self-assessment) */
const p = (en, ar) => ({ en, ar })
const q = (tag, q, qAr, a, aAr) => ({ tag, q, qAr, a, aAr })

const selfAssess = (items) => ({
  type: 'list', title: 'Self-Assessment – I can…', titleAr: 'التقييم الذاتي: قيّم نفسك (★★★ واثق – ★★ أحتاج مساعدة – ★ أحتاج تدريبًا)', items,
})

export const ADDITIONS = {
  '1.1': [
    {
      type: 'qa', title: 'Self-Reflection', titleAr: 'التأمل الذاتي – نماذج إجابات', items: [
        q('Discuss', 'What new vocabulary did you learn in this section?', 'ما الكلمات الجديدة التي تعلمتها؟', 'highlight-reel effect, social comparison, evaluative adjective, bias, hedging, intensifier, rhetorical question.', 'تأثير أبرز اللقطات، المقارنة الاجتماعية، الصفة التقييمية، التحيز، لغة التحوط، الكلمة المقوية، السؤال البلاغي.'),
        q('Discuss', 'Which skill (identifying bias, analyzing language, evaluating arguments) do you feel most confident in? Which skill do you need more practice with?', 'أي مهارة أنت واثق منها؟ وأيها تحتاج تدريبًا؟', 'I feel most confident in identifying bias, because I can now spot absolute words and intensifiers. I need more practice evaluating arguments with evidence.', 'أنا واثق في اكتشاف التحيز لأنني أستطيع الآن ملاحظة الكلمات المطلقة والمقوية، وأحتاج تدريبًا أكثر على تقييم الحجج بالأدلة.'),
        q('Discuss', 'How can you apply what you’ve learned about media literacy to your daily life?', 'كيف تطبق ما تعلمته عن الوعي الإعلامي في حياتك؟', 'Before I believe or share a post, I will check its source, look for biased language and remember that people usually post only their best moments.', 'قبل أن أصدق أو أشارك منشورًا سأتحقق من مصدره وأبحث عن اللغة المتحيزة وأتذكر أن الناس ينشرون أفضل لحظاتهم فقط.'),
        q('Discuss', 'What questions do you still have? How would you know you have improved your media literacy skills?', 'ما الأسئلة المتبقية لديك؟ وكيف تعرف أنك تحسنت؟', 'I still wonder how platforms decide what to show me. I would know I have improved if I compare myself less with others and can explain why a post is biased.', 'ما زلت أتساءل كيف تقرر المنصات ما تعرضه لي. وأعرف أنني تحسنت إذا قللت مقارنة نفسي بالآخرين واستطعت شرح لماذا المنشور متحيز.'),
      ],
    },
  ],
  '1.2': [
    {
      type: 'writing', title: 'Presentation Task (2–3 minutes): Choose ONE habit', task: 'Explain why the habit is important for well-being, how it affects individuals and society, include a counterargument and conclude with a clear judgment.', taskAr: 'اختر عادة واحدة: اشرح أهميتها للرفاهية وتأثيرها على الفرد والمجتمع، واذكر رأيًا معارضًا، واختم بحكم واضح.',
      plan: ['I speak clearly and loudly.', 'I look at my audience.', 'I give relevant ideas and examples.', 'I use appropriate vocabulary.', 'I speak in full sentences.', 'I give reasons for my opinions.'],
      model: 'Good morning, everyone. Today I want to talk about one habit that changed my life: sleep.\nSleep is important for well-being because teenagers need eight to ten hours a night to support brain development, emotional control and physical recovery. Research in the journal Sleep Medicine found that teenagers who slept fewer than seven hours were more likely to report anxiety and depression.\nSleep affects individuals because a rested student concentrates better and feels calmer. It also affects society: healthier, calmer young people perform better at school and have better relationships with their families.\nSome people argue that exercise is more important than sleep. However, without enough sleep, we have no energy to exercise at all.\nIn conclusion, I strongly believe that sleep is the foundation of a healthy life. Try switching off your phone one hour before bed tonight — you will feel the difference tomorrow. Thank you.',
      modelAr: 'صباح الخير. أريد أن أتحدث عن عادة غيرت حياتي: النوم. النوم مهم للرفاهية لأن المراهقين يحتاجون 8–10 ساعات لدعم نمو المخ والتحكم في المشاعر والتعافي الجسدي، ووجدت أبحاث مجلة Sleep Medicine أن من ينامون أقل من 7 ساعات أكثر عرضة للقلق والاكتئاب. ويؤثر النوم على الفرد لأن الطالب المرتاح يركز أكثر ويكون أهدأ، ويؤثر على المجتمع لأن الشباب الأصح يؤدون أفضل في المدرسة وعلاقاتهم الأسرية أفضل. يرى البعض أن الرياضة أهم، لكن بدون نوم كافٍ لا طاقة لدينا للرياضة أصلًا. في الختام، النوم أساس الحياة الصحية. جرّب إطفاء الموبايل قبل النوم بساعة الليلة. شكرًا.',
    },
    {
      type: 'writing', title: 'Writing Task – another topic', task: 'Why is social connection more important than individual habits for well-being? Justify your answer.', taskAr: 'لماذا يُعد التواصل الاجتماعي أهم من العادات الفردية للرفاهية؟', words: true,
      model: 'Social connection is arguably more important than individual habits in supporting well-being. This is because human beings need support, understanding and a sense of belonging to stay emotionally healthy. According to the text, spending quality time with friends and family face to face, rather than through screens, has been shown to reduce loneliness and build the emotional resilience needed to cope with life’s pressures. This shows that relationships protect our mental health in a way that diet or exercise alone cannot. Furthermore, social connection often makes individual habits easier: a friend can encourage us to exercise, and family meals make it easier to eat healthily. In Egypt, where family plays a central role in daily life, this connection is especially powerful. Admittedly, individual habits such as sleep and physical activity are essential for the body. However, a person who sleeps and eats well but feels lonely may still struggle with stress and anxiety. Therefore, social connection should be seen as the heart of well-being, supporting and strengthening every other healthy habit.',
      modelAr: 'يمكن القول إن التواصل الاجتماعي أهم من العادات الفردية لأن الإنسان يحتاج الدعم والتفهم والانتماء ليبقى بصحة نفسية جيدة. فوفقًا للنص، قضاء وقت جيد مع الأصدقاء والأسرة وجهًا لوجه يقلل الوحدة ويبني المرونة النفسية، أي أن العلاقات تحمي صحتنا النفسية بطريقة لا يقدر عليها الغذاء أو الرياضة وحدهما. كما أن التواصل يسهّل العادات الفردية؛ فالصديق يشجعنا على الرياضة والوجبات العائلية تسهّل الأكل الصحي، خاصة في مصر حيث للأسرة دور محوري. صحيح أن النوم والنشاط ضروريان للجسم، لكن من ينام ويأكل جيدًا ويشعر بالوحدة قد يعاني من الضغط والقلق. لذلك التواصل الاجتماعي قلب الرفاهية الذي يدعم كل عادة صحية أخرى.',
    },
  ],
  '1.3': [
    {
      type: 'writing', title: 'Presentation Task – Choose ONE perspective on responsibility', task: 'Explain whether you agree that this perspective best explains responsibility for health (claim + reason + evidence). Include an opposing view and explain how the debate relates to personal or social identity.', taskAr: 'اختر منظورًا واحدًا عن المسؤولية ووضح هل هو الأفضل في تفسير المسؤولية عن الصحة، مع رأي معارض وعلاقة الموضوع بالهوية.',
      model: 'Good morning. I have chosen the third perspective: shared responsibility.\nMy claim is that shared responsibility best explains who is responsible for our health. The reason is that individuals make the final choices, but society decides which choices are possible. For example, the text explains that a teenager living in a neighborhood with no safe parks cannot simply “choose” to exercise, while taxes on high-sugar drinks and national campaigns help people make healthier decisions without removing their freedom — this is Richard Thaler’s idea of the “nudge”.\nSome people believe in personal responsibility only, and research shows that people with high self-efficacy maintain healthy behaviors. However, even confident people need safe places and fair prices.\nThis debate is connected to identity: our habits show who we are personally, but they are also shaped by our family, our community and our culture. That is why I believe responsibility must be shared. Thank you.',
      modelAr: 'اخترت المنظور الثالث: المسؤولية المشتركة. رأيي أنه الأفضل لأن الفرد يتخذ القرار الأخير لكن المجتمع يحدد الاختيارات الممكنة؛ فالمراهق في حي بلا حدائق آمنة لا يستطيع ببساطة "اختيار" الرياضة، بينما الضرائب على المشروبات السكرية والحملات القومية تساعد على قرارات أصح دون إلغاء الحرية – وهذه فكرة "النَّدج". يؤمن البعض بالمسؤولية الشخصية فقط، والأبحاث تُظهر أن أصحاب الكفاءة الذاتية يحافظون على السلوك الصحي، لكن حتى الواثقون يحتاجون أماكن آمنة وأسعارًا عادلة. والموضوع مرتبط بالهوية: عاداتنا تُظهر من نحن، لكنها تتشكل بالأسرة والمجتمع والثقافة. لذلك يجب أن تكون المسؤولية مشتركة. شكرًا.',
    },
  ],
  '1.4': [
    {
      type: 'qa', title: 'Speaking – more discussion points', items: [
        q('Discuss', 'The impact of social media on teenagers in terms of causing stress.', 'تأثير السوشيال ميديا في التسبب في الضغط للمراهقين.', 'Social media can cause stress because teenagers compare themselves with perfect images, worry about likes and comments, and stay online late at night, which reduces sleep and increases anxiety.', 'السوشيال ميديا قد تسبب الضغط لأن المراهقين يقارنون أنفسهم بالصور المثالية ويقلقون بشأن الإعجابات والتعليقات ويسهرون، مما يقلل النوم ويزيد القلق.'),
        q('Discuss', 'To what extent do teenagers compare themselves to others online?', 'إلى أي مدى يقارن المراهقون أنفسهم بالآخرين على الإنترنت؟', 'To a large extent. Many teenagers check popular accounts every day and compare their clothes, bodies and weekends with them, like Nadia in Consolidation Review A, often without realizing that they are seeing only highlight reels.', 'إلى حد كبير؛ كثيرون يتفقدون الحسابات المشهورة يوميًا ويقارنون ملابسهم وأجسامهم وعطلاتهم بها – مثل نادية في المراجعة A – دون أن يدركوا أنهم يرون أبرز اللقطات فقط.'),
      ],
    },
  ],
  '1.5': [
    {
      type: 'qa', title: 'More Reflection Questions', items: [
        q('Discuss', 'What new questions do you now have about mental health, social media, or public responsibility?', 'ما الأسئلة الجديدة لديك؟', 'Should schools in Egypt have a counselor in every school? How can the government make social media safer for teenagers without limiting freedom?', 'هل يجب أن يكون في كل مدرسة مصرية أخصائي نفسي؟ وكيف تجعل الحكومة السوشيال ميديا أأمن للمراهقين دون تقييد الحرية؟'),
        q('Discuss', 'How did your own cultural background influence the way you interpreted the texts in this unit?', 'كيف أثّرت خلفيتك الثقافية على تفسيرك للنصوص؟', 'As an Egyptian, I see family as the first source of support, so I agreed strongly with the importance of social connection and shared responsibility.', 'كمصري أرى الأسرة المصدر الأول للدعم، لذلك اتفقت بقوة مع أهمية التواصل الاجتماعي والمسؤولية المشتركة.'),
      ],
    },
    selfAssess([
      p('read a health article for gist, identify key details, and support my answers with evidence from the text.', 'قراءة مقال صحي لفهم الفكرة العامة والتفاصيل ودعم إجاباتي بأدلة.'),
      p('identify the main argument and supporting points in an opinion article about social media and self-image.', 'تحديد الحجة الرئيسية والنقاط الداعمة في مقال رأي.'),
      p('analyze a multi-perspective opinion article: personal, social, and shared responsibility.', 'تحليل مقال متعدد وجهات النظر.'),
      p('understand and use: well-being, sedentary, mindfulness, resilience, agency, self-efficacy, structural barriers, locus of control, nudge, disempowering.', 'فهم واستخدام كلمات الوحدة.'),
      p('use participial phrases, relative clauses and conditionals correctly.', 'استخدام العبارات الاسمية وجمل الوصل والشرط.'),
      p('identify biased, evaluative and persuasive language; distinguish fact, opinion and biased claim.', 'اكتشاف اللغة المتحيزة والتمييز بين الحقيقة والرأي.'),
      p('construct a JRE argument and write an analytical paragraph.', 'بناء حجة JRE وكتابة فقرة تحليلية.'),
    ]),
  ],
  '2.1': [
    {
      type: 'writing', title: 'Presentation Task – Topic A', task: 'How does screen time affect teenagers’ mental health? Present at least TWO effects and explain them clearly.', taskAr: 'كيف يؤثر وقت الشاشة على الصحة النفسية للمراهقين؟ اعرض تأثيرين على الأقل.',
      model: 'Good morning. Today I will explain how screen time affects teenagers’ mental health.\nFirstly, heavy social media use is linked to anxiety and loneliness. Teenagers compare themselves with edited pictures, and they spend less time with friends face to face.\nSecondly, screens damage sleep. Using phones late at night keeps the brain active, and poor sleep is connected to low mood and poor concentration.\nHowever, screens are not all bad: taking regular breaks from screens can improve mood and sleep quality, and the 20-20-20 rule protects our eyes.\nIn conclusion, screen time harms mental health when it is uncontrolled, so we should set clear boundaries. Thank you.',
      modelAr: 'سأشرح كيف يؤثر وقت الشاشة على الصحة النفسية. أولًا، الاستخدام المكثف للسوشيال ميديا مرتبط بالقلق والوحدة؛ فالمراهق يقارن نفسه بصور معدلة ويقضي وقتًا أقل مع أصدقائه وجهًا لوجه. ثانيًا، الشاشات تضر النوم؛ فالموبايل ليلًا يبقي المخ نشطًا، وقلة النوم مرتبطة بسوء المزاج وضعف التركيز. لكن الشاشات ليست سيئة كلها: الاستراحات المنتظمة تحسن المزاج والنوم، وقاعدة 20-20-20 تحمي العين. في الختام، وقت الشاشة يضر عندما يكون غير منضبط، فيجب وضع حدود واضحة. شكرًا.',
    },
    {
      type: 'writing', title: 'Presentation Task – Topic C', task: 'What is the best way for Egyptian teenagers to balance screen time with offline activities? Refer to the audio and use examples from daily life or Egyptian culture.', taskAr: 'ما أفضل طريقة للمراهقين المصريين للموازنة بين الشاشات والأنشطة الأخرى؟',
      model: 'Good morning. In my opinion, the best way for Egyptian teenagers to balance screen time is to replace some screen hours with family and outdoor activities.\nFirst, we can use the strong family culture in Egypt: instead of everyone sitting on their phones, families can have “phone-free” meals and evening walks along the Nile Corniche.\nSecond, we should set clear boundaries, such as avoiding phones for an hour before bed; the audio explains that young people who set boundaries feel more in control of their habits.\nFinally, schools and youth centres can offer affordable sports and art clubs, because outdoor activities and creative hobbies offer advantages that screens cannot replicate.\nIn conclusion, balance is the key — not banning screens, but making real life more attractive. Thank you.',
      modelAr: 'في رأيي أفضل طريقة هي استبدال بعض ساعات الشاشة بأنشطة عائلية وخارجية. أولًا، نستغل ثقافة الأسرة المصرية: وجبات بدون موبايل ونزهات مسائية على الكورنيش. ثانيًا، نضع حدودًا واضحة مثل ترك الموبايل قبل النوم بساعة، والتسجيل يوضح أن من يضعون حدودًا يشعرون بتحكم أكبر. أخيرًا، تقدم المدارس ومراكز الشباب أندية رياضة وفنون بأسعار مناسبة لأن هذه الأنشطة تقدم ما لا تقدمه الشاشات. في الختام، الحل هو التوازن وليس المنع. شكرًا.',
    },
    {
      type: 'qa', title: 'Peer Assessment & Self-Reflection after your presentation', titleAr: 'تقييم الزملاء والتأمل الذاتي بعد العرض', note: 'Peer assessment = your classmates give you feedback on your presentation. Self-reflection = you think about what you did well and what you will improve next time.', noteAr: 'تقييم الزملاء: زملاؤك في الفصل يقيّمون عرضك ويعطونك ملاحظات. التأمل الذاتي: تفكر بنفسك فيما أجدت فيه وما ستحسّنه في المرة القادمة.', items: [
        q('Discuss', 'What did you do well? Which language features did you use (evidence, opinion, contrast, concluding)? What would you improve?', 'ماذا أجدت؟ وما الأدوات اللغوية التي استخدمتها؟ وماذا ستحسّن؟', 'I introduced the topic clearly and supported my points with evidence from the audio. I used “Firstly”, “However” and “In conclusion”. Next time I would look at the audience more and speak more slowly.', 'قدّمت الموضوع بوضوح ودعمت نقاطي بأدلة من التسجيل، واستخدمت Firstly وHowever وIn conclusion. المرة القادمة سأنظر للجمهور أكثر وأتكلم أبطأ.'),
      ],
    },
    {
      type: 'writing', title: 'Writing Task – Five sentences (another topic)', task: 'Should schools restrict students’ use of social media? Give your view in five sentences.', taskAr: 'هل يجب أن تقيّد المدارس استخدام الطلاب للسوشيال ميديا؟ (5 جمل)',
      model: 'In my view, schools should restrict social media during school hours, but not ban it completely. Notifications and scrolling distract students and make it harder to concentrate in class. Breaks without phones would also encourage students to talk face to face and play sports. However, social media can be useful for school projects and communication with teachers. Therefore, a clear school policy that limits use, rather than a total ban, is the best solution.',
      modelAr: 'في رأيي يجب أن تقيّد المدارس السوشيال ميديا أثناء اليوم الدراسي دون منعها تمامًا. الإشعارات والتصفح يشتتان الطلاب ويصعّبان التركيز. والفسح بدون موبايل تشجع الحديث وجهًا لوجه وممارسة الرياضة. لكن السوشيال ميديا قد تفيد في المشروعات والتواصل مع المعلمين. لذلك فسياسة واضحة تحدد الاستخدام هي الحل الأفضل لا المنع الكامل.',
    },
  ],
  '2.3': [
    {
      type: 'writing', title: 'Speaking (Explain) – Describe a sport or physical activity you enjoy', task: 'Describe a sport or physical activity you enjoy. Explain how it benefits your well-being. Use evidence from the reading.', taskAr: 'صف رياضة تحبها واشرح كيف تفيد رفاهيتك.',
      model: 'I really enjoy playing football with my friends twice a week. Physically, it improves my fitness, strength and coordination. Mentally, it reduces my anxiety before exams and improves my mood, because exercise releases endorphins. Socially, it teaches me teamwork and how to lose gracefully, which are important life skills. Most importantly, I play because I enjoy it, and the recording says that enjoyment is the strongest reason young people keep doing sport.',
      modelAr: 'أحب كرة القدم مع أصدقائي مرتين أسبوعيًا. بدنيًا تحسن لياقتي وقوتي وتوافقي، ونفسيًا تقلل قلقي قبل الامتحانات وتحسن مزاجي بسبب الإندورفين، واجتماعيًا تعلّمني العمل الجماعي وتقبّل الخسارة. والأهم أنني ألعب لأنني أستمتع، والتسجيل يقول إن المتعة أقوى سبب لاستمرار الشباب في الرياضة.',
    },
  ],
  '2.5': [
    {
      type: 'qa', title: 'Reflection Questions', items: [
        q('Discuss', 'How have your views about leisure and well-being changed during this unit?', 'كيف تغيرت آراؤك؟', 'I used to think leisure meant resting and watching series. Now I understand that active leisure — sport, creative arts and outdoor challenges — gives a sense of achievement and supports my mental health.', 'كنت أظن أن الترفيه راحة ومسلسلات، والآن أفهم أن الترفيه النشط يمنح الإنجاز ويدعم صحتي النفسية.'),
        q('Discuss', 'Which claims in the unit were based on solid evidence, and which mostly on opinion?', 'أي الادعاءات مبنية على أدلة؟', 'Evidence: the WHO activity guideline, research on cortisol and Arts Council England research. Opinion: “creative hobbies literally make you smarter” is a strong claim that needs more evidence.', 'الأدلة: إرشادات منظمة الصحة العالمية وأبحاث الكورتيزول ومجلس الفنون. الرأي: "الهوايات تجعلك أذكى حرفيًا" ادعاء قوي يحتاج أدلة أكثر.'),
        q('Discuss', 'Which grammatical structure do you find most challenging in this unit? Why?', 'أي قاعدة أصعب؟', 'Verbs whose meaning changes with a gerund or an infinitive (stop, remember, try), because both forms are correct but mean different things.', 'الأفعال التي يتغير معناها (stop – remember – try) لأن الشكلين صحيحان لكن المعنى مختلف.'),
      ],
    },
    selfAssess([
      p('read a research report, magazine articles and a literary extract for gist and key detail.', 'قراءة تقرير ومقالات ومقتطف أدبي.'),
      p('analyze how Egyptian cultural values shape leisure choices.', 'تحليل تأثير القيم المصرية على اختيارات الترفيه.'),
      p('identify how the narrator’s mood shifts across a personal narrative.', 'تحديد تغير مزاج الراوي.'),
      p('use verbs + gerund, verbs + to-infinitive, and verbs that change meaning (stop, remember, try).', 'استخدام الـ gerund والـ infinitive.'),
      p('write an opinion paragraph and a diary entry (150–180 words) using narrative tenses, a simile and reflection.', 'كتابة فقرة رأي ويوميات.'),
      p('construct structured arguments and acknowledge counter-arguments.', 'بناء الحجج والاعتراف بالرأي المعارض.'),
    ]),
  ],
  '3.1': [
    {
      type: 'qa', title: 'Timeline task – Rank the top three milestones and defend your order', items: [
        q('Evaluate', 'Rank the top three milestones and defend your order to a partner who disagrees.', 'رتّب أهم 3 أحداث ودافع عن ترتيبك.', '1) 1822 – Champollion deciphered the Rosetta Stone: without it, we could not read our own history. 2) 3100 BC – King Narmer united Egypt and the first hieroglyphic records were created: the start of Egyptian identity. 3) 2025 – the GEM opened: it presents the whole story to the world and to new generations. Although some may choose Alexandria’s founding, it shaped one city rather than the whole nation’s memory.', '1) فك رموز حجر رشيد: بدونه لم نكن لنقرأ تاريخنا. 2) توحيد نارمر لمصر وأول سجلات هيروغليفية: بداية الهوية المصرية. 3) افتتاح المتحف الكبير: يقدم القصة كاملة للعالم والأجيال. ورغم أن البعض قد يختار تأسيس الإسكندرية، فإنها شكلت مدينة واحدة لا ذاكرة الأمة كلها.'),
      ],
    },
  ],
  '3.5': [
    {
      type: 'qa', title: 'Reflection Questions', items: [
        q('Discuss', 'How have your views about the role of physical sites, museums and digital platforms in preserving Egyptian history changed?', 'كيف تغيرت آراؤك؟', 'I used to trust historical posts online easily. Now I see museums and sites as the real evidence, and I check viral posts before sharing them.', 'كنت أثق بسهولة في المنشورات التاريخية، والآن أرى المتاحف والمواقع كالدليل الحقيقي وأتحقق من المنشورات قبل مشاركتها.'),
        q('Discuss', 'Which text in this unit did you find most persuasive, and why?', 'أي نص كان الأكثر إقناعًا؟', '“The Algorithm and the Archive”, because it used a clear example (the Great Pyramid myth) and a strong conclusion about media literacy.', '"الخوارزمية والأرشيف" لأنه استخدم مثالًا واضحًا (خرافة الهرم) وخاتمة قوية عن الوعي الإعلامي.'),
        q('Discuss', 'What new questions do you now have about how Egyptian history is preserved and presented to future generations?', 'ما أسئلتك الجديدة؟', 'Should Egyptian artifacts abroad, like the Rosetta Stone, be returned? How can museums tell the stories of ordinary ancient Egyptians, not only kings?', 'هل يجب إعادة القطع المصرية بالخارج مثل حجر رشيد؟ وكيف تروي المتاحف قصص المصريين العاديين لا الملوك فقط؟'),
      ],
    },
    selfAssess([
      p('identify tone, evaluative language and selective framing in media texts.', 'تحديد النبرة واللغة التقييمية والتأطير الانتقائي.'),
      p('use prepositional phrases of place and time accurately.', 'استخدام حروف الجر للمكان والزمان.'),
      p('use concession clauses to acknowledge and respond to counter-arguments.', 'استخدام جمل التنازل.'),
      p('write a discursive paragraph and a news report (passive voice).', 'كتابة فقرة نقاشية وتقرير إخباري.'),
      p('apply media literacy skills to evaluate the reliability of historical social media content.', 'تقييم موثوقية المحتوى التاريخي على السوشيال ميديا.'),
      p('listen to media reports and distinguish between stated and unstated information (T/F/NG).', 'التمييز بين المذكور وغير المذكور.'),
    ]),
  ],
  '4.2': [
    {
      type: 'qa', title: 'More Speaking & Reflection', items: [
        q('Discuss', 'Is it possible to avoid brand culture completely in today’s world? What would that look like?', 'هل يمكن تجنب ثقافة الماركات تمامًا؟', 'Not completely, because brands are everywhere — on our phones, food and clothes. Avoiding them would mean buying only unbranded products and ignoring adverts, which is very difficult. A more realistic goal is mindful consumption: choosing for quality and need, not for the logo.', 'ليس تمامًا لأن الماركات في كل مكان. تجنبها يعني شراء منتجات بلا ماركة وتجاهل الإعلانات وهذا صعب جدًا. الهدف الواقعي هو الاستهلاك الواعي: الاختيار للجودة والحاجة لا للشعار.'),
        q('Discuss', 'Real-world connection: What patterns do you notice in your brand choices (shoes, clothing, food)?', 'ما الأنماط في اختياراتك للماركات؟', 'For shoes and clothes I usually choose famous brands because I want to fit in with my friends, but for food I choose by taste and price. This shows that I choose brands for feelings when other people can see them.', 'في الأحذية والملابس أختار الماركات المشهورة لأريد الاندماج مع أصدقائي، وفي الطعام أختار حسب الطعم والسعر؛ أي أنني أختار الماركة للمشاعر عندما يراها الآخرون.'),
      ],
    },
  ],
  '4.3': [
    {
      type: 'list', title: 'Oral Review Presentation (2 minutes)', titleAr: 'عرض شفهي لمراجعة تطبيق – نفس هيكل المراجعة المكتوبة', items: [
        p('1. Choose a digital platform or app you know well and have a clear opinion about.', 'اختر تطبيقًا تعرفه جيدًا ولك رأي واضح فيه.'),
        p('2. Identify your audience (classmates, potential users).', 'حدد جمهورك.'),
        p('3. Follow the four-part structure: Introduction – Positives – Negatives – Conclusion & recommendation.', 'اتبع الهيكل الرباعي.'),
        p('4. Use brief notes (maximum 5) and do not read from a full script.', 'استخدم ملاحظات قصيرة (5 بحد أقصى) ولا تقرأ نصًا كاملًا.'),
        p('Model: use the YouTube review in the writing task below as your spoken review.', 'النموذج: استخدم مراجعة يوتيوب في مهمة الكتابة كعرض شفهي.'),
      ],
    },
  ],
  '4.5': [
    {
      type: 'qa', title: 'Reflection Questions', items: [
        q('Discuss', 'How have your views about your own consumption habits changed during this unit?', 'كيف تغيرت نظرتك لعاداتك الاستهلاكية؟', 'I now notice the tricks behind sales and brands, and I realize that my time and attention are also being consumed by apps.', 'أصبحت ألاحظ الحيل وراء التخفيضات والماركات، وأدرك أن وقتي وانتباهي يُستهلكان أيضًا بواسطة التطبيقات.'),
        q('Discuss', 'Which of the four lessons did you find most personally relevant? Why?', 'أي درس كان الأقرب لك؟', 'Digital Consumption, because I spend many hours on my phone and never thought about how apps are designed to keep me online.', 'الاستهلاك الرقمي، لأنني أقضي ساعات على الموبايل ولم أفكر في كيفية تصميم التطبيقات لإبقائي.'),
        q('Discuss', 'Which grammar structure was the most challenging? What ONE change to your consumption habits would you commit to making?', 'أي قاعدة أصعب؟ وما التغيير الذي ستلتزم به؟', 'Fronting with inversion (Rarely do…) was the most challenging, so I will practise rewriting sentences. My change: I will turn off notifications while studying.', 'التقديم مع القلب (Rarely do…) كان الأصعب. وسألتزم بإيقاف الإشعارات أثناء المذاكرة.'),
      ],
    },
    selfAssess([
      p('read a consumer article and a report for gist and key details, supported by evidence.', 'قراءة مقال وتقرير ودعم الإجابات بالأدلة.'),
      p('read about sale psychology (loss aversion, urgency, social proof).', 'فهم سيكولوجية التخفيضات.'),
      p('use the present perfect with since, for, just, already, yet, never and ever.', 'استخدام المضارع التام.'),
      p('use fronting to add emphasis: a time phrase, a result phrase or a contrasting phrase.', 'استخدام التقديم.'),
      p('write an opinion article (headline, clear opinion, conclusion) and a review.', 'كتابة مقال رأي ومراجعة.'),
      p('answer a JRE question about brand culture with a claim, evidence and explanation.', 'الإجابة عن سؤال JRE.'),
    ]),
  ],
  '5.2': [
    {
      type: 'qa', title: 'Speaking Rounds 1 & 2', items: [
        q('Discuss', 'Round 1 – Power Ranking: Which renewable energy source deserves the 1st spot?', 'أي مصدر طاقة متجددة يستحق المركز الأول؟', 'Solar energy deserves the first spot, especially in Egypt. The cost of solar panels has dropped sharply, Egypt has strong sunshine all year, and Benban Solar Park proves it works on a large scale. With battery storage improving, intermittency is becoming less of a problem.', 'الطاقة الشمسية خاصة في مصر: تكلفة الألواح انخفضت بشدة، والشمس قوية طوال العام، وبنبان تثبت النجاح على نطاق واسع، ومع تطور البطاريات تقل مشكلة التقطع.'),
        q('Discuss', 'Round 2 – Opportunity or Obstacle? Is the renewable energy transition a golden opportunity or a dangerous challenge?', 'هل التحول للطاقة المتجددة فرصة ذهبية أم تحدٍّ خطير؟', 'It is a golden opportunity. Renewable energy is now cheaper than fossil fuels in many countries, it creates new jobs, and developing nations can leapfrog fossil fuels. The challenges, such as intermittency, are real but are being solved by battery storage.', 'فرصة ذهبية: أصبحت أرخص من الوقود الأحفوري في دول كثيرة، وتخلق وظائف، وتستطيع الدول النامية القفز فوق الوقود الأحفوري، والتحديات كالتقطع حقيقية لكن البطاريات تحلها.'),
      ],
    },
  ],
  '5.3': [
    {
      type: 'qa', title: 'Egypt’s Journey Towards a Greener Future (picture discussion)', items: [
        q('Discuss', 'Look at the picture. What environmental challenges does Egypt face? What actions do people take to help?', 'ما التحديات البيئية التي تواجهها مصر؟ وماذا يفعل الناس للمساعدة؟', 'Egypt faces water shortage, extreme heat, air pollution in big cities, plastic waste and rising sea levels in the Delta. People help by using solar energy (like Benban Solar Park), recycling, reducing plastic bags, planting trees and joining clean-up campaigns.', 'تواجه مصر نقص المياه والحر الشديد وتلوث الهواء في المدن الكبرى ونفايات البلاستيك وارتفاع البحر في الدلتا. ويساعد الناس باستخدام الطاقة الشمسية (مثل بنبان) وإعادة التدوير وتقليل الأكياس وزراعة الأشجار والمشاركة في حملات النظافة.'),
      ],
    },
  ],
  '5.4': [
    {
      type: 'qa', title: 'Summit program & annotation task', items: [
        q('Discuss', 'Read the Young Eco-Leaders Summit program and imagine you could organize a similar event at your own school. What would you add or change?', 'ماذا ستضيف أو تغير لو نظمت قمة مشابهة في مدرستك؟', 'I would add a practical “School Energy Audit” session where students measure electricity use, and a local clean-up trip to the Nile or a nearby park. I would also invite young Egyptian innovators to share their projects.', 'سأضيف جلسة عملية "مراجعة طاقة المدرسة" يقيس فيها الطلاب استهلاك الكهرباء، ورحلة تنظيف للنيل أو حديقة قريبة، ودعوة مبتكرين مصريين شباب لعرض مشروعاتهم.'),
        q('Find', 'Annotate the text: (a) examples of young Egyptians taking action (b) evidence or facts (c) challenges addressed.', 'دوّن ملاحظات: (أ) أمثلة التحرك (ب) الأدلة (ج) التحديات.', '(a) Omar Taha’s team designed a low-cost solar water heater; Farida Mustafa started a Nile clean-up campaign. (b) The heater can reduce bills by up to 40%; materials cost less than 3,000 EGP; the campaign grew from 5 friends to over 200 volunteers within a year. (c) High electricity bills and energy use, and pollution of the rapidly changing Nile.', '(أ) سخان عمر الشمسي وحملة فريدة لتنظيف النيل. (ب) تقليل الفاتورة حتى 40%، والتكلفة أقل من 3000 جنيه، والحملة من 5 أصدقاء لأكثر من 200 متطوع. (ج) فواتير الكهرباء واستهلاك الطاقة وتلوث النيل.'),
      ],
    },
  ],
  '5.5': [
    {
      type: 'qa', title: 'Reflection Questions', items: [
        q('Discuss', 'What is the most important thing you learned about climate change in this unit? Why did it surprise or interest you?', 'ما أهم شيء تعلمته؟', 'That the poorest communities, who contribute the least to climate change, are often the hardest hit. It surprised me because it shows that climate change is also a question of fairness.', 'أن أفقر المجتمعات – الأقل مساهمة – هي الأكثر تضررًا، وفاجأني لأنه يوضح أن تغير المناخ قضية عدالة أيضًا.'),
        q('Discuss', 'Do you think individual or collective actions are more effective? Use at least one cause-and-effect structure.', 'أيهما أكثر فعالية: الفردي أم الجماعي؟', 'Collective actions are more effective because they work on a large scale; as a result, projects like Benban reduce emissions far more than one person could. However, individual actions lead to collective change when many people join.', 'الجماعية أكثر فعالية لأنها على نطاق واسع، ونتيجة لذلك تقلل مشروعات مثل بنبان الانبعاثات أكثر بكثير من فرد، لكن الأفعال الفردية تؤدي للتغيير الجماعي عندما ينضم كثيرون.'),
        q('JRE', 'What is one action you personally commit to taking after studying this unit? Construct a JRE response.', 'ما الفعل الذي تلتزم به؟ (JRE)', 'Justify: I will stop using single-use plastic bottles. Reason: plastic pollutes the Nile and the sea and harms animals. Evidence: young people like Farida have shown that small actions grow — her campaign reached over two hundred volunteers in one year.', 'سأتوقف عن الزجاجات البلاستيكية أحادية الاستخدام، لأن البلاستيك يلوث النيل والبحر ويضر الحيوانات، والدليل أن أفعالًا صغيرة مثل حملة فريدة وصلت لأكثر من 200 متطوع في عام.'),
      ],
    },
    selfAssess([
      p('read a climate article for gist and key details, supported by evidence.', 'قراءة مقال عن المناخ.'),
      p('understand and use: greenhouse effect, fossil fuels, carbon emissions, biodiversity, renewable, intermittency, sustainability.', 'فهم واستخدام كلمات الوحدة.'),
      p('use cause-and-effect structures: because of / owing to / since / therefore / leads to / as a result.', 'استخدام تراكيب السبب والنتيجة.'),
      p('use modal verbs (could, should, may, must) to present facts carefully and make recommendations.', 'استخدام الأفعال الناقصة.'),
      p('listen to a podcast about the energy transition and take part in a debate.', 'الاستماع لبودكاست والمشاركة في مناظرة.'),
      p('write an argumentative paragraph and an informational leaflet; use reported speech.', 'كتابة فقرة جدلية ونشرة، واستخدام الكلام المنقول.'),
    ]),
  ],
}

export function applyAdditions(lessons) {
  lessons.forEach((l) => {
    const add = ADDITIONS[l.id]
    if (!add || l._added) return
    const tipIdx = l.blocks.map((b) => b.type).lastIndexOf('tip')
    const at = tipIdx >= 0 && tipIdx === l.blocks.length - 1 ? tipIdx : l.blocks.length
    l.blocks.splice(at, 0, ...add)
    l._added = true
  })
}
