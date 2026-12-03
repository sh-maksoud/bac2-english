import { p, q, mcq, tf, v, LISTEN_NOTE } from './h.js'

export const unit5 = {
  id: 5,
  concept: 'Sharing the Planet',
  title: 'The Greenhouse Effect',
  titleAr: 'ظاهرة الاحتباس الحراري',
  color: '#588157',
  overview: [
    {
      type: 'text', title: 'Unit Overview', titleAr: 'نظرة عامة على الوحدة', numbered: false, paras: [
        p('This unit explores the concept of responsibility in relation to one of the most urgent issues of our time: the climate crisis. You will examine the causes and consequences of climate change, investigate renewable energy solutions, explore how young people are taking environmental action, and study real green initiatives taking place in Egypt.',
          'تستكشف هذه الوحدة مفهوم المسؤولية فيما يتعلق بواحدة من أكثر قضايا عصرنا إلحاحًا: أزمة المناخ. ستدرس أسباب تغير المناخ ونتائجه، وتبحث في حلول الطاقة المتجددة، وتستكشف كيف يتخذ الشباب خطوات بيئية، وتدرس مبادرات خضراء حقيقية في مصر.'),
        p('Through reading, discussion, inquiry, and writing tasks, you will develop the ability to analyze arguments critically, evaluate sources, construct JRE paragraphs, and communicate your ideas about environmental responsibility with clarity and confidence.',
          'ومن خلال القراءة والمناقشة والبحث والكتابة، ستنمي القدرة على تحليل الحجج بشكل نقدي وتقييم المصادر وكتابة فقرات JRE والتعبير عن أفكارك حول المسؤولية البيئية بوضوح وثقة.'),
      ],
    },
    {
      type: 'list', title: 'Language – You will:', items: [
        p('use cause-and-effect structures (leads to, as a result, because of).', 'استخدام تراكيب السبب والنتيجة.'),
        p('use modal verbs to present facts carefully and make recommendations.', 'استخدام الأفعال الناقصة لعرض الحقائق بحذر وتقديم التوصيات.'),
        p('use adverbials of degree and frequency to add precision and emphasis.', 'استخدام ظروف الدرجة والتكرار للدقة والتأكيد.'),
        p('use reported speech to present the viewpoints of others.', 'استخدام الكلام المنقول لعرض آراء الآخرين.'),
        p('write argumentative paragraphs and informational leaflets.', 'كتابة فقرات جدلية ونشرات معلوماتية.'),
      ],
    },
    {
      type: 'qa', title: 'Inquiry Question: How do human activities contribute to climate change, and what can we do to reduce their impact?', titleAr: 'المخطط: آثار تغير المناخ – ذوبان الجليد، الأحوال الجوية المتطرفة، حرائق الغابات…', items: [
        q('Explain', 'Which effect of climate change do you think has the greatest impact on people’s lives? Why?', 'أي أثر لتغير المناخ له التأثير الأكبر على حياة الناس؟', 'I think extreme heat and drought have the greatest impact, because they reduce crops and water and make daily life and work very difficult, especially for poor communities.', 'أعتقد أن الحر الشديد والجفاف لهما التأثير الأكبر لأنهما يقللان المحاصيل والمياه ويجعلان الحياة والعمل صعبين جدًا خاصة على الفقراء.'),
        q('Analyze', 'How might one effect of climate change lead to another? Give an example.', 'كيف يؤدي أثر لآخر؟ اعط مثالًا.', 'Rising temperatures cause ice to melt, which leads to rising sea levels, which then cause flooding in coastal cities such as Alexandria.', 'ارتفاع الحرارة يذيب الجليد، فيرتفع منسوب البحر، فتحدث فيضانات في المدن الساحلية مثل الإسكندرية.'),
        q('Discuss', 'What does taking action mean? How can individuals, schools and communities help? Why is it important to act now rather than later?', 'ماذا يعني اتخاذ إجراء؟ ولماذا الآن؟', 'Individuals can save energy, reduce plastic and plant trees; schools can install solar panels and recycle; communities can organize clean-up campaigns. We must act now because scientists warn that every fraction of a degree matters and the window for action is narrowing.', 'الأفراد يوفرون الطاقة ويقللون البلاستيك ويزرعون الأشجار، والمدارس تركب ألواحًا شمسية وتعيد التدوير، والمجتمعات تنظم حملات نظافة. ويجب التحرك الآن لأن العلماء يحذرون أن كل جزء من درجة مهم وأن فرصة التحرك تضيق.'),
      ],
    },
  ],
  lessons: [
    /* ======================= 5.1 ======================= */
    {
      id: '5.1', section: 'Section A: Climate Change', title: 'The Climate Crisis', titleAr: 'أزمة المناخ',
      blocks: [
        {
          type: 'text', title: 'Can our planet withstand the rapid pace of climate change?', titleAr: 'هل يستطيع كوكبنا تحمّل سرعة تغير المناخ؟', numbered: false, paras: [
            p('Our planet’s climate is changing faster than at any point in recorded history. In this lesson, you will explore the science behind the climate crisis, examine its wide-ranging effects on people and ecosystems, and consider what urgent action looks like.',
              'يتغير مناخ كوكبنا أسرع من أي وقت في التاريخ المسجل. في هذا الدرس ستستكشف العلم وراء أزمة المناخ، وتدرس آثارها الواسعة على الناس والأنظمة البيئية، وتفكر في شكل التحرك العاجل.'),
            p('The greenhouse effect: solar radiation enters the atmosphere, heat is trapped by CO₂ and other gases, raising global temperatures.', 'الاحتباس الحراري: يدخل إشعاع الشمس الغلاف الجوي، وتحبس الحرارةَ غازاتُ ثاني أكسيد الكربون وغيرها، فترتفع درجات الحرارة عالميًا.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion in pairs', items: [
            q('Explain', 'What are the main causes and effects of climate change?', 'ما الأسباب والآثار الرئيسية لتغير المناخ؟', 'The main cause is burning fossil fuels (coal, oil and gas), which releases CO₂ and traps heat. The effects include melting ice and rising seas, extreme weather, loss of biodiversity and damage to crops and food security.', 'السبب الرئيسي حرق الوقود الأحفوري الذي يطلق ثاني أكسيد الكربون ويحبس الحرارة. والآثار: ذوبان الجليد وارتفاع البحار، والطقس المتطرف، وفقدان التنوع البيولوجي، وتضرر المحاصيل والأمن الغذائي.'),
            q('Explain', 'How does the greenhouse effect warm the Earth?', 'كيف يدفئ الاحتباس الحراري الأرض؟', 'Sunlight enters the atmosphere and warms the Earth. Gases such as CO₂ trap some of the heat instead of letting it escape into space, so global temperatures rise.', 'ضوء الشمس يدخل ويدفئ الأرض، وغازات مثل ثاني أكسيد الكربون تحبس جزءًا من الحرارة بدل أن تخرج للفضاء فترتفع الحرارة.'),
            q('Analyze', 'How are melting ice, extreme weather, and crop damage connected to each other?', 'كيف ترتبط هذه الآثار ببعضها؟', 'They all come from rising global temperatures. Higher temperatures melt ice, make storms and droughts stronger, and change rainfall patterns, which damages crops.', 'كلها نتيجة ارتفاع الحرارة: الحرارة تذيب الجليد، وتقوي العواصف والجفاف، وتغير أنماط الأمطار فتتضرر المحاصيل.'),
            q('Evaluate', 'Do you agree that humans are the main cause of climate change? Why or why not?', 'هل توافق أن الإنسان هو السبب الرئيسي؟', 'Yes. Scientists around the world agree that human activity — especially burning fossil fuels since the Industrial Revolution — is the primary driver of the climate crisis.', 'نعم. علماء العالم متفقون على أن النشاط البشري – خاصة حرق الوقود الأحفوري منذ الثورة الصناعية – هو المحرك الأساسي للأزمة.'),
          ],
        },
        {
          type: 'text', title: 'Mass Media: The Climate Crisis: Understanding Our Burning Planet – by Dr. Amara Osei', titleAr: 'أزمة المناخ: فهم كوكبنا المحترق – النص كامل بالترجمة', paras: [
            p('The Earth’s climate is changing at a never-before-seen rate. Scientists around the world agree that human activity is the primary driver of what we now call the climate crisis. Since the Industrial Revolution, the burning of fossil fuels — coal, oil, and natural gas — has released billions of tons of carbon dioxide (CO₂) into the atmosphere. As a consequence, these emissions create what is known as the “Greenhouse Effect”, which traps heat and raises global temperatures.',
              'يتغير مناخ الأرض بمعدل لم يُشهد من قبل. ويتفق العلماء حول العالم على أن النشاط البشري هو المحرك الأساسي لما نسميه الآن أزمة المناخ. فمنذ الثورة الصناعية، أطلق حرق الوقود الأحفوري – الفحم والبترول والغاز الطبيعي – مليارات الأطنان من ثاني أكسيد الكربون في الغلاف الجوي. ونتيجة لذلك تخلق هذه الانبعاثات ما يُعرف بـ"ظاهرة الاحتباس الحراري" التي تحبس الحرارة وترفع درجات الحرارة عالميًا.'),
            p('The effects are already being felt across the planet. In the Arctic, ice sheets are melting at an alarming rate. Glaciers that have existed for thousands of years are getting smaller. As a result of this rapid melting, sea levels are rising, threatening coastal communities and low-lying island nations. Scientists predict that without immediate action, sea levels could rise by up to one meter by 2100, making hundreds of millions of people homeless.',
              'والآثار محسوسة بالفعل في كل أنحاء الكوكب. ففي القطب الشمالي تذوب الصفائح الجليدية بمعدل مقلق، والأنهار الجليدية الموجودة منذ آلاف السنين تتقلص. ونتيجة لهذا الذوبان السريع يرتفع منسوب البحار، مهددًا المجتمعات الساحلية والدول الجزرية المنخفضة. ويتوقع العلماء أنه بدون تحرك فوري قد يرتفع منسوب البحر حتى متر واحد بحلول 2100، مما يجعل مئات الملايين بلا مأوى.'),
            p('Extreme weather events are becoming more frequent and more severe. Because of rising global temperatures, hurricanes, wildfires, droughts, and floods are occurring with greater intensity. In 2023 alone, wildfires damaged parts of Canada, Greece, and Australia. Record-breaking temperatures were recorded on every continent. Consequently, the human and economic cost of these disasters is shocking and continues to grow each year.',
              'والظواهر الجوية المتطرفة أصبحت أكثر تكرارًا وشدة. فبسبب ارتفاع الحرارة عالميًا تحدث الأعاصير وحرائق الغابات والجفاف والفيضانات بشدة أكبر. ففي عام 2023 وحده أتلفت الحرائق أجزاء من كندا واليونان وأستراليا، وسُجلت درجات حرارة قياسية في كل القارات. ونتيجة لذلك، فإن التكلفة البشرية والاقتصادية لهذه الكوارث صادمة وتستمر في الارتفاع كل عام.'),
            p('Biodiversity is also under serious threat. Since habitats shift and temperatures change, countless species struggle to adapt. Coral reefs, often called the rain forests of the sea, are dying due to ocean warming and acidification. As a result, the Great Barrier Reef has experienced mass bleaching events repeatedly in recent years. Experts warn that human activity has led to the sixth mass extinction event in Earth’s history.',
              'والتنوع البيولوجي أيضًا تحت تهديد خطير؛ فبما أن المواطن الطبيعية تتغير ودرجات الحرارة تتبدل، تكافح أنواع لا حصر لها للتكيف. والشعاب المرجانية – التي تُسمى غالبًا غابات البحر المطيرة – تموت بسبب احترار المحيطات وتحمضها، ونتيجة لذلك تعرض الحاجز المرجاني العظيم لموجات ابيضاض جماعي متكررة في السنوات الأخيرة. ويحذر الخبراء من أن النشاط البشري أدى إلى حدث الانقراض الجماعي السادس في تاريخ الأرض.'),
            p('Agriculture and food security are at risk too. Due to changing rainfall patterns and extreme heat, crop production is being reduced in many parts of the world. As a result, regions that were once fertile are becoming increasingly dry. Meanwhile, other areas face disastrous floods that destroy harvests. Sadly, the poorest communities, who contribute the least to climate change, are often the hardest hit.',
              'والزراعة والأمن الغذائي في خطر أيضًا؛ فبسبب تغير أنماط الأمطار والحر الشديد ينخفض إنتاج المحاصيل في أماكن كثيرة من العالم، ونتيجة لذلك تصبح مناطق كانت خصبة جافة بشكل متزايد، بينما تواجه مناطق أخرى فيضانات كارثية تدمر المحاصيل. والمؤسف أن أفقر المجتمعات، وهي الأقل مساهمة في تغير المناخ، غالبًا ما تكون الأكثر تضررًا.'),
            p('The scientific consensus is clear. If global temperatures rise by more than 1.5°C above pre-industrial levels, the results could be disastrous and irreversible. The window for action is narrowing. Every fraction of a degree matters. The decisions we make today, individually and collectively, will determine the kind of planet we leave for future generations.',
              'والإجماع العلمي واضح: إذا ارتفعت درجات الحرارة أكثر من 1.5 درجة مئوية فوق مستويات ما قبل الصناعة، فقد تكون النتائج كارثية ولا رجعة فيها. وفرصة التحرك تضيق، وكل جزء من الدرجة مهم. والقرارات التي نتخذها اليوم، أفرادًا وجماعات، ستحدد شكل الكوكب الذي نتركه للأجيال القادمة.'),
          ],
        },
        {
          type: 'qa', title: 'Read paragraphs 2–6 and write the correct heading for each paragraph', titleAr: 'العناوين: Biodiversity threats – Food security – Melting ice & rising seas – Extreme weather events – The urgency of action', items: [
            q('Choose', 'Paragraph 2', '', 'Melting ice & rising seas', 'ذوبان الجليد وارتفاع البحار'),
            q('Choose', 'Paragraph 3', '', 'Extreme weather events', 'الظواهر الجوية المتطرفة'),
            q('Choose', 'Paragraph 4', '', 'Biodiversity threats', 'تهديدات التنوع البيولوجي'),
            q('Choose', 'Paragraph 5', '', 'Food security', 'الأمن الغذائي'),
            q('Choose', 'Paragraph 6', '', 'The urgency of action', 'ضرورة التحرك العاجل'),
            q('Find', 'Read the first paragraph carefully. Guess the meaning of the words in bold.', 'خمّن معنى الكلمات.', 'primary driver = the main cause; fossil fuels = coal, oil and gas formed from ancient plants and animals; emissions = gases released into the air; traps = keeps something inside and does not let it escape.', 'primary driver = السبب الرئيسي / fossil fuels = الوقود الأحفوري / emissions = الانبعاثات / traps = يحبس.'),
          ],
        },
        {
          type: 'qa', title: 'JRE', items: [
            q('JRE', 'To what extent do you agree that humans are mainly responsible for climate change? Support your answer with reasons and evidence from the text.', 'إلى أي مدى الإنسان مسؤول؟', 'I strongly agree. The text says scientists around the world agree that “human activity is the primary driver” of the crisis, because burning fossil fuels since the Industrial Revolution has released billions of tons of CO₂, which traps heat. Experts even warn that human activity has led to the sixth mass extinction.', 'أوافق بشدة. يقول النص إن العلماء متفقون على أن "النشاط البشري هو المحرك الأساسي" لأن حرق الوقود منذ الثورة الصناعية أطلق مليارات الأطنان من CO₂، بل يحذر الخبراء من أن الإنسان أدى للانقراض الجماعي السادس.'),
            q('JRE', 'How do you think climate change is an urgent global crisis? Give reasons and evidence to support your claim.', 'لماذا أزمة المناخ عاجلة وعالمية؟', 'It is urgent because its effects are already happening everywhere: record temperatures on every continent, wildfires in Canada, Greece and Australia in 2023, and rising seas that could make hundreds of millions homeless by 2100. Above 1.5°C the results could be irreversible.', 'عاجلة لأن آثارها تحدث الآن في كل مكان: حرارة قياسية في كل القارات، وحرائق 2023، وارتفاع البحار الذي قد يشرد مئات الملايين بحلول 2100، وفوق 1.5 درجة قد تصبح النتائج لا رجعة فيها.'),
          ],
        },
        {
          type: 'qa', title: 'Comprehension Check – Choose the correct answer', items: [
            mcq('1. The phrase “greenhouse effect” refers to:', 'تعبير الاحتباس الحراري يشير إلى:', ['plants growing in a greenhouse', 'the trapping of heat in the atmosphere', 'a reduction in air pollution', 'the cooling of the Earth’s surface'], 1, 'Emissions create the greenhouse effect, “which traps heat and raises global temperatures”.', 'حبس الحرارة في الغلاف الجوي.'),
            mcq('2. According to the text, which group is most at risk from food insecurity?', 'أي مجموعة أكثر عرضة لانعدام الأمن الغذائي؟', ['Arctic communities', 'The world’s poorest communities', 'Island nations', 'Coral reef ecosystems'], 1, '“The poorest communities … are often the hardest hit.”', 'أفقر المجتمعات.'),
          ],
        },
        {
          type: 'tfng', items: [
            tf('Human activity is a contributing factor to climate change.', 'النشاط البشري عامل مساهم في تغير المناخ.', 'T', 'Scientists agree that human activity is “the primary driver” of the climate crisis.', 'العلماء متفقون أنه المحرك الأساسي.'),
            tf('Sea levels are currently falling around the world.', 'منسوب البحار ينخفض حاليًا.', 'F', '“As a result of this rapid melting, sea levels are rising.”', 'المنسوب يرتفع.'),
            tf('The poorest communities are also the biggest contributors to climate change.', 'أفقر المجتمعات هي الأكثر مساهمة في تغير المناخ.', 'F', 'They “contribute the least to climate change”.', 'هي الأقل مساهمة.'),
          ],
        },
        {
          type: 'qa', title: 'Answer the following questions', items: [
            q('Explain', 'What specific event does the author use to illustrate the threat to biodiversity?', 'ما الحدث الذي يوضح تهديد التنوع البيولوجي؟', 'The repeated mass bleaching events of the Great Barrier Reef, caused by ocean warming and acidification.', 'موجات الابيضاض الجماعي المتكررة للحاجز المرجاني العظيم.'),
            q('Explain', 'Which phrase in the text means “becoming dry and lacking water”?', 'أي عبارة تعني "يصبح جافًا ويفتقر للماء"؟', '“becoming increasingly dry”', 'becoming increasingly dry'),
            q('Analyze', 'Which phrase in the final paragraph suggests the situation is very serious and time is running out?', 'أي عبارة في الفقرة الأخيرة توحي بأن الوقت ينفد؟', '“The window for action is narrowing.” (also “Every fraction of a degree matters.”)', '"فرصة التحرك تضيق".'),
            q('Analyze', 'How do the consequences of unchecked climate change affect both people and the environment? Use examples from the text.', 'كيف تؤثر العواقب على الناس والبيئة؟', 'People: rising seas could make hundreds of millions homeless, extreme weather has a shocking human and economic cost, and crop production is falling. Environment: glaciers are shrinking, coral reefs are dying and species struggle to adapt, leading to a sixth mass extinction.', 'الناس: البحار قد تشرد مئات الملايين، وللكوارث تكلفة بشرية واقتصادية، والمحاصيل تقل. البيئة: الأنهار الجليدية تتقلص والشعاب تموت والأنواع تكافح، مما يؤدي لانقراض جماعي سادس.'),
            q('Evaluate', 'Do you think the writer provides enough evidence to convince readers that climate change requires urgent action? Why or why not?', 'هل يقدم الكاتب أدلة كافية؟', 'Yes. The writer uses scientific consensus, specific numbers (one metre by 2100, 1.5°C) and real examples (2023 wildfires in Canada, Greece and Australia, the Great Barrier Reef). However, adding sources for each statistic would make it even stronger.', 'نعم؛ يستخدم الإجماع العلمي وأرقامًا محددة (متر بحلول 2100، 1.5 درجة) وأمثلة حقيقية (حرائق 2023، الحاجز المرجاني)، لكن ذكر مصدر كل إحصائية كان سيقويه أكثر.'),
          ],
        },
        {
          type: 'vocab', key: '1-i  2-h  3-f  4-e  5-b  6-g  7-c  8-a  9-d', items: [
            v('alarming rate', 'معدل مقلق', 'a speed or level that causes worry because it is increasing quickly'),
            v('hurricanes', 'أعاصير', 'very strong storms with powerful winds'),
            v('intensity', 'شدة', 'the strength or degree of something'),
            v('biodiversity', 'التنوع البيولوجي', 'the variety of plant and animal life'),
            v('acidification', 'التحمّض', 'the process of becoming more acidic'),
            v('bleaching', 'الابيضاض', 'the process of losing color'),
            v('fertile', 'خصب', 'able to produce many plants or crops'),
            v('consensus', 'إجماع', 'general agreement among a group of people'),
            v('fraction', 'جزء صغير', 'a small part or amount of something'),
            v('fossil fuels', 'الوقود الأحفوري', 'coal, oil and natural gas'),
            v('emissions', 'انبعاثات', 'gases released into the atmosphere'),
            v('irreversible', 'لا رجعة فيه', 'impossible to change back'),
          ],
        },
        {
          type: 'table', title: 'Climate Change Around the World', head: ['Country', 'Climate Change Impact', 'What Egypt Can Learn'],
          rows: [
            ['Maldives', 'Rising sea levels threaten the country’s existence.', 'International advocacy'],
            ['Australia', 'Extreme heat, wildfires, coral bleaching.', 'Disaster preparedness'],
            ['Netherlands', 'Sea level rise; innovative flood defenses.', 'Engineering solutions'],
          ],
        },
        {
          type: 'qa', title: 'Compare and Contrast', items: [
            q('Analyze', 'How does climate change affect Egypt differently from other countries?', 'كيف يؤثر تغير المناخ على مصر بشكل مختلف؟', 'Egypt depends almost completely on the Nile, so water shortage and heat are major threats, and the low-lying Nile Delta and Alexandria are at risk from rising sea levels, which could damage farmland.', 'مصر تعتمد تقريبًا كليًا على النيل فنقص المياه والحرارة تهديدان كبيران، والدلتا المنخفضة والإسكندرية مهددتان بارتفاع البحر مما قد يدمر الأراضي الزراعية.'),
            q('Analyze', 'What can Egypt learn from countries facing similar challenges?', 'ماذا تتعلم مصر؟', 'From the Netherlands, engineering solutions such as flood defenses for the Delta coast; from Australia, disaster preparedness for heatwaves; and from the Maldives, international advocacy.', 'من هولندا حلول هندسية كحواجز الفيضانات لساحل الدلتا، ومن أستراليا الاستعداد للكوارث وموجات الحر، ومن المالديف الدعوة الدولية.'),
            q('Evaluate', 'In your opinion, what unique strengths does Egypt have in addressing climate change?', 'ما نقاط قوة مصر؟', 'Egypt has strong sunshine and wind for renewable energy (e.g. Benban Solar Park), a young population and experience in hosting international climate events such as COP27 in Sharm El-Sheikh.', 'شمس ورياح قوية للطاقة المتجددة (مثل بنبان)، وشعب شاب، وخبرة في استضافة مؤتمرات المناخ الدولية مثل COP27 بشرم الشيخ.'),
          ],
        },
        { type: 'grammar', ref: 'causeeffect' },
        {
          type: 'qa', title: 'Writing in Context – Fill in the blanks: Because of – Owing to – Consequently – Since – leads to', items: [
            q('Complete', '1. …… the planet is warming, glaciers are melting faster than ever.', '', 'Since', 'بعدها جملة كاملة.'),
            q('Complete', '2. Extreme heat …… reducing crop yields in many parts of the world.', '', 'leads to', 'leads to + اسم/v-ing.'),
            q('Complete', '3. …… changing rainfall patterns, many fertile regions are becoming increasingly arid.', '', 'Owing to', 'بعدها اسم (ويصح Because of).'),
            q('Complete', '4. Habitats are shifting and temperatures are changing. ……, many species struggle to adapt.', '', 'Consequently', 'في أول جملة جديدة بعدها فاصلة.'),
            q('Complete', '5. …… human activity, we are entering the sixth mass extinction event in Earth’s history.', '', 'Because of', 'بعدها اسم.'),
            q('Write', 'Write three sentences about climate change using cause-and-effect structures.', 'اكتب 3 جمل.', '1) Because of rising temperatures, ice sheets are melting at an alarming rate.\n2) Burning fossil fuels leads to higher CO₂ emissions.\n3) Sea levels are rising; as a result, coastal cities are in danger.', '1) بسبب ارتفاع الحرارة يذوب الجليد بمعدل مقلق. 2) حرق الوقود يؤدي لزيادة الانبعاثات. 3) البحار ترتفع، ونتيجة لذلك المدن الساحلية في خطر.'),
          ],
        },
        {
          type: 'table', title: 'Argumentative Paragraph – Structure', head: ['Part', 'What to write', 'Useful language'],
          rows: [
            ['1. Topic Sentence', 'State your opinion clearly (the MAIN IDEA).', 'It is clear that… / I strongly believe… / There is no doubt that…'],
            ['2. Supporting Sentences', 'Give 2–3 reasons with evidence.', 'First,… / Furthermore,… / In addition,… / As a result,… / Because of this,…'],
            ['3. Concession', 'Mention the opposite view, then refute it.', 'Although some people believe… / While it is true that… / However,…'],
            ['4. Concluding Sentence', 'Restate your opinion in different words. No new idea.', 'In conclusion,… / To sum up,… / Therefore, it is evident that…'],
          ],
        },
        {
          type: 'writing', title: 'Writing Task – Argumentative Paragraph (150–180 words)', task: 'Write a structured argumentative paragraph about an environmental issue of your choice. Include a clear topic sentence, a cause-and-effect relationship, at least TWO cause-and-effect structures and a concluding sentence.', taskAr: 'اكتب فقرة جدلية عن قضية بيئية تختارها.', words: true,
          model: 'There is no doubt that plastic pollution is one of the most serious environmental problems facing Egypt today. First, millions of plastic bags and bottles are used once and then thrown away every day. Because of poor waste collection in some areas, much of this plastic ends up in the Nile and the Mediterranean Sea. As a result, fish, turtles and seabirds swallow plastic or become trapped in it, which leads to the death of many animals. Furthermore, plastic breaks down into tiny pieces that enter the food we eat and the water we drink. Although some people believe that plastic is necessary because it is cheap and practical, there are now many affordable alternatives, such as cloth bags and reusable bottles. However, these alternatives will only work if people change their daily habits and the government supports recycling programs. In conclusion, it is evident that reducing plastic use is essential, because protecting our river and seas means protecting our own health and future.',
          modelAr: 'لا شك أن التلوث البلاستيكي من أخطر مشكلات مصر البيئية اليوم. أولًا، تُستخدم ملايين الأكياس والزجاجات مرة واحدة ثم تُرمى يوميًا، وبسبب ضعف جمع القمامة في بعض المناطق ينتهي كثير منها في النيل والبحر المتوسط، ونتيجة لذلك تبتلع الأسماك والسلاحف والطيور البلاستيك أو تعلق فيه مما يؤدي لموتها. علاوة على ذلك، يتفتت البلاستيك لقطع صغيرة تدخل طعامنا وماءنا. ورغم أن البعض يرى أن البلاستيك ضروري لرخصه وعمليته، توجد الآن بدائل بأسعار مناسبة كأكياس القماش والزجاجات القابلة لإعادة الاستخدام، لكنها لن تنجح إلا إذا غيّر الناس عاداتهم ودعمت الحكومة برامج التدوير. في الختام، تقليل البلاستيك ضروري لأن حماية نهرنا وبحارنا حماية لصحتنا ومستقبلنا.',
        },
        {
          type: 'tip', items: [
            'Because of / Due to / Owing to + اسم أو v-ing. Because / Since / As + جملة كاملة (فاعل + فعل).',
            'As a result, / Consequently, / Therefore, في أول جملة جديدة وبعدها فاصلة.',
            'lead to / result in / cause + اسم: Burning fossil fuels leads to global warming. (عكسها: result from = ينتج عن).',
          ],
        },
      ],
    },

    /* ======================= 5.2 ======================= */
    {
      id: '5.2', section: 'Section A: Climate Change', title: 'Renewable Energy — Powering a Sustainable Future', titleAr: 'الطاقة المتجددة – طاقة لمستقبل مستدام',
      blocks: [
        {
          type: 'text', title: 'Can Nature Power the World?', titleAr: 'هل تستطيع الطبيعة تزويد العالم بالطاقة؟', numbered: false, paras: [
            p('From solar farms in the Egyptian desert to offshore wind turbines in the North Sea, renewable energy is transforming how the world powers itself. In this lesson, you will listen to an expert podcast, evaluate the evidence for the energy transition, and practice producing an informational leaflet.',
              'من مزارع الطاقة الشمسية في الصحراء المصرية إلى توربينات الرياح البحرية في بحر الشمال، تغيّر الطاقة المتجددة طريقة حصول العالم على الطاقة. في هذا الدرس ستستمع لبودكاست مع خبيرة، وتقيّم أدلة التحول في الطاقة، وتتدرب على كتابة نشرة معلوماتية.'),
          ],
        },
        {
          type: 'table', title: 'Renewable Energy Sources', head: ['Source', 'How it works', 'Advantage', 'Example'],
          rows: [
            ['Solar', 'Photovoltaic panels convert sunlight into electricity', 'Cost drop', 'Benban Solar Park — Egypt’s flagship clean energy project'],
            ['Wind', 'Turbines harness the kinetic energy of wind', 'Growing', 'Offshore wind farms provide consistent clean power'],
            ['Hydro', 'Moving water drives turbines', 'Reliable', 'Provides stable power regardless of weather'],
            ['Geothermal', 'Earth’s heat powers turbines', 'Non-stop', 'Consistent energy with very low carbon footprint'],
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion in pairs', items: [
            q('Explain', 'What other renewable energy solutions exist today?', 'ما حلول الطاقة المتجددة الأخرى؟', 'Besides solar, wind, hydro and geothermal, there is biomass (energy from plant and food waste), tidal and wave energy, and green hydrogen.', 'إلى جانب الشمس والرياح والمياه والحرارة الجوفية: الكتلة الحيوية، وطاقة المد والأمواج، والهيدروجين الأخضر.'),
            q('Analyze', 'What are the advantages of renewable energy over fossil fuels?', 'ما مزايا الطاقة المتجددة على الوقود الأحفوري؟', 'It does not run out, produces little or no CO₂, reduces air pollution, is now cheaper in many countries and creates new jobs.', 'لا تنفد، وانبعاثاتها قليلة أو معدومة، وتقلل تلوث الهواء، وأصبحت أرخص في دول كثيرة، وتخلق وظائف جديدة.'),
            q('Analyze', 'Can you think of any disadvantages or challenges in transitioning to renewables?', 'ما عيوب أو تحديات التحول؟', 'Intermittency — the sun does not always shine and the wind does not always blow — the high cost of batteries and new power grids, and the need for large areas of land.', 'التقطع (الشمس لا تشرق دائمًا والرياح لا تهب دائمًا)، وتكلفة البطاريات والشبكات الجديدة، والحاجة لمساحات كبيرة.'),
            q('Evaluate', 'How would you know if renewable energy was working in your community?', 'كيف تعرف أن الطاقة المتجددة تنجح في مجتمعك؟', 'Electricity bills and power cuts would fall, the air would be cleaner, and we would see more solar panels on roofs and fewer generators.', 'ستقل فواتير الكهرباء والانقطاعات، ويصبح الهواء أنظف، ونرى ألواحًا شمسية أكثر ومولدات أقل.'),
          ],
        },
        {
          type: 'listening', title: 'Listening – Expert Podcast on the Energy Transition: Powering a Sustainable Future (Dr. Layla Hussain & Marcus Green)', note: LISTEN_NOTE, groups: [
            {
              title: 'Choose the correct answer from a, b, c, or d', items: [
                { q: '1. According to Dr. Hussain, which renewable energy source is currently the fastest growing worldwide?', qAr: 'أي مصدر هو الأسرع نموًا عالميًا؟', opts: ['Hydroelectric energy', 'Wind energy', 'Solar energy', 'Geothermal energy'], a: 'c. Solar energy', aAr: '(c) الطاقة الشمسية – "Solar, without question."' },
                { q: '2. The cost of solar panels has fallen by approximately how much in the last decade?', qAr: 'بكم انخفضت تكلفة الألواح الشمسية في آخر عقد؟', opts: ['30 %', '50 %', '70 %', '90 %'], a: 'd. 90 %', aAr: '(d) حوالي 90% – "fallen by nearly ninety percent in the last decade".' },
                { q: '3. The podcast focuses mainly on which aspect of the energy transition?', qAr: 'على أي جانب يركز البودكاست أساسًا؟', opts: ['The barriers to adoption', 'The success stories and potential', 'Government policy failures', 'The environmental impact of turbines'], a: 'b. The success stories and potential', aAr: '(b) قصص النجاح والإمكانات – "focusing mainly on the success stories and the potential".' },
                { q: '4. Dr. Hussain stated that battery storage technology has become important because it', qAr: 'لماذا أصبحت البطاريات مهمة؟', opts: ['reduces the cost of wind turbines', 'solves the problem of intermittency', 'creates jobs in manufacturing', 'reduces carbon emissions directly'], a: 'b. solves the problem of intermittency', aAr: '(b) تحل مشكلة التقطع – "Advances in battery storage are rapidly solving the problem of intermittency."' },
              ],
            },
            {
              title: 'Listen again and identify the FOUR true statements.', items: [
                { q: '1. Renewable energy is now cheaper than fossil fuels in many countries. / 2. All governments have committed to 100 % renewable energy by 2050. / 3. Wind and solar power together now provide a significant share of global electricity. / 4. The transition to renewables will create no new employment opportunities. / 5. Developing nations are increasingly leapfrogging fossil fuels for renewables. / 6. Battery technology remains a major obstacle to the energy transition. / 7. Green hydrogen is mentioned as a promising solution for heavy industry. / 8. Public investment alone is sufficient to drive the energy transition.', qAr: 'حدد العبارات الأربع الصحيحة.', a: 'The FOUR true statements: 1, 3, 5 and 7.', aAr: 'الصحيحة: 1 و3 و5 و7. الخاطئة: (2) "not all governments have committed" – (4) التحول خلق آلاف الوظائف – (6) "Battery technology was a major obstacle, but not anymore" – (8) "Public investment alone is simply not enough".' },
              ],
            },
            {
              title: 'Listen again and answer the following questions.', items: [
                { q: '1. Why is Dr. Hussain optimistic about the energy transition despite current challenges?', qAr: 'لماذا هي متفائلة رغم التحديات؟', a: 'Because the move away from fossil fuels “is no longer just an environmental choice; it is an economic one”. Renewables are now cheaper than fossil fuels in many countries, and with the right investment from governments and businesses, a fully renewable grid is achievable within our lifetime.', aAr: 'لأن الابتعاد عن الوقود الأحفوري "لم يعد مجرد اختيار بيئي بل اقتصادي"؛ فالمتجددة أصبحت أرخص في دول كثيرة، ومع الاستثمار المناسب من الحكومات والشركات يمكن تحقيق شبكة متجددة بالكامل خلال حياتنا.' },
                { q: '2. What specific example does she give of a country that has successfully transitioned to high levels of renewable energy?', qAr: 'ما الدولة التي ضربتها مثالًا؟', a: 'Denmark, which now generates over sixty percent of its electricity from wind, and the transition has created thousands of new jobs.', aAr: 'الدنمارك، التي تولد أكثر من 60% من كهربائها من الرياح، وخلق التحول آلاف الوظائف الجديدة.' },
                { q: '3. What will the next part of the podcast discuss?', qAr: 'ماذا سيناقش الجزء التالي؟', a: 'The policy framework for making a fully renewable energy grid possible.', aAr: 'الإطار السياسي (السياسات) اللازم لجعل شبكة الطاقة المتجددة بالكامل ممكنة.' },
              ],
            },
          ],
        },
        {
          type: 'qa', title: 'Read and complete the Green Energy podcast summary: investment – economic – renewable – battery – fossil – intermittency – achievable', items: [
            q('Complete', 'In this podcast, the host spoke to Dr. Layla Hussain about the global (1)…… energy transition. Dr. Hussain argued that the move away from (2)…… fuels is no longer just an environmental choice but an (3)…… one. She confirmed that the biggest challenge remains the (4)…… of renewable energy, but argued that advances in (5)…… storage are rapidly solving this problem. She concluded by saying that with the right (6)…… from governments and businesses, a fully renewable energy grid is (7)…… within our lifetime.', 'أكمل ملخص البودكاست.',
              '(1) renewable (2) fossil (3) economic (4) intermittency (5) battery (6) investment (7) achievable',
              '(1) المتجددة (2) الأحفوري (3) اقتصادي (4) التقطع (5) البطاريات (6) الاستثمار (7) قابلة للتحقيق.'),
          ],
        },
        {
          type: 'qa', title: 'JRE & Speaking rounds', items: [
            q('JRE', 'To what extent do you agree that solar energy is currently the most promising source of renewable energy? Give evidence for your claim.', 'إلى أي مدى الطاقة الشمسية هي الأكثر وعدًا؟', 'I agree, especially for Egypt. Solar panels convert sunlight into electricity, their cost has dropped sharply, and Egypt has strong sunshine all year. Benban Solar Park shows that large-scale solar power already works in our desert.', 'أوافق خاصة لمصر؛ الألواح تحول الشمس لكهرباء، وتكلفتها انخفضت بشدة، ومصر مشمسة طوال العام، ومحطة بنبان تثبت نجاح الطاقة الشمسية الضخمة في صحرائنا.'),
            q('JRE', 'To what extent can students play specific roles — as researchers, auditors, or advocates — to help transition schools toward a zero-carbon energy model?', 'إلى أي مدى يستطيع الطلاب المساعدة في تحويل المدارس لنموذج صفري الكربون؟', 'To a large extent. As researchers they can compare solar options and costs; as auditors they can measure how much electricity the school wastes; and as advocates they can present a plan to the head teacher and parents. However, the final decision and money depend on the school and the government.', 'إلى حد كبير: كباحثين يقارنون الخيارات والتكلفة، وكمراجعين يقيسون الكهرباء المهدرة، وكمدافعين يقدمون خطة للإدارة وأولياء الأمور، لكن القرار والتمويل بيد المدرسة والحكومة.'),
            q('JRE', 'To what extent does the transition to green energy systems effectively mitigate global environmental pollution?', 'إلى أي مدى يقلل التحول للطاقة الخضراء التلوث العالمي؟', 'To a great extent, because renewables produce little or no CO₂ and reduce air pollution from burning coal and oil. However, they cannot solve all pollution, such as plastic waste, so other actions are still needed.', 'إلى حد كبير لأن المتجددة تنتج قليلًا من CO₂ وتقلل تلوث الهواء، لكنها لا تحل كل التلوث مثل البلاستيك فنحتاج إجراءات أخرى.'),
            q('Discuss', 'Round 3: Who should lead the energy revolution — governments or citizens?', 'من يقود ثورة الطاقة: الحكومات أم المواطنون؟', 'Governments should lead, because they have the money and power to build solar parks and new grids and to make laws. However, citizens must support them by saving energy and choosing solar where possible.', 'الحكومات يجب أن تقود لامتلاكها المال والسلطة لبناء المحطات والشبكات وسن القوانين، لكن يجب أن يدعمها المواطنون بترشيد الطاقة واختيار الطاقة الشمسية.'),
          ],
        },
        { type: 'grammar', ref: 'modals' },
        {
          type: 'qa', title: 'Grammar in Context – Complete with the correct modal verb', items: [
            q('Complete', '1. Wind farms …… (ability/capacity) generate enough electricity to power entire regions when supported by proper infrastructure.', '', 'can', 'قدرة.'),
            q('Complete', '2. Governments …… (advice/recommendation) invest more in renewable energy to reduce long-term environmental damage and protect future generations.', '', 'should', 'نصيحة/توصية (ought to أيضًا صحيحة).'),
            q('Complete', '3. Experts believe that electric vehicles …… (possibility) become the global standard within a decade, although this is not certain.', '', 'may / might / could', 'احتمال غير مؤكد.'),
            q('Complete', '4. In the future, battery storage technology …… (possibility) solve the problem of intermittency, but more research is still needed.', '', 'may / might / could', 'احتمال.'),
            q('Complete', '5. Schools …… (advice/recommendation) consider installing solar panels to reduce energy costs and promote sustainability.', '', 'should', 'توصية.'),
          ],
        },
        {
          type: 'table', title: 'Writing – Informational Leaflet: Key Features', head: ['Feature', 'Description / Example'],
          rows: [
            ['Eye-catching headline', 'Grabs attention — a question or bold statement.'],
            ['Subheadings', 'Organize content into clear, easy-to-navigate sections.'],
            ['Bullet points', 'Present key information concisely and accessibly.'],
            ['Call to action', 'Encourages the reader to do something specific: “Switch to solar today!”'],
            ['Tone and register', 'Friendly yet informative for young people.'],
            ['Visuals', 'Images or diagrams support the written text.'],
          ],
        },
        {
          type: 'writing', title: 'Writing Task – Informational Leaflet', task: 'Produce an informational leaflet about a renewable energy source for young people. Use modal verbs to make recommendations and evaluate solutions with appropriate caution.', taskAr: 'اكتب نشرة معلوماتية للشباب عن مصدر طاقة متجددة باستخدام الأفعال الناقصة.',
          model: 'WIND POWER: Could the Breeze Light Up Your Home?\n\nWhat is wind energy?\n• Wind turbines harness the kinetic energy of the wind and turn it into electricity.\n• Egypt’s Gulf of Suez has some of the strongest, steadiest winds in the world.\n\nWhy should young people care?\n• Wind power produces almost no carbon emissions, so it can help slow climate change.\n• New wind farms may create thousands of green jobs for the next generation.\n• It might reduce Egypt’s need to import expensive fossil fuels.\n\nWhat can you do?\n• You should learn more and share facts, not myths, about clean energy.\n• Your school could organize a trip or a workshop about renewable energy.\n• Small wind or solar chargers can be a great first step at home.\n\nThe future is blowing in our direction.\nJOIN THE CLEAN ENERGY GENERATION — START TODAY!',
          modelAr: 'طاقة الرياح: هل يمكن للنسيم أن يضيء بيتك؟ – ما هي؟ توربينات الرياح تسخّر الطاقة الحركية للرياح وتحولها لكهرباء، وخليج السويس به من أقوى الرياح وأكثرها ثباتًا في العالم. – لماذا تهم الشباب؟ لا تنتج انبعاثات تقريبًا فتبطئ تغير المناخ، وقد تخلق آلاف الوظائف الخضراء، وربما تقلل حاجة مصر لاستيراد الوقود الغالي. – ماذا تفعل؟ تعلّم وشارك الحقائق لا الخرافات، ومدرستك يمكنها تنظيم رحلة أو ورشة، والشواحن الصغيرة بداية رائعة. المستقبل يهب في اتجاهنا – انضم لجيل الطاقة النظيفة!',
        },
        {
          type: 'tip', items: [
            'can/could = قدرة أو احتمال | should/ought to = نصيحة | may/might = احتمال غير مؤكد (hedging) | must = ضرورة قوية.',
            'الفعل الناقص لا يأخذ s/ed/ing، وبعده مصدر بدون to: Solar energy could power… ✘ could powers.',
          ],
        },
      ],
    },

    /* ======================= 5.3 ======================= */
    {
      id: '5.3', section: 'Section B: Egypt’s Green Change Makers', title: 'Greening Projects in Egypt', titleAr: 'المشروعات الخضراء في مصر',
      blocks: [
        {
          type: 'text', title: 'What is Egypt’s plan to turn green?', titleAr: 'ما خطة مصر للتحول للأخضر؟', numbered: false, paras: [
            p('Egypt is taking significant steps toward a greener future. In this lesson, you will read about real environmental initiatives across the country, evaluate their effectiveness, and consider what more can be done — by governments and by individuals.',
              'تتخذ مصر خطوات مهمة نحو مستقبل أكثر اخضرارًا. في هذا الدرس ستتعرف على مبادرات بيئية حقيقية في أنحاء البلاد، وتقيّم فعاليتها، وتفكر فيما يمكن فعله أكثر – من الحكومات والأفراد.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion', items: [
            q('Explain', 'How are green projects helping Egypt respond to environmental challenges?', 'كيف تساعد المشروعات الخضراء مصر؟', 'Projects such as Benban Solar Park produce clean electricity and reduce pollution, while initiatives like “Go Green” and the Green Cities Program reduce plastic, increase recycling and make cities healthier.', 'مشروعات مثل بنبان تنتج كهرباء نظيفة وتقلل التلوث، ومبادرات مثل "اتحضر للأخضر" وبرنامج المدن الخضراء تقلل البلاستيك وتزيد التدوير وتجعل المدن أصح.'),
            q('Explain', 'What green projects is Egypt currently working on to protect the environment?', 'ما المشروعات الخضراء الحالية؟', 'Benban Solar Park in Aswan, wind farms in the Gulf of Suez, the Go Green Initiative, the Green Cities Program, e-waste recycling programs and green hotels in Sharm El-Sheikh.', 'محطة بنبان بأسوان، ومزارع رياح خليج السويس، ومبادرة اتحضر للأخضر، والمدن الخضراء، وبرامج تدوير المخلفات الإلكترونية، والفنادق الخضراء بشرم الشيخ.'),
            q('Analyze', 'How are government projects and individual actions connected in protecting Egypt’s environment?', 'كيف ترتبط المشروعات الحكومية بأفعال الأفراد؟', 'Government projects create the system — clean power, recycling centres and laws — but they only succeed if individuals use them, for example by sorting their waste and reducing plastic.', 'المشروعات الحكومية تصنع النظام (طاقة نظيفة، مراكز تدوير، قوانين) لكنها لا تنجح إلا إذا استخدمها الأفراد، مثل فرز القمامة وتقليل البلاستيك.'),
            q('Evaluate', 'Which is more important for Egypt’s green future, government projects or individual actions?', 'أيهما أهم؟', 'Both are needed, but government projects have the bigger impact because they work on a large scale; individual actions then make them effective.', 'كلاهما مطلوب، لكن المشروعات الحكومية تأثيرها أكبر لأنها على نطاق واسع، وأفعال الأفراد تجعلها فعالة.'),
          ],
        },
        {
          type: 'listening', title: 'Listening – Greening Projects in Egypt (podcast)', note: LISTEN_NOTE, groups: [
            {
              title: 'A. Choose the correct answer from a, b, c or d', items: [
                { q: '1. What is the purpose of the Benban Solar Park?', qAr: 'ما هدف محطة بنبان؟', opts: ['To create jobs for local people', 'To produce clean electricity and reduce pollution', 'To attract tourists to the area', 'To replace all fossil fuel plants in Egypt'], a: 'b. To produce clean electricity and reduce pollution', aAr: '(b) إنتاج كهرباء نظيفة وتقليل التلوث.' },
                { q: '2. What does the “Go Green Initiative” encourage people to do?', qAr: 'إلامَ تشجع مبادرة Go Green؟', opts: ['Travel less', 'Buy more products', 'Reduce plastic use and recycle waste', 'Build more factories'], a: 'c. Reduce plastic use and recycle waste', aAr: '(c) تقليل البلاستيك وإعادة تدوير المخلفات.' },
                { q: '3. What does the Green Cities Program aim to do?', qAr: 'ما هدف برنامج المدن الخضراء؟', opts: ['Build more buildings in Cairo', 'Make cities healthier and more sustainable', 'Increase traffic in cities', 'Reduce the number of schools'], a: 'b. Make cities healthier and more sustainable', aAr: '(b) جعل المدن أصح وأكثر استدامة.' },
                { q: '4. What is done about electronic waste in Egypt?', qAr: 'ماذا يُفعل بالمخلفات الإلكترونية؟', opts: ['It is being sent to other countries.', 'New laws and programs help manage it safely.', 'It is being burned to produce energy.', 'Nothing is being done about it.'], a: 'b. New laws and programs help manage it safely.', aAr: '(b) قوانين وبرامج جديدة تديرها بأمان.' },
                { q: '5. What does the speaker say is needed for Egypt’s sustainability efforts to succeed?', qAr: 'ماذا تحتاج جهود الاستدامة لتنجح؟', opts: ['Only government action', 'Only individual action', 'Both government action and individual behavior change.', 'International help only'], a: 'c. Both government action and individual behavior change.', aAr: '(c) العمل الحكومي وتغيير سلوك الأفراد معًا.' },
              ],
            },
            {
              title: 'Listen again and complete each sentence with the missing information.', items: [
                { q: '1. The Benban Solar Park produces clean electricity using ……', qAr: 'تنتج بنبان الكهرباء باستخدام ……', a: 'sunlight', aAr: 'ضوء الشمس.' },
                { q: '2. The “Go Green Initiative” aims to raise …… among citizens about protecting natural resources.', qAr: 'تهدف المبادرة لرفع …… بين المواطنين.', a: 'awareness', aAr: 'الوعي.' },
                { q: '3. The Green Cities Program includes projects in Cairo such as waste recycling, clean ……, and energy efficiency in buildings.', qAr: 'يشمل البرنامج التدوير و…… النظيف وكفاءة الطاقة.', a: 'transportation', aAr: 'المواصلات (النقل).' },
                { q: '4. New laws and programs help manage …… waste safely.', qAr: 'تساعد القوانين على إدارة المخلفات …… بأمان.', a: 'electronic', aAr: 'الإلكترونية.' },
                { q: '5. In Sharm El-Sheikh, hotels use …… energy.', qAr: 'في شرم الشيخ تستخدم الفنادق طاقة ……', a: 'solar', aAr: 'شمسية.' },
                { q: '6. Success depends not only on governments but also on …… who must change their daily habits.', qAr: 'النجاح يعتمد أيضًا على …… الذين يجب أن يغيروا عاداتهم.', a: 'individuals', aAr: 'الأفراد.' },
              ],
            },
            {
              title: 'Listen again. Write True (T) or False (F) and correct the false ones.', items: [
                { q: '1. The Benban Solar Park uses fossil fuels.', qAr: 'محطة بنبان تستخدم الوقود الأحفوري.', a: 'F – It uses solar energy (sunlight) to produce clean electricity.', aAr: 'خطأ – تستخدم الطاقة الشمسية.' },
                { q: '2. The “Go Green Initiative” is led by the Ministry of Environment.', qAr: 'المبادرة تقودها وزارة البيئة.', a: 'T – “the Go Green Initiative, launched by the Ministry of Environment”.', aAr: 'صح – أطلقتها وزارة البيئة.' },
                { q: '3. Recycling projects are not supported by the government.', qAr: 'مشروعات التدوير غير مدعومة حكوميًا.', a: 'F – The government and international organizations are supporting recycling projects, especially electronic waste.', aAr: 'خطأ – الحكومة تدعمها بالبرامج والقوانين.' },
                { q: '4. Individuals do not have a role in protecting the environment.', qAr: 'الأفراد ليس لهم دور.', a: 'F – Success depends on individuals changing their daily habits too.', aAr: 'خطأ – النجاح يعتمد على تغيير الأفراد لعاداتهم.' },
              ],
            },
          ],
        },
        {
          type: 'qa', title: 'JRE', items: [
            q('JRE', 'To what extent does the Benban Solar Park help protect the environment?', 'إلى أي مدى تحمي بنبان البيئة؟', 'To a great extent. Benban, one of the largest solar parks in the world, produces clean electricity from sunlight instead of burning fossil fuels, which reduces CO₂ emissions and air pollution. However, it cannot solve every problem alone, so other projects and individual actions are still needed.', 'إلى حد كبير؛ بنبان من أكبر محطات الطاقة الشمسية في العالم وتنتج كهرباء نظيفة بدل حرق الوقود فتقلل الانبعاثات والتلوث، لكنها لا تحل كل شيء وحدها.'),
          ],
        },
        {
          type: 'vocab', key: '1-e  2-f  3-b  4-a  5-c  6-d', items: [
            v('awareness', 'وعي', 'the state of knowing about and understanding a particular issue'),
            v('sustainability', 'الاستدامة', 'the ability to meet present needs without harming future generations'),
            v('initiative', 'مبادرة', 'a plan or program introduced to achieve a specific goal'),
            v('recycling', 'إعادة التدوير', 'the process of converting waste materials into new, reusable products'),
            v('emissions', 'انبعاثات', 'gases released into the atmosphere, especially those causing pollution'),
            v('efficiency', 'كفاءة', 'the ability to perform a task with minimum waste of time and resources'),
            v('e-waste', 'مخلفات إلكترونية', 'old phones, computers and other electronic devices that are thrown away'),
          ],
        },
        {
          type: 'qa', title: 'Debate Task – Motion: Government projects are more effective than individual actions in Egypt.', items: [
            q('Discuss', 'FOR the motion', 'مع', 'The government has more resources, and large-scale projects like Benban make a big impact that no individual could achieve. Moreover, policy can create systematic change across the whole country.', 'الحكومة تملك موارد أكبر، والمشروعات الضخمة مثل بنبان تحقق أثرًا لا يحققه فرد، والسياسات تصنع تغييرًا منظمًا على مستوى الدولة.'),
            q('Discuss', 'AGAINST the motion', 'ضد', 'Individuals create change from the ground up. Every person can make changes, and individual actions add up: if 100 million Egyptians reduce plastic and save electricity, the effect is huge. Government projects fail without people’s cooperation.', 'الأفراد يصنعون التغيير من القاعدة، وكل شخص يستطيع التغيير، والأفعال الفردية تتراكم: لو قلل 100 مليون مصري البلاستيك ووفروا الكهرباء سيكون الأثر ضخمًا، والمشروعات الحكومية تفشل بدون تعاون الناس.'),
          ],
        },
        { type: 'grammar', ref: 'adverbials' },
        {
          type: 'writing', title: 'Writing Task – Argumentative Paragraph about Egypt’s Green Future (150–180 words)', task: 'Use degree adverbials to strengthen your claims and frequency adverbials to describe how environmental efforts are progressing. Include at least 2 real green projects, your own suggestions, a cause-and-effect structure, 2 adverbials of degree and 2 of frequency.', taskAr: 'اكتب فقرة جدلية عن مستقبل مصر الأخضر باستخدام ظروف الدرجة والتكرار.', words: true,
          model: 'Clearly, Egypt is moving towards a greener future, but individual action is still needed to complete the journey. Firstly, the government has significantly increased its investment in clean energy. Benban Solar Park in Aswan, one of the largest solar parks in the world, now regularly supplies clean electricity to hundreds of thousands of homes. As a result, Egypt has slightly reduced its reliance on fossil fuels. Secondly, the Go Green Initiative consistently encourages citizens to reduce plastic use and recycle their waste, while new laws help manage electronic waste safely. However, plastic bags are still frequently used in markets, and waste is rarely sorted at home. Although some people believe that large projects are enough, these efforts will only succeed if citizens change their daily habits. Therefore, I suggest that schools should teach recycling every week and that shops should charge a small fee for plastic bags. In conclusion, Egypt’s green future is undoubtedly promising, but it depends equally on the government and on each of us.',
          modelAr: 'من الواضح أن مصر تتجه نحو مستقبل أكثر اخضرارًا، لكن ما زال العمل الفردي ضروريًا. أولًا، زادت الحكومة استثمارها في الطاقة النظيفة بشكل كبير؛ فمحطة بنبان بأسوان – من أكبر المحطات الشمسية عالميًا – تمد بانتظام مئات الآلاف من البيوت بالكهرباء النظيفة، ونتيجة لذلك قللت مصر اعتمادها على الوقود الأحفوري قليلًا. ثانيًا، تشجع مبادرة "اتحضر للأخضر" باستمرار على تقليل البلاستيك والتدوير، وتساعد قوانين جديدة على إدارة المخلفات الإلكترونية. لكن الأكياس البلاستيكية ما زالت تُستخدم كثيرًا في الأسواق ونادرًا ما تُفرز القمامة في البيوت. ورغم أن البعض يرى المشروعات الكبرى كافية، فلن تنجح إلا إذا غيّر المواطنون عاداتهم. لذلك أقترح أن تعلّم المدارس التدوير أسبوعيًا وأن تفرض المحلات رسمًا صغيرًا على الأكياس. في الختام، مستقبل مصر الأخضر واعد بلا شك، لكنه يعتمد على الحكومة وعلينا بالتساوي.',
        },
        {
          type: 'tip', items: [
            'Degree: significantly, slightly, extremely, to what extent. Frequency: always, regularly, consistently, frequently, rarely, never. Stance: clearly, undoubtedly, arguably, currently, generally.',
            'مكان ظرف التكرار: قبل الفعل الأساسي وبعد verb to be: Benban regularly supplies… / Waste is rarely sorted…',
          ],
        },
      ],
    },

    /* ======================= 5.4 ======================= */
    {
      id: '5.4', section: 'Section B: Egypt’s Green Change Makers', title: 'Individual and Collective Actions', titleAr: 'الأفعال الفردية والجماعية',
      blocks: [
        {
          type: 'text', title: 'How can we make change?', titleAr: 'كيف نصنع التغيير؟', numbered: false, paras: [
            p('From viral speeches to ocean cleanup projects, young people around the world are refusing to wait for adults to solve the climate crisis. In this lesson, you will read about youth action, analyze arguments and evidence, and plan your own Eco-Leaders program.',
              'من الخطب المنتشرة إلى مشروعات تنظيف المحيطات، يرفض الشباب حول العالم انتظار الكبار لحل أزمة المناخ. في هذا الدرس ستقرأ عن تحرك الشباب، وتحلل الحجج والأدلة، وتخطط لبرنامج "قادة البيئة" الخاص بك.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question, JRE & Discussion', items: [
            q('Explain', 'How are young people leading the fight to save the planet?', 'كيف يقود الشباب معركة إنقاذ الكوكب؟', 'They organize clean-up campaigns, design low-cost green technologies, speak at conferences and use social media to raise awareness and encourage others to act.', 'ينظمون حملات نظافة، ويصممون تقنيات خضراء رخيصة، ويتحدثون في المؤتمرات، ويستخدمون السوشيال ميديا لرفع الوعي.'),
            q('Analyze', 'Why are young people becoming more active in the fight against climate change?', 'لماذا أصبح الشباب أكثر نشاطًا؟', 'Because they will live with the consequences of today’s decisions for the longest time, they are well informed through the internet, and they are tired of waiting for adults to act.', 'لأنهم سيعيشون نتائج قرارات اليوم أطول، ولديهم معلومات وفيرة عبر الإنترنت، وملّوا انتظار الكبار.'),
            q('Evaluate', 'Do you think young people can make a real difference in solving the climate crisis? Why or why not?', 'هل يستطيع الشباب إحداث فرق حقيقي؟', 'Yes. Farida’s campaign grew from five friends to over two hundred volunteers in a year, and Omar’s solar heater could cut electricity bills by up to 40%. Small actions grow and inspire others.', 'نعم. حملة فريدة كبرت من 5 أصدقاء لأكثر من 200 متطوع في عام، وسخان عمر الشمسي يقلل الفاتورة حتى 40%. الأفعال الصغيرة تكبر وتلهم الآخرين.'),
            q('JRE', 'To what extent should young people lead environmental change in their communities?', 'إلى أي مدى يجب أن يقود الشباب التغيير البيئي؟', 'To a large extent. Ms. Karim told the participants that the decisions their generation made in the coming years would shape the future of the country and the planet. Young people have energy and new ideas, although they still need support from adults and the government.', 'إلى حد كبير؛ قالت السيدة كريم إن قرارات جيلهم ستشكّل مستقبل البلد والكوكب، والشباب لديهم طاقة وأفكار جديدة رغم حاجتهم لدعم الكبار والحكومة.'),
            q('JRE', 'Do you agree that taking small actions is more effective than waiting for large-scale change? Give evidence to support your claim.', 'هل الأفعال الصغيرة أفعل من انتظار التغيير الكبير؟', 'I agree. Waiting changes nothing, while small actions can grow quickly: Farida started a Nile clean-up with just five friends and it grew to over two hundred volunteers within a year. She encouraged everyone to take action, “however small”.', 'أوافق؛ الانتظار لا يغيّر شيئًا، والأفعال الصغيرة تكبر بسرعة: بدأت فريدة بخمسة أصدقاء ووصلت لأكثر من 200 متطوع في عام، وشجعت الجميع على التحرك "مهما كان صغيرًا".'),
          ],
        },
        {
          type: 'table', title: 'Young Eco-Leaders Summit — Saturday 22 April — Earth Day — 9:00am to 5:00pm', head: ['Climate Science', 'Sustainable Cities', 'Eco-Activism', 'Green Technology'],
          rows: [['Debate & Advocacy', 'Community Projects', 'Media & Campaigns', 'Innovation Hub']],
        },
        {
          type: 'text', title: 'Young Egyptians Taking Action for Our Planet', titleAr: 'شباب مصريون يتحركون من أجل كوكبنا – النص كامل بالترجمة', paras: [
            p('Last spring, the Egyptian Youth Environment Network held its annual conference in Cairo. The conference coordinator, Ms. Hana Karim, opened the event by saying that she had never seen so much determination from young Egyptians in all her years of environmental work. She added that the solutions to Egypt’s environmental challenges were already being developed by students and young innovators across the country.',
              'في الربيع الماضي، عقدت شبكة الشباب المصري للبيئة مؤتمرها السنوي في القاهرة. وافتتحت منسقة المؤتمر، السيدة هنا كريم، الفعالية بقولها إنها لم ترَ مثل هذا الإصرار من الشباب المصري طوال سنوات عملها البيئي، وأضافت أن حلول التحديات البيئية في مصر يطورها بالفعل طلاب ومبتكرون شباب في كل أنحاء البلاد.'),
            p('One inspiring story came from Omar Taha, an engineering student from Cairo University. He told the audience that his team had designed a low-cost solar water heater that could be installed on ordinary rooftops. He explained that the device could reduce a family’s electricity bill by up to forty percent. When a journalist asked him whether the technology was affordable for lower-income families, Omar replied that the total cost of materials was less than three thousand Egyptian pounds.',
              'ومن القصص الملهمة قصة عمر طه، طالب الهندسة بجامعة القاهرة، الذي أخبر الحضور أن فريقه صمم سخان مياه شمسيًا منخفض التكلفة يمكن تركيبه على الأسطح العادية، وشرح أن الجهاز يمكنه تقليل فاتورة كهرباء الأسرة حتى 40%. وعندما سأله صحفي هل التقنية في متناول الأسر محدودة الدخل، أجاب عمر بأن التكلفة الإجمالية للمواد أقل من ثلاثة آلاف جنيه.'),
            p('Another memorable moment came from Farida Mustafa, a sixteen-year-old from Luxor. She said that she had started a Nile clean-up campaign with just five friends and that it had grown to over two hundred volunteers within a year. She warned that the river was changing rapidly and that their generation had a responsibility to protect it. She encouraged everyone to take action, however small, in their local community.',
              'ولحظة أخرى لا تُنسى جاءت من فريدة مصطفى، 16 عامًا من الأقصر، التي قالت إنها بدأت حملة لتنظيف النيل مع خمسة أصدقاء فقط، وإن الحملة كبرت لأكثر من 200 متطوع خلال عام. وحذرت من أن النهر يتغير بسرعة وأن على جيلهم مسؤولية حمايته، وشجعت الجميع على التحرك – مهما كان صغيرًا – في مجتمعهم المحلي.'),
            p('As the conference closed, Ms. Karim reminded the delegates that Egypt was specially positioned to lead environmental innovation in Africa. She told the young participants that the decisions their generation made in the coming years would shape the future of the country and the planet.',
              'ومع ختام المؤتمر، ذكّرت السيدة كريم المندوبين بأن مصر في موقع مميز لقيادة الابتكار البيئي في أفريقيا، وأخبرت المشاركين الشباب أن القرارات التي سيتخذها جيلهم في السنوات القادمة ستشكّل مستقبل البلد والكوكب.'),
          ],
        },
        {
          type: 'qa', title: 'Comprehension Check – Choose the correct answer', items: [
            mcq('1. Find a word in paragraph 1 which is similar in meaning to “a strong will to finish a task”.', 'كلمة بمعنى "إرادة قوية لإنهاء مهمة".', ['communication', 'innovation', 'determination', 'participation'], 2, 'determination', 'الإصرار / العزيمة.'),
            mcq('2. Which detail shows that Omar’s idea is affordable for many families?', 'ما التفصيلة التي توضح أن فكرة عمر في المتناول؟', ['It was presented at a conference.', 'It uses solar energy.', 'It can reduce electricity bills.', 'The materials cost less than 3000 Egyptian pounds.'], 3, 'The total cost of materials was less than three thousand Egyptian pounds.', 'تكلفة المواد أقل من 3000 جنيه.'),
            mcq('3. Which of the following does the article suggest young Egyptian activists are NOT doing?', 'ما الذي لا يفعله الناشطون الشباب؟', ['Using innovation and technology', 'Organizing community campaigns', 'Ignoring environmental problems', 'Working with community volunteers'], 2, 'They are not ignoring environmental problems — they are solving them.', 'لا يتجاهلون المشكلات بل يحلونها.'),
          ],
        },
        {
          type: 'qa', title: 'Find the word(s) in the text that could meaningfully replace the words below', items: [
            q('Find', '1. persistence (paragraph 1)', '', 'determination', 'إصرار.'),
            q('Find', '2. inexpensive (paragraph 2)', '', 'low-cost (also: affordable)', 'منخفض التكلفة.'),
            q('Find', '3. unforgettable (paragraph 3)', '', 'memorable', 'لا يُنسى.'),
            q('Find', '4. very well-placed (paragraph 4)', '', 'specially positioned', 'في موقع مميز.'),
            q('Find', '5. representative (paragraph 4)', '', 'delegates', 'مندوبون.'),
          ],
        },
        {
          type: 'qa', title: 'Answer the following questions', items: [
            q('Explain', 'What specific example of youth innovation does the text provide involving clean energy for Egyptian homes?', 'ما مثال الابتكار الشبابي في الطاقة النظيفة؟', 'Omar Taha’s team designed a low-cost solar water heater that can be installed on ordinary rooftops and can reduce a family’s electricity bill by up to forty percent.', 'فريق عمر طه صمم سخانًا شمسيًا رخيصًا يُركب على الأسطح العادية ويقلل الفاتورة حتى 40%.'),
            q('Explain', 'What message did Farida give to other young people?', 'ما رسالة فريدة؟', 'She encouraged everyone to take action, however small, in their local community.', 'شجعت الجميع على التحرك مهما كان صغيرًا في مجتمعهم.'),
            q('Analyze', 'What challenge does Farida Mustafa warn about, and what evidence does she give that young people can make a difference?', 'ما التحدي الذي حذرت منه؟ وما دليلها؟', 'She warns that the Nile is changing rapidly and that their generation has a responsibility to protect it. Her evidence is her own campaign, which started with five friends and grew to over two hundred volunteers within a year.', 'حذرت من أن النيل يتغير بسرعة وأن جيلهم مسؤول عن حمايته، ودليلها حملتها التي بدأت بخمسة أصدقاء وكبرت لأكثر من 200 متطوع في عام.'),
            q('Evaluate', 'Do you think Omar’s project can make a real difference in Egypt? Justify your answer.', 'هل يمكن لمشروع عمر إحداث فرق حقيقي؟', 'Yes. Egypt has strong sunshine all year, the heater can cut bills by up to 40%, and its materials cost less than 3,000 pounds, so many families could use it. If it is produced on a large scale, it could save a lot of energy.', 'نعم؛ مصر مشمسة طوال العام، والسخان يقلل الفاتورة حتى 40%، وتكلفته أقل من 3000 جنيه فتستطيع أسر كثيرة استخدامه، ولو أُنتج على نطاق واسع سيوفر طاقة كبيرة.'),
            q('Evaluate', 'To what extent are young people responsible for environmental protection?', 'إلى أي مدى الشباب مسؤولون عن حماية البيئة؟', 'They are responsible to a large extent because they will inherit the planet, but they share this responsibility with governments, companies and adults, who have more power and resources.', 'مسؤولون إلى حد كبير لأنهم سيرثون الكوكب، لكنهم يتشاركون المسؤولية مع الحكومات والشركات والكبار الذين يملكون سلطة وموارد أكبر.'),
          ],
        },
        { type: 'grammar', ref: 'reported' },
        {
          type: 'qa', title: 'Speaking – Journalist & reporter (reported speech)', example: 'Example: What did Omar say about his project? → “Omar explained that his team had designed a low-cost solar water heater and that it could reduce electricity bills.”', items: [
            q('Practice', '1. What did Farida warn about?', 'بماذا حذرت فريدة؟', 'Farida warned that the river was changing rapidly and that their generation had a responsibility to protect it.', 'حذرت فريدة من أن النهر يتغير بسرعة وأن جيلهم عليه مسؤولية حمايته.'),
            q('Practice', '2. What did Ms. Karim believe?', 'بماذا آمنت السيدة كريم؟', 'Ms. Karim believed that Egypt was specially positioned to lead environmental innovation in Africa, and she said that the decisions their generation made would shape the future of the country and the planet.', 'آمنت أن مصر في موقع مميز لقيادة الابتكار البيئي في أفريقيا، وقالت إن قرارات جيلهم ستشكل مستقبل البلد والكوكب.'),
          ],
        },
        {
          type: 'writing', title: 'Presentation Task – Plan your own Eco-Leaders Program (two-day residential workshop)', task: 'Present your group’s two-day program to the class using claim + reason + evidence.', taskAr: 'قدّم خطة برنامج قادة البيئة ليومين باستخدام: رأي + سبب + دليل.',
          model: 'Our group thinks the Eco-Leaders Program should turn ideas into real action.\nDay 1 – Learn: In the morning, a Climate Science workshop will explain the greenhouse effect and its effects on Egypt. In the afternoon, students will visit a recycling centre to see how waste becomes new products.\nDay 2 – Act: In the morning, an Innovation Hub will let teams design a low-cost green idea for our school, like Omar’s solar water heater. In the afternoon, a Media & Campaigns session will teach students to plan a clean-up campaign and share it online.\nWe think the most important skill is turning knowledge into action, because Farida’s campaign shows that five friends can become two hundred volunteers in one year. What if we started our own campaign the week after the workshop?',
          modelAr: 'يرى فريقنا أن البرنامج يجب أن يحوّل الأفكار لأفعال. اليوم الأول – نتعلم: صباحًا ورشة علوم المناخ عن الاحتباس الحراري وآثاره على مصر، وعصرًا زيارة مركز تدوير. اليوم الثاني – نتحرك: صباحًا "مركز الابتكار" لتصميم فكرة خضراء رخيصة لمدرستنا مثل سخان عمر، وعصرًا جلسة إعلام وحملات لتخطيط حملة نظافة ونشرها. نرى أن أهم مهارة هي تحويل المعرفة لفعل، لأن حملة فريدة أثبتت أن 5 أصدقاء يصبحون 200 متطوع في عام. ماذا لو بدأنا حملتنا بعد الورشة بأسبوع؟',
        },
        {
          type: 'tip', items: [
            'Reported speech: الزمن يرجع خطوة للخلف: is → was / has designed → had designed / can → could / will → would.',
            'reporting verbs: said – told (someone) – explained – added – warned – replied – reminded – encouraged (someone to…).',
            'السؤال المنقول: asked whether/if + ترتيب جملة عادي: asked him whether the technology was affordable.',
          ],
        },
      ],
    },

    /* ======================= 5.5 ======================= */
    {
      id: '5.5', section: 'Summative Assessment', title: 'Summative Assessment', titleAr: 'التقييم الختامي للوحدة الخامسة',
      blocks: [
        {
          type: 'list', title: 'Writing Frame', items: [
            p('The issue of …… is highly debated today.', 'قضية …… محل جدل كبير اليوم.'),
            p('Firstly, I believe that …… This is because …… For example, ……', 'أولًا أعتقد أن …… لأن …… مثلًا ……'),
            p('However, some people claim that …… They argue that ……', 'لكن البعض يدّعي أن …… ويرون أن ……'),
            p('Although this may be true, I believe that ……, because …… For instance, …… This shows that ……', 'رغم أن هذا قد يكون صحيحًا، أعتقد أن …… لأن …… مثلًا …… وهذا يوضح ……'),
            p('In conclusion, I strongly believe that …… because …… While other views exist, …… remains more convincing. If ……, then ……', 'في الختام أعتقد بشدة أن …… ورغم وجود آراء أخرى يظل …… أكثر إقناعًا. إذا …… فإن ……'),
          ],
        },
        {
          type: 'writing', title: 'A. What does it mean to take responsibility for the environment in today’s world?', task: 'Write an argumentative paragraph of (150-180) words.', taskAr: 'ماذا يعني تحمل المسؤولية تجاه البيئة في عالم اليوم؟', words: true,
          model: 'The issue of environmental responsibility is highly debated today. Firstly, I believe that taking responsibility means changing our own daily habits instead of waiting for others to act. This is because the climate crisis is caused mainly by human activity, especially the burning of fossil fuels. For example, saving electricity, reducing plastic and recycling all lead to lower emissions. However, some people claim that individuals cannot make a real difference. They argue that only governments and large companies have enough power to stop climate change. Although this may be true for big projects such as Benban Solar Park, I believe that individual actions matter, because they add up and inspire others. For instance, Farida Mustafa started a Nile clean-up with five friends, and it grew to over two hundred volunteers in one year. This shows that responsibility begins with one person and spreads to a whole community. In conclusion, I strongly believe that taking responsibility means acting now, at home and in our community. While other views exist, this remains more convincing. If every Egyptian made one small change, then the impact would be enormous.',
          modelAr: 'أعتقد أن تحمل المسؤولية يعني تغيير عاداتنا اليومية بدل انتظار الآخرين، لأن أزمة المناخ سببها أساسًا النشاط البشري وحرق الوقود الأحفوري؛ فتوفير الكهرباء وتقليل البلاستيك والتدوير كلها تؤدي لانبعاثات أقل. لكن البعض يدّعي أن الأفراد لا يصنعون فرقًا وأن الحكومات والشركات وحدها تملك القوة. ورغم أن هذا قد يصح على المشروعات الكبرى مثل بنبان، أرى أن أفعال الأفراد مهمة لأنها تتراكم وتلهم الآخرين؛ فقد بدأت فريدة مصطفى تنظيف النيل مع 5 أصدقاء ووصلت لأكثر من 200 متطوع في عام، أي أن المسؤولية تبدأ بشخص وتنتشر لمجتمع كامل. في الختام، المسؤولية تعني التحرك الآن في البيت والمجتمع، ولو غيّر كل مصري شيئًا صغيرًا لكان الأثر هائلًا.',
        },
        {
          type: 'writing', title: 'B. How do cultural and economic differences shape our responses to environmental problems?', task: 'Write an argumentative paragraph of (150-180) words.', taskAr: 'كيف تشكّل الاختلافات الثقافية والاقتصادية استجابتنا للمشكلات البيئية؟', words: true,
          model: 'The issue of how different societies respond to environmental problems is highly debated today. Firstly, I believe that economic differences shape our responses more than anything else. This is because rich countries can afford expensive solutions, while poorer countries must focus on basic needs. For example, the Netherlands has built innovative flood defenses, but many developing nations cannot pay for such engineering. Ironically, the poorest communities, who contribute the least to climate change, are often the hardest hit. However, some people claim that culture is more important. They argue that values such as respect for nature or community spirit decide whether people recycle or waste resources. Although this may be true, I believe that culture and economy work together. For instance, Egyptian traditions of sharing and reusing things are valuable, and with lower solar costs, Egypt has been able to build Benban Solar Park. This shows that when money and values support each other, real change happens. In conclusion, I strongly believe that economic power shapes our responses most, because solutions cost money. If richer nations support poorer ones, then the whole planet will benefit.',
          modelAr: 'أعتقد أن الاختلافات الاقتصادية تشكّل استجابتنا أكثر من أي شيء، لأن الدول الغنية تستطيع دفع ثمن الحلول الغالية بينما تركز الفقيرة على الاحتياجات الأساسية؛ فهولندا بنت حواجز فيضانات مبتكرة لا تقدر عليها دول نامية كثيرة، والمفارقة أن أفقر المجتمعات – الأقل مساهمة في المشكلة – هي الأكثر تضررًا. ويرى البعض أن الثقافة أهم لأن القيم كاحترام الطبيعة وروح الجماعة تحدد هل نعيد التدوير أم نهدر. ورغم ذلك أرى أن الثقافة والاقتصاد يعملان معًا؛ فتقاليد المشاركة وإعادة الاستخدام المصرية قيّمة، ومع انخفاض تكلفة الطاقة الشمسية بنت مصر محطة بنبان. في الختام، القوة الاقتصادية الأكثر تأثيرًا لأن الحلول تكلف مالًا، ولو دعمت الدول الغنية الفقيرة سيستفيد الكوكب كله.',
        },
      ],
    },
  ],
}
