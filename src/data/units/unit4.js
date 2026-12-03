import { p, q, tf, v, LISTEN_NOTE } from './h.js'

export const unit4 = {
  id: 4,
  concept: 'Consumption and Choice',
  title: 'The Power of Choice',
  titleAr: 'قوة الاختيار',
  color: '#457b9d',
  overview: [
    {
      type: 'text', title: 'Unit Overview', titleAr: 'نظرة عامة على الوحدة', numbered: false, paras: [
        p('This unit explores the concept of consumption and choice through the different ways people consume from the brands on our clothes to the food we throw away, the sales that make us spend too much, and the screens we cannot put down. You will think about why we consume the way we do, and what it costs us and the world around us.',
          'تستكشف هذه الوحدة مفهوم الاستهلاك والاختيار من خلال الطرق المختلفة التي يستهلك بها الناس: من الماركات على ملابسنا، إلى الطعام الذي نرميه، والتخفيضات التي تجعلنا ننفق كثيرًا، والشاشات التي لا نستطيع تركها. ستفكر في سبب استهلاكنا بهذه الطريقة، وما يكلفنا ويكلف العالم من حولنا.'),
        p('Through four lessons, you will read, listen, discuss, and write about consumption and start to think more carefully about your own habits as a consumer.',
          'ومن خلال أربعة دروس، ستقرأ وتستمع وتناقش وتكتب عن الاستهلاك، وتبدأ في التفكير بعناية أكبر في عاداتك كمستهلك.'),
      ],
    },
    {
      type: 'list', title: 'Language – You will:', items: [
        p('use the present perfect to talk about past actions that matter now.', 'استخدام المضارع التام للحديث عن أفعال ماضية مهمة الآن.'),
        p('use linking words to connect ideas clearly in writing.', 'استخدام أدوات الربط لربط الأفكار بوضوح.'),
        p('use fronting to give emphasis in formal writing.', 'استخدام التقديم (Fronting) للتأكيد في الكتابة الرسمية.'),
        p('write clear opinion paragraphs / an opinion article and a review.', 'كتابة مقال رأي ومراجعة (Review).'),
      ],
    },
    {
      type: 'qa', title: 'Inquiry Question: How do our everyday choices as consumers influence our lives, our communities, and our future?', titleAr: 'دورة الاستهلاك: We scroll, see more, want more → We choose to BUY → We use what we buy → We throw it away or forget it', items: [
        q('Explain', 'What happens at each stage in the cycle?', 'ماذا يحدث في كل مرحلة من الدورة؟',
          'First, we scroll and see adverts, so we want more. Then we choose to buy. Next, we use what we bought, often for a short time. Finally, we throw it away or forget it, and the cycle starts again.',
          'أولًا نتصفح ونرى الإعلانات فنرغب في المزيد، ثم نختار الشراء، ثم نستخدم ما اشتريناه غالبًا لوقت قصير، وأخيرًا نرميه أو ننساه وتبدأ الدورة من جديد.'),
        q('Analyze', 'How can the consumption cycle shape our personal identity?', 'كيف تشكّل دورة الاستهلاك هويتنا؟',
          'The things we buy, the brands we wear and the content we watch become part of how we show who we are and where we belong, so the cycle can make our identity depend on buying more.',
          'الأشياء التي نشتريها والماركات التي نلبسها والمحتوى الذي نشاهده تصبح جزءًا من طريقة تعبيرنا عن أنفسنا وانتمائنا، فقد تجعل الدورة هويتنا معتمدة على الشراء.'),
        q('Evaluate', 'Which stage exerts the greatest influence on our choice today? Why?', 'أي مرحلة لها التأثير الأكبر على اختيارنا اليوم؟',
          'The first stage — scrolling — because apps and adverts constantly show us new products and create desires we did not have before.',
          'المرحلة الأولى – التصفح – لأن التطبيقات والإعلانات تعرض لنا باستمرار منتجات جديدة وتخلق رغبات لم تكن لدينا.'),
      ],
    },
  ],
  lessons: [
    /* ======================= 4.1 ======================= */
    {
      id: '4.1', section: 'Section A: Food Awareness', title: 'Food Waste', titleAr: 'إهدار الطعام',
      blocks: [
        {
          type: 'text', title: 'Do you think people waste more food today than in the past?', titleAr: 'هل يهدر الناس طعامًا أكثر اليوم من الماضي؟', numbered: false, paras: [
            p('Every year, a large amount of food is wasted around the world. This is because people buy more than they need, store food poorly, and misunderstand food labels. Food waste increases in houses, supermarkets, and during special times and festivals. However, simple actions such as better habits and awareness can help reduce this problem.',
              'كل عام تُهدر كمية كبيرة من الطعام حول العالم، لأن الناس يشترون أكثر من حاجتهم، ويخزنون الطعام بشكل سيئ، ويسيئون فهم ملصقات الطعام. ويزداد الهدر في البيوت والسوبرماركت وفي المواسم والأعياد. لكن أفعالًا بسيطة مثل العادات الأفضل والوعي يمكن أن تساعد على تقليل هذه المشكلة.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion', items: [
            q('Analyze', 'Where do you think most food waste happens: at home, at shops, or on farms? What do you think is the biggest reason for food waste in Egypt?', 'أين يحدث معظم الهدر؟ وما أكبر سبب له في مصر؟',
              'I think most food waste happens at home. In Egypt, the biggest reason is buying and cooking more than the family needs, especially for guests and during Ramadan, together with poor storage of bread and vegetables.',
              'أعتقد أن معظم الهدر يحدث في البيوت. وفي مصر أكبر سبب هو شراء وطهي أكثر من حاجة الأسرة خاصة للضيوف وفي رمضان، مع سوء تخزين الخبز والخضار.'),
            q('Explain', 'How does our perception of food safety influence the amount of food we discard?', 'كيف يؤثر تصورنا لسلامة الطعام على كمية ما نرميه؟',
              'Many people think food is unsafe as soon as the “best before” date passes, so they throw it away even though it is still safe to eat.',
              'كثيرون يظنون أن الطعام غير آمن بمجرد مرور تاريخ "يُفضل استخدامه قبل"، فيرمونه رغم أنه ما زال آمنًا.'),
            q('Analyze', 'To what extent does the modern supply chain — from supermarkets to homes — contribute to global food waste?', 'إلى أي مدى تساهم سلسلة الإمداد الحديثة في الهدر؟',
              'To a large extent. Supermarkets throw away food that looks imperfect or is close to its date, and offers such as “buy one get one free” encourage families to buy more than they can use.',
              'إلى حد كبير. السوبرماركت يرمي الطعام غير المثالي الشكل أو القريب من تاريخه، وعروض "اشترِ واحد واحصل على الثاني مجانًا" تشجع الأسر على شراء أكثر من حاجتها.'),
            q('Evaluate', 'How can you, your family, and your school reduce waste?', 'كيف يمكنك أنت وأسرتك ومدرستك تقليل الهدر؟',
              'I can take only what I will eat; my family can plan meals and store bread in the freezer; my school can teach food storage and give leftover food to people in need.',
              'آخذ فقط ما سآكله، وأسرتي تخطط للوجبات وتحفظ الخبز في الفريزر، ومدرستي تعلّم تخزين الطعام وتتبرع بالطعام المتبقي للمحتاجين.'),
          ],
        },
        {
          type: 'text', title: 'Formal Report: The Causes of Food Waste in Egyptian Homes', titleAr: 'تقرير رسمي: أسباب إهدار الطعام في البيوت المصرية', paras: [
            { label: 'Intro', ...p('Introduction: This report looks at the main reasons why food is wasted in Egyptian homes. It uses information from consumer surveys and local studies. The results show that food waste in Egypt is a serious problem that needs to be addressed.',
              'المقدمة: يتناول هذا التقرير الأسباب الرئيسية لإهدار الطعام في البيوت المصرية، مستخدمًا معلومات من استطلاعات المستهلكين ودراسات محلية. وتوضح النتائج أن إهدار الطعام في مصر مشكلة خطيرة يجب التعامل معها.') },
            { label: '1', ...p('Findings (Causes): In Egypt, one common cause of food waste is buying more food than a family can use. During Ramadan, some families may prepare or purchase a large amount of food to welcome guests and express generosity. Although generosity is a positive and valued tradition, poor planning can sometimes lead to more food being prepared than needed. As a result, some of the extra food may be wasted.',
              'النتائج (الأسباب): في مصر، أحد الأسباب الشائعة للهدر هو شراء طعام أكثر مما تستطيع الأسرة استخدامه. ففي رمضان قد تُعد بعض الأسر أو تشتري كمية كبيرة من الطعام للترحيب بالضيوف والتعبير عن الكرم. ورغم أن الكرم تقليد إيجابي ومقدّر، فإن سوء التخطيط قد يؤدي أحيانًا إلى إعداد طعام أكثر من الحاجة، ونتيجة لذلك قد يُهدر بعض الطعام الزائد.') },
            { label: '2', ...p('A second important cause is storing food incorrectly. Many homes do not have good refrigerators or dry storage. As a result, fresh food — especially bread, fruit, and vegetables — goes bad faster than it should. Bread waste alone is a major issue in Egypt.',
              'والسبب المهم الثاني هو تخزين الطعام بشكل خاطئ؛ فكثير من البيوت لا تملك ثلاجات جيدة أو أماكن تخزين جافة، ونتيجة لذلك يفسد الطعام الطازج – خاصة الخبز والفاكهة والخضار – أسرع مما ينبغي. وإهدار الخبز وحده مشكلة كبيرة في مصر.') },
            { label: '3', ...p('A third cause is confusion about dates on food packages. Many people throw away food on or before its ‘best before’ date. However, ‘best before’ only means that the taste or quality might change — it does not mean the food is unsafe. The ‘use by’ date is the one that tells you when food is no longer safe to eat.',
              'والسبب الثالث هو الخلط بين التواريخ على عبوات الطعام. فكثيرون يرمون الطعام في تاريخ "يُفضل استخدامه قبل" أو قبله، لكن هذا التاريخ يعني فقط أن الطعم أو الجودة قد تتغير – ولا يعني أن الطعام غير آمن. أما تاريخ "يُستخدم قبل" (use by) فهو الذي يخبرك متى يصبح الطعام غير آمن للأكل.') },
            { label: 'Rec', ...p('Recommendations: Based on these findings, this report suggests three actions. First, schools should teach students about food shopping and storage from an early age. Second, shops should be required to give safe leftover food to food banks rather than throw it away. Third, food labels should be made clearer so that people understand the difference between ‘best before’ and ‘use by’.',
              'التوصيات: بناءً على هذه النتائج، يقترح التقرير ثلاثة إجراءات: أولًا، يجب أن تعلّم المدارس الطلاب التسوق وتخزين الطعام من سن مبكرة. ثانيًا، يجب إلزام المحلات بإعطاء الطعام المتبقي الآمن لبنوك الطعام بدلًا من رميه. ثالثًا، يجب أن تكون ملصقات الطعام أوضح ليفهم الناس الفرق بين "best before" و"use by".') },
            { label: 'End', ...p('Conclusion: The evidence shows that most food waste in Egypt can be reduced through education and better habits. These changes do not cost a lot of money. If these recommendations are followed, the amount of food waste in Egyptian homes could go down significantly within a few years.',
              'الخاتمة: توضح الأدلة أن معظم إهدار الطعام في مصر يمكن تقليله بالتعليم والعادات الأفضل، وهذه التغييرات لا تكلف كثيرًا. وإذا اتُّبعت هذه التوصيات، يمكن أن تنخفض كمية الهدر في البيوت المصرية بشكل ملحوظ خلال سنوات قليلة.') },
          ],
        },
        {
          type: 'qa', title: 'Reading tasks & JRE', items: [
            q('Discuss', 'Prediction: What do you think the writer will say next about food waste?', 'توقع: ماذا سيقول الكاتب بعد ذلك؟', 'The writer will probably explain the main causes of food waste in Egyptian homes and then suggest solutions.', 'غالبًا سيشرح الأسباب الرئيسية للهدر في البيوت المصرية ثم يقترح حلولًا.'),
            q('Discuss', 'Which cause of food waste seems most common in your community?', 'أي سبب أكثر شيوعًا في مجتمعك؟', 'In my community, buying and cooking too much food — especially for guests and during Ramadan — seems the most common cause.', 'في مجتمعي، شراء وطهي طعام كثير – خاصة للضيوف وفي رمضان – هو الأكثر شيوعًا.'),
            q('Evaluate', 'Which recommendation would have the biggest impact? Why?', 'أي توصية سيكون لها التأثير الأكبر؟', 'Teaching students about food shopping and storage, because habits learned at an early age last for life and students can share this knowledge with their families.', 'تعليم الطلاب التسوق والتخزين، لأن العادات المكتسبة مبكرًا تدوم مدى الحياة ويستطيع الطلاب نقلها لأسرهم.'),
            q('JRE', 'Is food waste more of an individual problem or a social problem? Use evidence from the report.', 'هل الهدر مشكلة فردية أم اجتماعية؟',
              'It is both, but mainly social. Individuals buy too much and store food badly, but the report shows that cultural habits such as preparing large amounts of food in Ramadan, homes without good refrigerators and unclear labels all come from society, so the solutions — education, food banks and clearer labels — also need society.',
              'كلاهما لكنها اجتماعية أساسًا. الأفراد يشترون كثيرًا ويخزنون بشكل سيئ، لكن التقرير يوضح أن العادات الثقافية كإعداد طعام كثير في رمضان، والبيوت بلا ثلاجات جيدة، والملصقات غير الواضحة كلها من المجتمع، لذلك الحلول – التعليم وبنوك الطعام والملصقات الأوضح – تحتاج المجتمع أيضًا.'),
            q('JRE', 'To what extent could the proposed recommendations shift the culture of food waste in Egypt? Justify.', 'إلى أي مدى يمكن أن تغيّر التوصيات ثقافة الهدر في مصر؟',
              'To a large extent, because they are cheap and practical. The report says the changes “do not cost a lot of money” and that waste “could go down significantly within a few years”. However, success depends on families actually changing their habits.',
              'إلى حد كبير لأنها رخيصة وعملية؛ يقول التقرير إنها "لا تكلف كثيرًا" وإن الهدر "قد ينخفض بشكل ملحوظ خلال سنوات"، لكن النجاح يعتمد على تغيير الأسر لعاداتها فعلًا.'),
          ],
        },
        {
          type: 'qa', title: 'Comprehension Check', items: [
            q('Explain', 'What are the three main causes of food waste found in the report?', 'ما الأسباب الثلاثة الرئيسية للهدر؟', '1) Buying more food than a family can use. 2) Storing food incorrectly. 3) Confusion about dates on food packages.', '1) شراء أكثر من الحاجة. 2) التخزين الخاطئ. 3) الخلط بين التواريخ على العبوات.'),
            q('Explain', 'In your own words, what is the difference between ‘best before’ and ‘use by’?', 'ما الفرق بين best before و use by؟', '“Best before” shows when the taste or quality may start to change, but the food is still safe. “Use by” shows the last day the food is safe to eat.', 'best before: بعده قد يتغير الطعم أو الجودة لكن الطعام آمن. use by: آخر يوم يكون فيه الطعام آمنًا للأكل.'),
            q('Analyze', 'Why does the report say that cultural habits can lead to food waste?', 'لماذا يقول التقرير إن العادات الثقافية قد تؤدي للهدر؟', 'Because during Ramadan some families prepare large amounts of food to welcome guests and show generosity, and with poor planning more food is prepared than needed, so some is wasted.', 'لأن بعض الأسر في رمضان تُعد كميات كبيرة للضيوف تعبيرًا عن الكرم، ومع سوء التخطيط يُعد طعام أكثر من الحاجة فيُهدر جزء منه.'),
            q('Evaluate', 'What three recommendations does the report make? Add one recommendation of your own.', 'ما التوصيات الثلاث؟ أضف توصية من عندك.', '1) Schools should teach food shopping and storage. 2) Shops should give safe leftover food to food banks. 3) Food labels should be clearer. My recommendation: restaurants should offer smaller portions and let customers take leftovers home.', '1) المدارس تعلّم التسوق والتخزين. 2) المحلات تعطي الطعام المتبقي لبنوك الطعام. 3) ملصقات أوضح. توصيتي: المطاعم تقدم وجبات أصغر وتسمح بأخذ الباقي للبيت.'),
          ],
        },
        {
          type: 'tfng', items: [
            tf('The report says Egypt wastes more food than any other country in the Middle East.', 'يقول التقرير إن مصر تهدر طعامًا أكثر من أي دولة في الشرق الأوسط.', 'NG', 'The report does not compare Egypt with other countries. It would need to say: “Egypt wastes more food than any other Middle Eastern country.”', 'التقرير لا يقارن مصر بدول أخرى.'),
            tf('Buying too much food is named as the most common cause of food waste in Egypt.', 'شراء طعام كثير هو أكثر الأسباب شيوعًا.', 'NG', 'The report calls it “one common cause”; it does not say which cause is the most common.', 'التقرير يقول "أحد الأسباب الشائعة" ولا يحدد الأكثر شيوعًا.'),
            tf('The report recommends that the government build new refrigeration facilities.', 'يوصي التقرير ببناء الحكومة لمنشآت تبريد جديدة.', 'F', 'The report suggests only three actions: teaching students, giving leftovers to food banks and clearer labels.', 'التقرير يقترح 3 إجراءات فقط ليس منها ذلك.'),
            tf('‘Best before’ means the food is no longer safe to eat after that date.', 'best before تعني أن الطعام غير آمن بعد هذا التاريخ.', 'F', '‘Best before’ only means taste or quality might change; ‘use by’ is about safety.', 'best before عن الجودة فقط، أما use by فعن السلامة.'),
            tf('The report says that reducing food waste does not require a lot of money.', 'يقول التقرير إن تقليل الهدر لا يتطلب مالًا كثيرًا.', 'T', '“These changes do not cost a lot of money.”', 'هذه التغييرات لا تكلف كثيرًا.'),
          ],
        },
        {
          type: 'vocab', key: '1-b  2-a  3-f  4-g  5-e  6-d  7-c', items: [
            v('storage', 'تخزين', 'keeping things in a safe place until you need them'),
            v('confusion', 'ارتباك / خلط', 'the state of being unable to understand something clearly'),
            v('generosity', 'كرم', 'being kind and willing to give a lot to others'),
            v('recommendations', 'توصيات', 'an idea or suggestion for what someone should do'),
            v('reduce', 'يقلل', 'to make something smaller or less'),
            v('leftover', 'بقايا الطعام', 'food remains that haven’t been eaten after a meal'),
            v('significantly', 'بشكل ملحوظ', 'in an important or noticeable way'),
            v('food bank', 'بنك الطعام', 'an organization that gives food to people in need'),
            v('best before', 'يُفضل استخدامه قبل', 'the date after which quality may change'),
            v('use by', 'يُستخدم قبل', 'the last date food is safe to eat'),
          ],
        },
        { type: 'grammar', ref: 'fronting' },
        {
          type: 'qa', title: 'Writing in Context – Fronting', items: [
            q('Find', 'A. Find ONE example of fronting in the formal report. Rewrite it in normal word order.', 'استخرج مثالًا للتقديم من التقرير وأعده للترتيب العادي.',
              'Fronted: “During Ramadan, some families may prepare or purchase a large amount of food.” → Normal: “Some families may prepare or purchase a large amount of food during Ramadan.”\n(Also: “Based on these findings, this report suggests three actions.” → “This report suggests three actions based on these findings.”)',
              'أمثلة: During Ramadan … / In Egypt, one common cause … / Based on these findings … / As a result, fresh food goes bad …'),
            q('Rewrite', 'B. Rewrite the paragraph in normal subject–verb word order: “Rarely do consumers consider the environmental impact of the products they buy. Only after comparing different options do many people realize how their choices affect the planet. On store shelves stand countless items designed to attract attention and encourage spending. Such is the influence of advertising that consumers sometimes purchase things they do not need. Not until they reflect on their habits do they begin to make more responsible and informed decisions.”', 'أعد كتابة الفقرة بالترتيب العادي.',
              'Consumers rarely consider the environmental impact of the products they buy. Many people realize how their choices affect the planet only after comparing different options. Countless items designed to attract attention and encourage spending stand on store shelves. The influence of advertising is so great that consumers sometimes purchase things they do not need. They do not begin to make more responsible and informed decisions until they reflect on their habits.',
              'المقدَّمات: Rarely do / Only after … do / On store shelves stand / Such is … that / Not until … do. عند الرجوع للترتيب العادي نحذف do/does ونرجع الفعل لشكله الطبيعي بعد الفاعل.'),
            q('Write', 'Write (3–5) sentences about “Food waste” using fronting.', 'اكتب 3–5 جمل عن الهدر باستخدام التقديم.',
              '1) In Egyptian homes, bread is one of the most wasted foods.\n2) During Ramadan, families often cook more than they need.\n3) As a result of poor storage, fruit and vegetables go bad quickly.\n4) Unlike “use by”, the “best before” date is about quality, not safety.\n5) Rarely do people think about the money they lose when they throw food away.',
              '1) في البيوت المصرية الخبز من أكثر الأطعمة المهدرة. 2) في رمضان تطبخ الأسر أكثر من حاجتها. 3) نتيجة سوء التخزين تفسد الفاكهة والخضار بسرعة. 4) على عكس use by، تاريخ best before عن الجودة. 5) نادرًا ما يفكر الناس في المال الذي يخسرونه حين يرمون الطعام.'),
          ],
        },
        {
          type: 'qa', title: 'Speaking', items: [
            q('Discuss', 'A. Rank the causes from most serious to least serious: Overbuying – Poor Storage – Festivals – Misunderstanding labels.', 'رتّب الأسباب من الأخطر للأقل.', '1) Overbuying  2) Festivals (special occasions)  3) Poor storage  4) Misunderstanding labels — because overbuying happens every week, while festivals happen a few times a year.', 'الشراء الزائد أولًا لأنه يحدث كل أسبوع، ثم المواسم، ثم سوء التخزين، ثم سوء فهم الملصقات.'),
            q('Discuss', 'B. Role play – Debate: Should shops be required to donate unsold food?', 'لعب أدوار: هل يجب إلزام المحلات بالتبرع بالطعام غير المباع؟',
              'Activist: “Millions of people go hungry while safe food is thrown away. Donating it is the fairest and cheapest solution.”\nManager: “I agree in principle, but we need safe transport and storage, and we worry about legal responsibility if someone gets ill.”\nActivist: “Food banks already collect food safely, and laws can protect shops that donate.”',
              'الناشط: ملايين جائعون بينما يُرمى طعام آمن، والتبرع أعدل وأرخص حل. المدير: أوافق مبدئيًا لكننا نحتاج نقلًا وتخزينًا آمنًا ونخشى المسؤولية القانونية. الناشط: بنوك الطعام تجمع الطعام بأمان، والقوانين تحمي المتبرعين.'),
            q('Discuss', 'C. Four Corners: “Brands influence teenagers more than parents do.”', 'هل تؤثر الماركات على المراهقين أكثر من الوالدين؟', 'Agree: Teenagers see brands on their phones all day, and brands connect products to identity and belonging, which matters a lot to young people. However, parents still shape their values and decide what the family can afford.', 'أوافق: المراهقون يرون الماركات طوال اليوم والماركات تربط المنتجات بالهوية والانتماء، لكن الوالدين ما زالوا يشكلون القيم ويحددون ما تستطيع الأسرة شراءه.'),
          ],
        },
        {
          type: 'tip', items: [
            'الـ Formal report له أقسام ثابتة: Introduction – Findings (Causes) – Recommendations – Conclusion. سؤال "Which section explains why the problem happened?" إجابته Causes/Findings.',
            'Inversion بعد الكلمات السلبية في أول الجملة: Rarely / Never / Only after / Not until + do/does/did + فاعل + فعل.',
          ],
        },
      ],
    },

    /* ======================= 4.2 ======================= */
    {
      id: '4.2', section: 'Section A: Food Awareness', title: 'Beyond the Brand', titleAr: 'ما وراء العلامة التجارية',
      blocks: [
        {
          type: 'text', title: 'How do companies influence consumers using “brand culture”?', titleAr: 'كيف تؤثر الشركات على المستهلكين بثقافة الماركات؟', numbered: false, paras: [
            p('Every day, teenagers are surrounded by brands, from the moment they wake up until they go to sleep. These brands are not just simple logos on products. They are carefully designed to influence how people think and feel. Companies use powerful ideas and emotions to connect their products to identity and belonging. This raises an important question: when we choose a brand, are we making our own decisions, or are our choices being shaped for us?',
              'كل يوم يحيط بالمراهقين عدد كبير من الماركات من لحظة استيقاظهم حتى نومهم. وهذه الماركات ليست مجرد شعارات بسيطة على المنتجات، بل مصممة بعناية للتأثير على طريقة تفكير الناس وشعورهم. فالشركات تستخدم أفكارًا ومشاعر قوية لربط منتجاتها بالهوية والانتماء. وهذا يطرح سؤالًا مهمًا: عندما نختار ماركة، هل نتخذ قراراتنا بأنفسنا، أم أن اختياراتنا تُشكَّل لنا؟'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion', items: [
            q('Explain', 'What is the difference between a product and a brand?', 'ما الفرق بين المنتج والماركة؟', 'A product is the actual thing you buy (a shoe, a phone). A brand is the name, logo and set of feelings and ideas a company connects to that product.', 'المنتج هو الشيء الفعلي (حذاء، موبايل). أما الماركة فهي الاسم والشعار ومجموعة المشاعر والأفكار التي تربطها الشركة بالمنتج.'),
            q('Analyze', 'Why might two similar products have very different prices just because of the label?', 'لماذا قد يختلف سعر منتجين متشابهين بسبب الماركة فقط؟', 'Because people pay for the feeling and identity the brand gives them, not only for quality. The text says the quality difference is often smaller than people expect.', 'لأن الناس يدفعون مقابل الشعور والهوية التي تمنحها الماركة لا الجودة فقط، والنص يقول إن فرق الجودة غالبًا أقل مما يتوقعون.'),
            q('Evaluate', 'Do you think choosing a brand is more about your feelings or about the quality of the product?', 'هل اختيار الماركة يتعلق بالمشاعر أم بالجودة؟', 'For most teenagers it is more about feelings, because brands show where we belong. Quality matters, but the emotional connection is usually stronger.', 'بالنسبة لمعظم المراهقين يتعلق أكثر بالمشاعر لأن الماركات تُظهر انتماءنا، والجودة مهمة لكن الارتباط العاطفي عادة أقوى.'),
          ],
        },
        {
          type: 'text', title: 'More Than a Logo: How Brands Shape What We Buy', titleAr: 'أكثر من شعار: كيف تشكّل الماركات ما نشتريه – النص كامل بالترجمة', paras: [
            p('Every day, by the time most teenagers in Egypt have had breakfast, they have already made more brand choices than they realize. The phone that wakes them up is one of the most recognized devices in the world. The shoes by the door carry a tick that is far more famous than the company’s actual name. Furthermore, the cereal box on the table features a cartoon bird that has remained unchanged longer than many brands have survived. None of this is an accident.',
              'كل يوم، وبحلول الوقت الذي يتناول فيه معظم المراهقين في مصر الإفطار، يكونون قد اتخذوا بالفعل اختيارات ماركات أكثر مما يدركون. فالموبايل الذي يوقظهم من أشهر الأجهزة في العالم، والحذاء بجوار الباب يحمل علامة "صح" أشهر بكثير من اسم الشركة نفسه، وعلبة الحبوب على الطاولة عليها طائر كرتوني ظل دون تغيير لفترة أطول مما عاشت ماركات كثيرة. ولا شيء من هذا صدفة.'),
            p('The biggest companies invest more heavily in brand-building than in almost anything else. This is because a well-known brand is more valuable than any single product. In addition, they spend more on emotional storytelling than on simply describing what their products do.',
              'أكبر الشركات تستثمر في بناء الماركة أكثر من أي شيء تقريبًا، لأن الماركة المعروفة أثمن من أي منتج منفرد. كما أنها تنفق على سرد القصص العاطفية أكثر مما تنفق على مجرد وصف وظيفة منتجاتها.'),
            p('A brand is much more than a logo. It is a set of feelings and ideas, and the strongest brands build those feelings more carefully and more consistently than smaller companies ever could. When brand X puts its tick on a shoe and writes “Just Do It”, it is selling not only shoes, but also the idea that the person who wears them is stronger, more determined, and more ready for a challenge than someone who does not. Similarly, when a phone brand presents a new phone in a clean white room, it is selling the idea that its products are simpler, more elegant, and more desirable than anything else on the market.',
              'الماركة أكثر بكثير من مجرد شعار؛ إنها مجموعة من المشاعر والأفكار، وأقوى الماركات تبني هذه المشاعر بعناية وثبات أكثر مما تستطيع الشركات الصغيرة. فعندما تضع الماركة X علامتها على حذاء وتكتب "Just Do It"، فهي لا تبيع الحذاء فقط، بل تبيع فكرة أن من يلبسه أقوى وأكثر إصرارًا واستعدادًا للتحدي ممن لا يلبسه. وبالمثل، عندما تعرض ماركة موبايلات جهازًا جديدًا في غرفة بيضاء نظيفة، فهي تبيع فكرة أن منتجاتها أبسط وأكثر أناقة ومرغوبة أكثر من أي شيء آخر في السوق.'),
            p('A branded product is almost always more expensive than a similar unbranded one. Even though the quality difference is often smaller than people expect, they still choose the brand because the feeling it gives them feels worth far more than the price difference.',
              'المنتج الذي يحمل ماركة يكون دائمًا تقريبًا أغلى من منتج مشابه بلا ماركة. ورغم أن فرق الجودة غالبًا أقل مما يتوقع الناس، فإنهم يختارون الماركة لأن الشعور الذي تمنحه يبدو أنه يستحق أكثر بكثير من فرق السعر.'),
            p('Psychologists who study how people make choices have found something interesting. When people see the logo of their favorite brand, the part of the brain linked to personal identity becomes more active than when they see an unknown label.',
              'وقد اكتشف علماء النفس الذين يدرسون طريقة اتخاذ الناس لقراراتهم شيئًا مثيرًا: عندما يرى الناس شعار ماركتهم المفضلة، يصبح جزء المخ المرتبط بالهوية الشخصية أكثر نشاطًا مما يكون عند رؤية علامة غير معروفة.'),
            p('As a result, choosing a brand is rarely a simple or purely practical decision. This means that when someone chooses X over Z, they are often making a deeper choice than simply picking a more comfortable shoe — they are saying something about who they are, or who they most want to be. Understanding why we prefer one brand to another can be an important step towards mindful consumption. For instance, for many young people in Egypt, wearing the most popular brand feels more important than wearing the most practical one, because brands have become one of the most powerful languages we use to show where we belong. Admittedly, not everyone is equally influenced by brand image.',
              'ونتيجة لذلك، نادرًا ما يكون اختيار الماركة قرارًا بسيطًا أو عمليًا بحتًا. فعندما يختار شخص X بدلًا من Z، فهو غالبًا يتخذ اختيارًا أعمق من مجرد انتقاء حذاء أكثر راحة – إنه يقول شيئًا عن هويته، أو عمن يريد أن يكون. وفهم سبب تفضيلنا لماركة على أخرى قد يكون خطوة مهمة نحو الاستهلاك الواعي. فمثلًا، بالنسبة لكثير من الشباب في مصر، يبدو ارتداء الماركة الأشهر أهم من ارتداء الأكثر عملية، لأن الماركات أصبحت من أقوى اللغات التي نستخدمها لإظهار انتمائنا. ومن المسلّم به أن الجميع لا يتأثرون بصورة الماركة بنفس الدرجة.'),
            p('Although companies benefit greatly from this power, the influence of brands also raises one of the most important questions in modern life: are we truly free when we make choices, or do companies create our preference for us? On the other hand, understanding how brands work gives us a real advantage as consumers. This helps us avoid blind brand loyalty, where we buy a product based on emotion rather than quality. The most successful brands do not just sell products. They sell the feeling of belonging somewhere. Consequently, this feeling becomes stronger, and far more personal. It also becomes harder to resist than any simple advertisement could ever be. Overall, the more aware we are of how brands shape our thinking, the better and freer our choices can become.',
              'ورغم أن الشركات تستفيد كثيرًا من هذه القوة، فإن تأثير الماركات يطرح أحد أهم أسئلة الحياة الحديثة: هل نحن أحرار حقًا عندما نختار، أم أن الشركات تصنع تفضيلاتنا لنا؟ ومن ناحية أخرى، فهم طريقة عمل الماركات يمنحنا ميزة حقيقية كمستهلكين، ويساعدنا على تجنب الولاء الأعمى للماركة، أي الشراء بناءً على العاطفة لا الجودة. فأنجح الماركات لا تبيع منتجات فقط، بل تبيع الشعور بالانتماء لمكان ما. ونتيجة لذلك يصبح هذا الشعور أقوى وأكثر خصوصية بكثير، ويصبح من الأصعب مقاومته مقارنة بأي إعلان بسيط. وبشكل عام، كلما زاد وعينا بكيفية تشكيل الماركات لتفكيرنا، أصبحت اختياراتنا أفضل وأكثر حرية.'),
          ],
        },
        {
          type: 'qa', title: 'Tasks inside the text', items: [
            q('Find', 'Find a word or phrase in paragraph 2 that means: 1. put money and effort into something  2. known by almost everyone  3. worth a lot / important', 'استخرج كلمات بمعنى…', '1. invest  2. well-known  3. valuable', '1. invest يستثمر 2. well-known مشهور 3. valuable قيّم'),
            q('Write', 'Imagine you are creating a new brand for Egyptian teenagers. What product does your brand sell? Write your brand’s slogan in ONE sentence.', 'تخيّل أنك تصنع ماركة للمراهقين المصريين: ما المنتج؟ واكتب شعارها.', 'Product: a reusable water bottle made from recycled plastic. Slogan: “Stay fresh, stay green — Nile Drops!”', 'المنتج: زجاجة مياه قابلة لإعادة الاستخدام من بلاستيك معاد تدويره. الشعار: "خليك منعش وأخضر – Nile Drops!"'),
            q('Analyze', 'According to the paragraph, why is choosing X over Z a “deeper choice”? Use evidence from the text.', 'لماذا اختيار X بدل Z "اختيار أعمق"؟', 'Because it is not only about comfort; the person is “saying something about who they are, or who they most want to be”. Brain research shows that the area linked to personal identity becomes more active when people see their favorite logo.', 'لأنه ليس عن الراحة فقط؛ فالشخص "يقول شيئًا عن هويته أو عمن يريد أن يكون"، وأبحاث المخ توضح أن منطقة الهوية تنشط عند رؤية الشعار المفضل.'),
            q('Write', '“The more aware we are of how brands shape our thinking, the better and freer our choices can become.” Do you agree? Write (2–3) sentences giving your opinion with a reason.', 'هل توافق؟ اكتب 2–3 جمل.', 'I agree. When I know that a brand is selling me a feeling rather than better quality, I can stop and compare products more carefully. This awareness protects my money and helps me choose what I really need.', 'أوافق. عندما أعرف أن الماركة تبيعني شعورًا لا جودة أفضل، أستطيع التوقف ومقارنة المنتجات بعناية، وهذا الوعي يحمي أموالي ويساعدني على اختيار ما أحتاجه فعلًا.'),
          ],
        },
        {
          type: 'qa', title: 'JRE', items: [
            q('JRE', 'Why do companies invest heavily in brand-building? Use evidence.', 'لماذا تستثمر الشركات بكثافة في بناء الماركة؟', 'Because “a well-known brand is more valuable than any single product”. A strong brand creates feelings of identity and belonging that make customers pay more and stay loyal.', 'لأن "الماركة المعروفة أثمن من أي منتج"، فهي تخلق مشاعر الهوية والانتماء التي تجعل العملاء يدفعون أكثر ويبقون مخلصين.'),
            q('JRE', 'To what extent do strong brands affect people more than smaller companies? Support your answer with evidence.', 'إلى أي مدى تؤثر الماركات القوية أكثر من الشركات الصغيرة؟', 'To a great extent. The text says the strongest brands build feelings “more carefully and more consistently than smaller companies ever could”, for example a tick that is more famous than the company’s name.', 'إلى حد كبير؛ يقول النص إن أقوى الماركات تبني المشاعر "بعناية وثبات أكثر مما تستطيع الشركات الصغيرة"، مثل علامة الصح الأشهر من اسم الشركة.'),
            q('JRE', 'To what extent do brands sell feelings rather than products? Use evidence from the text.', 'إلى أي مدى تبيع الماركات المشاعر لا المنتجات؟', 'To a large extent. “Just Do It” sells the idea that the wearer is stronger and more determined, and the most successful brands “sell the feeling of belonging somewhere”. People pay extra even though the quality difference is often small.', 'إلى حد كبير؛ "Just Do It" يبيع فكرة أن من يلبس الحذاء أقوى وأكثر إصرارًا، وأنجح الماركات "تبيع الشعور بالانتماء"، والناس يدفعون أكثر رغم أن فرق الجودة صغير.'),
          ],
        },
        {
          type: 'qa', title: 'Comprehension Check', items: [
            q('Explain', 'In your own words, what is a “brand” beyond just a logo?', 'ما هي الماركة بعيدًا عن الشعار؟', 'A brand is a group of feelings, ideas and values that a company connects to its products, such as strength, elegance or belonging.', 'الماركة مجموعة مشاعر وأفكار وقيم تربطها الشركة بمنتجاتها مثل القوة أو الأناقة أو الانتماء.'),
            q('Explain', 'What important question does the writer raise at the end of the article, and why is it significant?', 'ما السؤال المهم في نهاية المقال؟ ولماذا هو مهم؟', '“Are we truly free when we make choices, or do companies create our preference for us?” It is significant because if companies shape our preferences, many of our “personal” choices are not really free.', '"هل نحن أحرار حقًا أم أن الشركات تصنع تفضيلاتنا؟" وهو مهم لأنه إن كانت الشركات تشكّل تفضيلاتنا فكثير من اختياراتنا "الشخصية" ليست حرة.'),
            q('Analyze', 'How do companies shape consumers’ thinking?', 'كيف تشكّل الشركات تفكير المستهلكين؟', 'They spend more on emotional storytelling than on describing products, use slogans and clean images to sell ideas such as strength and elegance, and connect their logos to identity and belonging.', 'تنفق على القصص العاطفية أكثر من وصف المنتجات، وتستخدم الشعارات والصور النظيفة لبيع أفكار مثل القوة والأناقة، وتربط شعاراتها بالهوية والانتماء.'),
            q('Analyze', 'What does brain research tell us about brand loyalty and personal identity?', 'ماذا تخبرنا أبحاث المخ؟', 'When people see their favorite brand’s logo, the part of the brain linked to personal identity becomes more active than with an unknown label, so brand loyalty is connected to how we see ourselves.', 'عند رؤية شعار الماركة المفضلة ينشط جزء المخ المرتبط بالهوية أكثر من العلامة المجهولة، فالولاء للماركة مرتبط بنظرتنا لأنفسنا.'),
            q('Evaluate', 'Do you think practicing “mindful consumption” can help people make better buying decisions? Why or why not?', 'هل يساعد الاستهلاك الواعي على قرارات شراء أفضل؟', 'Yes. Understanding why we prefer a brand helps us avoid blind brand loyalty and buy based on quality and need, not emotion, so our choices become “better and freer”.', 'نعم. فهم سبب تفضيلنا للماركة يساعدنا على تجنب الولاء الأعمى والشراء حسب الجودة والحاجة لا العاطفة، فتصبح اختياراتنا "أفضل وأكثر حرية".'),
          ],
        },
        {
          type: 'tfng', items: [
            tf('The article says teenagers see more than ten brands before breakfast.', 'يقول المقال إن المراهقين يرون أكثر من 10 ماركات قبل الإفطار.', 'NG', 'The text says they make “more brand choices than they realize” but gives no number.', 'النص لا يذكر رقمًا.'),
            tf('The cereal box character has changed its design recently.', 'شخصية علبة الحبوب تغيّر تصميمها مؤخرًا.', 'F', 'The cartoon bird “has remained unchanged longer than many brands have survived”.', 'الطائر الكرتوني ظل دون تغيير.'),
            tf('Brain research shows that brand choices are connected to personal identity.', 'أبحاث المخ تُظهر ارتباط اختيار الماركة بالهوية.', 'T', 'The part of the brain linked to personal identity becomes more active when people see their favorite logo.', 'ينشط جزء المخ المرتبط بالهوية.'),
            tf('The writer believes that consumers are completely free in their brand choices.', 'يعتقد الكاتب أن المستهلكين أحرار تمامًا في اختياراتهم.', 'F', 'The writer asks whether companies “create our preference for us” and says choosing a brand is “rarely a simple or purely practical decision”.', 'الكاتب يشكك في حريتنا ويقول إن الاختيار نادرًا ما يكون بسيطًا.'),
          ],
        },
        {
          type: 'vocab', key: '1-e  2-f  3-b  4-a  5-d  6-c', items: [
            v('preference', 'تفضيل', 'liking one thing more than another'),
            v('belonging', 'انتماء', 'the feeling of being part of a group'),
            v('logo', 'شعار', 'a picture or symbol used to represent a company'),
            v('brand', 'ماركة / علامة تجارية', 'a well-known name associated with a company’s products or services'),
            v('loyalty', 'ولاء', 'always choosing the same brand and not wanting to change'),
            v('resist', 'يقاوم', 'to stop yourself from doing something'),
            v('slogan', 'شعار كلامي', 'a short memorable phrase used in advertising'),
            v('blind brand loyalty', 'الولاء الأعمى للماركة', 'buying a brand because of emotion rather than quality'),
            v('desirable', 'مرغوب فيه', 'wanted by many people'),
          ],
        },
        {
          type: 'qa', title: 'Write THREE sentences & Real-world connection', items: [
            q('Write', 'Write THREE sentences with words you identified in the text.', 'اكتب 3 جمل.', '1) My preference for this brand comes from the feeling of belonging it gives me.\n2) It is hard to resist buying the newest phone when everyone has it.\n3) Blind loyalty to one brand can make us spend more than we need.', '1) تفضيلي لهذه الماركة نابع من الشعور بالانتماء. 2) يصعب مقاومة شراء أحدث موبايل عندما يمتلكه الجميع. 3) الولاء الأعمى لماركة قد يجعلنا ننفق أكثر من حاجتنا.'),
            q('Evaluate', 'Are you choosing brands for quality or for feelings? How would you know if you were making free choices or being manipulated?', 'هل تختار الماركات للجودة أم للمشاعر؟ وكيف تعرف أنك تُستغل؟', 'Mostly for feelings, especially shoes and clothes. I would know I am being manipulated if I cannot explain any real quality difference, or if I want a product only because of an advert or because my friends have it.', 'غالبًا للمشاعر خاصة الأحذية والملابس، وأعرف أنني أُستغل إذا لم أستطع شرح أي فرق حقيقي في الجودة أو إذا أردت المنتج بسبب إعلان أو لأن أصدقائي يملكونه.'),
          ],
        },
        {
          type: 'qa', title: 'Speaking', items: [
            q('Discuss', '“A brand is not just a logo”. To what extent do you agree / disagree?', '"الماركة ليست مجرد شعار" إلى أي مدى توافق؟', 'I completely agree. A logo is just a symbol, but a brand is the feeling, story and identity connected to it — like the idea of strength in “Just Do It”.', 'أوافق تمامًا؛ الشعار مجرد رمز أما الماركة فهي الشعور والقصة والهوية المرتبطة به – مثل فكرة القوة في "Just Do It".'),
            q('Discuss', 'Should schools have uniforms to reduce the effect of brand culture? Give reasons for and against.', 'هل يجب أن يكون هناك زي مدرسي لتقليل ثقافة الماركات؟', 'For: uniforms reduce pressure and show that students are equal regardless of money. Against: students lose a way to express their personality, and brand pressure still appears in shoes, bags and phones.', 'مع: الزي يقلل الضغط ويُظهر المساواة. ضد: يفقد الطلاب وسيلة للتعبير عن شخصيتهم، وضغط الماركات يظهر في الأحذية والشنط والموبايلات.'),
          ],
        },
        {
          type: 'writing', title: 'Writing Task – Opinion Article (150–180 words)', task: 'Write an opinion article for your school magazine on this topic: “Brand culture has more negative effects than positive effects on young people today”.', taskAr: 'اكتب مقال رأي لمجلة المدرسة: "ثقافة الماركات لها آثار سلبية أكثر من الإيجابية على الشباب اليوم".', words: true,
          plan: ['Headline: short, catchy, shows your opinion', 'Introduction: topic + main opinion', 'Body 1: first reason + example', 'Body 2: second reason + example', 'Concession: one point from the other side', 'Conclusion: restate opinion + strong final sentence'],
          model: 'Paying for a Logo, Losing Ourselves\nEvery morning, before we even leave the house, we have already made several brand choices. In my opinion, brand culture has more negative effects than positive ones on young people today.\nFirstly, brands make us spend money on feelings rather than quality. A branded product is almost always more expensive than a similar unbranded one, even though the quality difference is often small. Many families feel pressure to buy expensive shoes just because a teenager wants to “fit in”.\nSecondly, brands shape our identity. Brain research shows that seeing a favorite logo activates the part of the brain linked to personal identity. As a result, some teenagers judge themselves and others by what they wear, not by who they are.\nAdmittedly, brands can guarantee a certain level of quality and give us a sense of belonging. However, this belonging is bought, not earned.\nIn conclusion, brand culture affects young people more negatively than positively. Let’s choose with our minds, not with our logos!',
          modelAr: 'ندفع ثمن شعار ونخسر أنفسنا. كل صباح نتخذ اختيارات ماركات قبل أن نغادر البيت. وفي رأيي، ثقافة الماركات لها آثار سلبية أكثر من الإيجابية على الشباب. أولًا، الماركات تجعلنا ننفق على المشاعر لا الجودة؛ فالمنتج ذو الماركة أغلى دائمًا تقريبًا رغم أن فرق الجودة صغير، وكثير من الأسر تشعر بضغط لشراء أحذية غالية لأن المراهق يريد "الاندماج". ثانيًا، الماركات تشكّل هويتنا؛ فأبحاث المخ تُظهر أن رؤية الشعار المفضل تنشط منطقة الهوية، فيحكم بعض المراهقين على أنفسهم وغيرهم بما يلبسون لا بما هم عليه. صحيح أن الماركات قد تضمن مستوى من الجودة وتعطي إحساسًا بالانتماء، لكن هذا الانتماء مشترى لا مكتسب. في الختام، ثقافة الماركات تؤثر سلبًا أكثر. لنختر بعقولنا لا بشعاراتنا!',
        },
        {
          type: 'tip', items: [
            'المقال مليان مقارنات (comparatives): more valuable than / far more famous than / stronger, more determined… than / the more aware we are, the better… (كلما… كلما).',
            'The + comparative…, the + comparative = كلما… كلما: The more aware we are, the freer our choices become.',
          ],
        },
      ],
    },

    /* ======================= 4.3 ======================= */
    {
      id: '4.3', section: 'Section B: Online Consumption', title: 'Digital Consumption', titleAr: 'الاستهلاك الرقمي',
      blocks: [
        {
          type: 'text', title: 'How apps use your time.', titleAr: 'كيف تستخدم التطبيقات وقتك', numbered: false, paras: [
            p('Many teenagers use social media every day without thinking about how these apps really work. Although these platforms seem free, they actually collect information about users’ behavior and interests. Apps are carefully designed to keep people online longer through features that make it hard to stop scrolling. While social media has benefits, it is important for users to understand how their time and attention are being used.',
              'يستخدم كثير من المراهقين السوشيال ميديا يوميًا دون التفكير في طريقة عمل هذه التطبيقات. ورغم أن المنصات تبدو مجانية، فهي في الحقيقة تجمع معلومات عن سلوك المستخدمين واهتماماتهم. والتطبيقات مصممة بعناية لإبقاء الناس على الإنترنت أطول من خلال خصائص تجعل التوقف عن التمرير صعبًا. ورغم فوائد السوشيال ميديا، من المهم أن يفهم المستخدمون كيف يُستخدم وقتهم وانتباههم.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question, JRE & Discussion', items: [
            q('Explain', 'How much time do you spend on your phone each day? What do you use it for most?', 'كم تقضي على الموبايل يوميًا؟ وفيم تستخدمه؟', 'I spend about four hours a day on my phone, mostly on WhatsApp, YouTube and TikTok, and sometimes for studying.', 'حوالي 4 ساعات يوميًا، غالبًا على واتساب ويوتيوب وتيك توك، وأحيانًا للمذاكرة.'),
            q('JRE', 'Do you think you control your phone — or your phone controls you? Give reasons.', 'هل تتحكم في موبايلك أم هو يتحكم فيك؟', 'Honestly, my phone often controls me. Features like infinite scroll and autoplay are designed to keep me online, and notifications pull my attention back even when I am studying.', 'بصراحة كثيرًا ما يتحكم فيّ؛ فخصائص مثل التمرير اللانهائي والتشغيل التلقائي مصممة لإبقائي، والإشعارات تسحب انتباهي حتى وأنا أذاكر.'),
            q('Analyze', 'How do social media apps encourage people to spend more time online?', 'كيف تشجع التطبيقات على قضاء وقت أطول؟', 'They use infinite scroll, autoplay, notifications and personalized content based on the data they collect about us.', 'تستخدم التمرير اللانهائي والتشغيل التلقائي والإشعارات والمحتوى المخصص بناءً على بياناتنا.'),
            q('Evaluate', 'Is using a phone or an app similar to buying a product? Do you agree or disagree?', 'هل استخدام تطبيق يشبه شراء منتج؟', 'I agree. Even if we do not pay money, we pay with our time, attention and personal data, which companies sell to advertisers.', 'أوافق. حتى لو لم ندفع مالًا فإننا ندفع بوقتنا وانتباهنا وبياناتنا التي تبيعها الشركات للمعلنين.'),
          ],
        },
        {
          type: 'listening', title: 'Listening – Digital Consumption', note: LISTEN_NOTE + ' أغلب الإجابات هنا مستنتجة من جدول المناظرة وعبارات الكتاب نفسه (By 17, teenagers have spent more time on social media than in school / Apps use infinite scroll and autoplay / Notifications damage concentration).', groups: [
            {
              title: 'A. Choose the correct answer from a, b, c, or d', items: [
                { q: '1. According to the recording, what happens to the data apps collect about you?', qAr: 'ماذا يحدث للبيانات التي تجمعها التطبيقات؟', opts: ['It is deleted after 24 hours.', 'It is sold to advertising companies.', 'It is shared with other users.', 'It is kept private.'], a: 'b. It is sold to advertising companies.', aAr: '(b) تُباع لشركات الإعلانات – "إذا لم تكن تدفع ثمن المنتج، فأنت المنتج".' },
                { q: '2. What two features does the speaker mention as being designed to keep users online?', qAr: 'ما الخاصيتان المصممتان لإبقاء المستخدمين؟', opts: ['Notifications and alerts', 'Infinite scroll and autoplay', 'Videos and images', 'Messages and comments'], a: 'b. Infinite scroll and autoplay', aAr: '(b) التمرير اللانهائي والتشغيل التلقائي.' },
                { q: '3. What does research say about the effect of notifications?', qAr: 'ماذا تقول الأبحاث عن الإشعارات؟', opts: ['They help students focus better.', 'They only affect concentration if you read them.', 'They make it harder to concentrate even if not opened.', 'They have no effect on concentration.'], a: 'c. They make it harder to concentrate even if not opened.', aAr: '(c) تصعّب التركيز حتى لو لم تُفتح.' },
                { q: '4. What is the speaker’s main message about apps and social media?', qAr: 'ما الرسالة الرئيسية للمتحدث؟', opts: ['They should be banned for teenagers.', 'They are completely harmful and should be avoided.', 'They have benefits but users should understand how they work.', 'They are the most important part of modern life.'], a: 'c. They have benefits but users should understand how they work.', aAr: '(c) لها فوائد لكن يجب أن يفهم المستخدمون طريقة عملها.' },
              ],
            },
            {
              title: 'Listen again and complete the following sentences.', items: [
                { q: '1. Every minute you spend ……, the app is collecting data about you.', qAr: 'كل دقيقة تقضيها ……، التطبيق يجمع بيانات عنك.' },
                { q: '2. Features like infinite scroll and …… were not created by accident.', qAr: 'خصائص مثل التمرير اللانهائي و…… لم تُصنع صدفة.', a: 'autoplay', aAr: 'التشغيل التلقائي.' },
                { q: '3. By the age of ……, the average teenager has spent more time on social media than in school.', qAr: 'بحلول سن ……، يكون المراهق قد قضى وقتًا على السوشيال ميديا أكثر من المدرسة.', a: '17', aAr: '17 سنة.' },
                { q: '4. Simply receiving a …… — even if you do not open it — can make it harder to focus.', qAr: 'مجرد استقبال …… حتى لو لم تفتحه يصعّب التركيز.', a: 'notification', aAr: 'إشعار.' },
                { q: '5. Students who keep their phones …… while studying perform less well.', qAr: 'الطلاب الذين يبقون هواتفهم …… أثناء المذاكرة أداؤهم أقل.' },
                { q: '6. The first step to being in control of your digital habits is knowing that your …… has value.', qAr: 'أول خطوة للتحكم في عاداتك الرقمية أن تعرف أن …… له قيمة.', a: 'attention', aAr: 'انتباهك (الكتاب يقتبس: your attention has a value).' },
              ],
            },
            {
              title: 'Listen again, then answer the following questions.', items: [
                { tag: 'Explain', q: '“If you are not paying for the product, you are the product.” What does this mean?', qAr: 'ماذا تعني: "إذا لم تكن تدفع ثمن المنتج، فأنت المنتج"؟', a: 'It means that free apps make money from us: they collect our data and attention and sell them to advertisers, so we — not the app — are what is being sold.', aAr: 'التطبيقات المجانية تربح منا: تجمع بياناتنا وانتباهنا وتبيعها للمعلنين، فنحن المنتج الذي يُباع.' },
                { tag: 'Explain', q: 'What two features does the article say apps use to keep users engaged?', qAr: 'ما الخاصيتان؟', a: 'Infinite scroll and autoplay.', aAr: 'التمرير اللانهائي والتشغيل التلقائي.' },
                { tag: 'Explain', q: 'What does research show about the effect of notifications?', qAr: 'ماذا تُظهر الأبحاث عن الإشعارات؟', a: 'Simply receiving a notification, even without opening it, makes it harder to concentrate.', aAr: 'مجرد وصول الإشعار حتى بدون فتحه يصعّب التركيز.' },
                { tag: 'Evaluate', q: 'Do you think understanding how social media platforms work is enough to help people control their digital habits? Why or why not?', qAr: 'هل فهم طريقة عمل المنصات كافٍ للتحكم في العادات الرقمية؟', a: 'It is the first step but not enough. People also need practical actions, such as turning off notifications, keeping the phone away while studying and setting time limits.', aAr: 'هو الخطوة الأولى لكنه غير كافٍ؛ نحتاج أفعالًا عملية مثل إيقاف الإشعارات وإبعاد الموبايل وقت المذاكرة ووضع حدود للوقت.' },
                { tag: 'Evaluate', q: 'The speaker says that “your attention has a value”. Do you agree that users should take more responsibility for protecting their attention online?', qAr: 'هل يجب أن يتحمل المستخدمون مسؤولية أكبر لحماية انتباههم؟', a: 'Yes. Since apps are designed to capture our attention, we must protect it ourselves by controlling notifications and our screen time, although app designers should also share responsibility.', aAr: 'نعم، لأن التطبيقات مصممة لاصطياد انتباهنا فعلينا حمايته بالتحكم في الإشعارات ووقت الشاشة، مع أن المصممين يجب أن يتحملوا جزءًا من المسؤولية.' },
              ],
            },
          ],
        },
        {
          type: 'tfng', note: 'الإجابات مدعومة بعبارات الكتاب (جدول المناظرة وأسئلة الاختيار). الاقتباس الحرفي من التسجيل هيتضاف مع النص.', items: [
            tf('Social media apps sell user data to advertising companies.', 'تطبيقات التواصل تبيع بيانات المستخدمين لشركات الإعلانات.', 'T', 'The data apps collect is sold to advertising companies (“If you are not paying for the product, you are the product”).', 'البيانات تُباع لشركات الإعلانات.'),
            tf('Infinite scroll was created by mistake by app designers.', 'التمرير اللانهائي صُنع بالخطأ.', 'F', 'Features like infinite scroll and autoplay “were not created by accident”.', 'هذه الخصائص لم تُصنع صدفة.'),
            tf('By age 17, the average teenager has spent more time on social media than in school.', 'بحلول 17 سنة يكون المراهق قضى وقتًا على السوشيال ميديا أكثر من المدرسة.', 'T', '“By 17, teenagers have spent more time on social media than in school.”', 'مذكورة في الكتاب.'),
            tf('Notifications only affect concentration if you open and read them.', 'الإشعارات تؤثر على التركيز فقط إذا فتحتها.', 'F', 'Simply receiving a notification, even if you do not open it, can make it harder to focus.', 'مجرد وصولها يؤثر.'),
            tf('The article says that social media apps should be banned for teenagers.', 'يقول إن التطبيقات يجب منعها عن المراهقين.', 'F', 'The main message is that apps have benefits but users should understand how they work.', 'الرسالة: لها فوائد لكن يجب فهم طريقة عملها.'),
          ],
        },
        {
          type: 'table', title: 'Digital Consumption Around the World', head: ['Country', 'Digital Consumption', 'What I can learn'],
          rows: [
            ['Egypt', 'High social media use; WhatsApp, Instagram, TikTok popular', 'Digital literacy education'],
            ['USA', 'High screen time; growing concern about mental health', 'Regulation and awareness'],
            ['China', 'Strict app regulations; limits on gaming time for minors', 'Government regulation'],
            ['South Korea', 'Very high screen time; government programs for digital balance', 'Balance programs'],
          ],
        },
        {
          type: 'qa', title: 'Compare and Contrast', items: [
            q('Analyze', 'How does digital consumption differ between Egypt and other countries?', 'كيف يختلف الاستهلاك الرقمي بين مصر والدول الأخرى؟', 'Egypt has high social media use like the USA and South Korea, but unlike China it has no strict limits on app or gaming time, and unlike South Korea it does not yet have national digital balance programs.', 'مصر بها استخدام مرتفع مثل أمريكا وكوريا، لكن على عكس الصين لا توجد قيود صارمة، وعلى عكس كوريا لا توجد برامج قومية للتوازن الرقمي بعد.'),
            q('Analyze', 'What can Egypt learn from countries with healthier digital habits?', 'ماذا تتعلم مصر؟', 'Egypt can introduce digital literacy education in schools and create balance programs like South Korea’s.', 'يمكن إدخال التربية الإعلامية الرقمية في المدارس وإنشاء برامج توازن مثل كوريا.'),
            q('Analyze', 'What unique challenges does Egypt face regarding digital consumption?', 'ما التحديات الخاصة بمصر؟', 'A very young population that loves social media, cheap mobile data, limited outdoor spaces and little digital literacy education.', 'شعب شاب جدًا يحب السوشيال ميديا، وباقات إنترنت رخيصة، ومساحات خارجية محدودة، وقلة التربية الإعلامية.'),
          ],
        },
        {
          type: 'qa', title: 'Debate: “Social media platforms do more harm than good for teenagers.”', items: [
            q('Discuss', 'Team FOR – opening speech', 'كلمة الفريق المؤيد', 'Social media does more harm than good. Apps use infinite scroll and autoplay to trap users online. Notifications damage concentration during studying, and by 17, teenagers have spent more time on social media than in school. Worst of all, platforms profit from teenagers’ attention without their knowledge.', 'السوشيال ميديا تضر أكثر: التطبيقات تحبس المستخدمين بالتمرير والتشغيل التلقائي، والإشعارات تدمر التركيز، وبحلول 17 سنة يقضي المراهق وقتًا عليها أكثر من المدرسة، والأسوأ أن المنصات تربح من انتباهه دون علمه.'),
            q('Discuss', 'Team AGAINST – opening speech', 'كلمة الفريق المعارض', 'Social media benefits teenagers. It helps people stay connected globally, gives students access to information and educational content, and supports creativity and self-expression. Being aware of how platforms work puts users in control.', 'السوشيال ميديا تفيد المراهقين: تبقي الناس على تواصل عالميًا، وتتيح المعلومات والمحتوى التعليمي، وتدعم الإبداع والتعبير، والوعي بطريقة عملها يضع المستخدم في موقع السيطرة.'),
          ],
        },
        {
          type: 'table', title: 'Structure of a Review', head: ['Part', 'Purpose', 'What to Include'],
          rows: [
            ['Paragraph 1', 'Introduction', 'Name the subject, give background, state your overall impression in one sentence.'],
            ['Paragraph 2', 'Positives', 'Describe strengths with specific examples and explain why.'],
            ['Paragraph 3', 'Negatives', 'Discuss weaknesses fairly in a balanced, professional tone.'],
            ['Paragraph 4', 'Conclusion', 'Summarize your judgement, say who you recommend it to and why, end with a memorable sentence.'],
          ],
          ar: 'عبارات مفيدة: … is a [type] designed for… / At first glance, … appears to… / One of its greatest strengths is… / What makes it particularly impressive is… / It is worth noting that… / However, it is not without its flaws. / A significant drawback is that…',
        },
        {
          type: 'writing', title: 'Writing Task – Review (150–180 words)', task: 'Write a review about “a social media app or digital platform of your choice”. Discuss its benefits and drawbacks and end with a clear recommendation.', taskAr: 'اكتب مراجعة لتطبيق أو منصة رقمية تختارها بمزاياها وعيوبها وتوصية واضحة.', words: true,
          model: 'YouTube: A Library and a Trap\nYouTube is a video-sharing platform designed for everyone who wants to watch, learn or create. At first glance, it appears to be simple entertainment, but in my experience it is one of the most useful and most distracting apps on my phone.\nOne of its greatest strengths is its huge amount of free educational content. I have used it to understand grammar rules and science experiments that I found difficult in class. What makes it particularly impressive is that anyone can become a creator and share their talent with the world.\nHowever, it is not without its flaws. It is worth noting that autoplay and endless recommendations are designed to keep users watching. A significant drawback is that a quick ten-minute video can easily turn into two lost hours, especially at night.\nOverall, I would recommend YouTube to students who want to learn independently, but only if they turn off autoplay and set a time limit. Used wisely, it is a library; used carelessly, it is a trap.',
          modelAr: 'يوتيوب: مكتبة وفخ. يوتيوب منصة لمشاركة الفيديو مصممة لكل من يريد المشاهدة أو التعلم أو الإبداع. للوهلة الأولى يبدو ترفيهًا بسيطًا، لكنه من تجربتي من أكثر التطبيقات فائدة وتشتيتًا. ومن أعظم مزاياه الكم الهائل من المحتوى التعليمي المجاني؛ فقد استخدمته لفهم قواعد وتجارب علمية صعبة، وما يجعله مبهرًا أن أي شخص يمكنه أن يصبح صانع محتوى. لكنه لا يخلو من العيوب؛ فالتشغيل التلقائي والتوصيات اللانهائية مصممة لإبقاء المستخدم، وعيبه الكبير أن فيديو 10 دقائق قد يتحول لساعتين ضائعتين خاصة ليلًا. بشكل عام، أنصح به للطلاب الذين يريدون التعلم الذاتي بشرط إيقاف التشغيل التلقائي ووضع حد للوقت. إذا استُخدم بحكمة فهو مكتبة، وإذا استُخدم بإهمال فهو فخ.',
        },
        {
          type: 'tip', items: [
            'الـ Review = 4 فقرات: Introduction – Positives – Negatives – Conclusion + Recommendation (لمين تنصح بيه ولماذا).',
            '“If you are not paying for the product, you are the product” = جملة مهمة جدًا في الامتحان.',
          ],
        },
      ],
    },

    /* ======================= 4.4 ======================= */
    {
      id: '4.4', section: 'Section B: Online Consumption', title: 'Black Friday and Sales Culture', titleAr: 'الجمعة السوداء وثقافة التخفيضات',
      blocks: [
        {
          type: 'text', title: 'The Psychology of the Sale: Why We Buy What We Do Not Need', titleAr: 'سيكولوجية التخفيضات: لماذا نشتري ما لا نحتاجه', numbered: false, paras: [
            p('Sale events make people feel excited and believe they are saving money! However, companies use clever tricks to influence our decisions and push us to buy more. These tricks create urgency and make products seem more valuable than they really are. In the end, many people spend more than they planned, even when they think they are saving.',
              'تجعل مواسم التخفيضات الناس متحمسين ويعتقدون أنهم يوفرون المال! لكن الشركات تستخدم حيلًا ذكية للتأثير على قراراتنا ودفعنا لشراء المزيد. هذه الحيل تخلق إحساسًا بالاستعجال وتجعل المنتجات تبدو أثمن مما هي عليه. وفي النهاية ينفق كثيرون أكثر مما خططوا، حتى عندما يظنون أنهم يوفرون.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion', items: [
            q('Analyze', 'In the Egyptian market, we see both terms: “Black Friday” and “White Friday”. Why do you think some brands choose one over the other? How does the name influence your decision?', 'لماذا تختار بعض الماركات "الجمعة البيضاء" بدل "السوداء"؟', 'In Egypt and the Arab world, Friday is a holy day and the colour black can suggest sadness, so some brands choose “White Friday” to sound positive and respectful. A positive name makes the sale feel friendlier and may encourage people to buy more.', 'في مصر والعالم العربي الجمعة يوم مبارك واللون الأسود يوحي بالحزن، فتختار بعض الماركات "الجمعة البيضاء" لتبدو إيجابية ومحترمة، والاسم الإيجابي يجعل التخفيضات أكثر ودًّا وقد يشجع على الشراء.'),
            q('Explain', 'Have you or your family ever bought something you did not need because it was on sale? What made you do it?', 'هل اشتريت شيئًا لا تحتاجه لأنه عليه خصم؟', 'Yes, I once bought a second pair of headphones because the sign said “50% off – today only”. The discount and the time limit made me feel I would lose a great chance.', 'نعم، اشتريت سماعة ثانية لأن اللافتة قالت "خصم 50% – اليوم فقط"، والخصم والوقت المحدود جعلاني أشعر أنني سأخسر فرصة.'),
            q('Evaluate', 'Do you think prices are really lower during sale events, or can shops be misleading? Why?', 'هل الأسعار أقل فعلًا في التخفيضات؟', 'Sometimes they are lower, but shops can be misleading, for example by raising the “original” price before the sale so the discount looks bigger.', 'أحيانًا، لكن المحلات قد تضلل مثل رفع السعر "الأصلي" قبل التخفيض ليبدو الخصم أكبر.'),
            q('Analyze', 'What problems can big sale events like Black Friday cause for people and the environment?', 'ما المشكلات التي تسببها التخفيضات الكبيرة؟', 'People overspend and get into financial pressure, small businesses struggle to compete, and unnecessary purchases create more waste and packaging.', 'الإنفاق الزائد والضغط المالي، وصعوبة منافسة المشروعات الصغيرة، وزيادة النفايات والتغليف بسبب المشتريات غير الضرورية.'),
          ],
        },
        {
          type: 'text', title: 'The Tricks Behind Sale Events', titleAr: 'الحيل وراء التخفيضات – النص كامل بالترجمة', paras: [
            p('Every year, millions of people around the world wait for events like Black Friday to go shopping. They feel excited as they plan their purchases in advance and believe they are making smart choices. But are they really saving money, or are they falling for a set of very clever tricks?',
              'كل عام ينتظر ملايين الناس حول العالم مناسبات مثل الجمعة السوداء للتسوق. يشعرون بالحماس وهم يخططون لمشترياتهم مسبقًا ويعتقدون أنهم يتخذون قرارات ذكية. لكن هل يوفرون المال فعلًا، أم أنهم يقعون ضحية مجموعة من الحيل الذكية جدًا؟'),
            p('One of the most common tricks is called loss aversion. Imagine a jacket that costs 400 Egyptian pounds. You do not really need it. Then a sign appears: ‘Was 800 LE, Now 400 LE, Save 50%!’ Suddenly, the jacket feels much more attractive. Your brain tells you, ‘If I don’t buy it, I will lose the chance to save 400 pounds.’ Of course, you have not lost anything, but that is how our brains work. Not buying something feels like a loss.',
              'من أشهر الحيل ما يسمى "النفور من الخسارة". تخيّل جاكيت سعره 400 جنيه ولا تحتاجه فعلًا، ثم تظهر لافتة: "كان 800 جنيه، الآن 400، وفّر 50%!" فجأة يصبح الجاكيت أكثر جاذبية بكثير، ويقول لك مخك: "إن لم أشتره سأخسر فرصة توفير 400 جنيه." بالطبع أنت لم تخسر شيئًا، لكن هكذا تعمل أدمغتنا: عدم الشراء يبدو كخسارة.'),
            p('Sale events also use other tricks. Phrases like ‘Only 3 left in stock!’ create a feeling of urgency. You feel that you must decide immediately or you will miss the chance. When you see many other people buying something, you think it must be a good idea. And countdown clocks on websites force you to decide quickly, before you have time to think carefully. All three tricks work together to push you towards buying.',
              'وتستخدم التخفيضات حيلًا أخرى؛ فعبارات مثل "متبقٍ 3 قطع فقط!" تخلق شعورًا بالاستعجال، فتشعر أن عليك القرار فورًا وإلا فاتتك الفرصة. وعندما ترى كثيرين يشترون شيئًا تظن أنه فكرة جيدة. وساعات العد التنازلي على المواقع تجبرك على القرار بسرعة قبل أن يتاح لك وقت للتفكير. والحيل الثلاث تعمل معًا لتدفعك نحو الشراء.'),
            p('Research has found something surprising: people who shop during sales actually spend more money overall than people who do not. They feel they have saved money, but in fact they have spent more. The sale is not designed to save you money. It is designed to make you spend more and feel happy about it.',
              'وقد وجدت الأبحاث شيئًا مفاجئًا: الأشخاص الذين يتسوقون في التخفيضات ينفقون إجمالًا أكثر ممن لا يفعلون. يشعرون أنهم وفروا، لكنهم في الحقيقة أنفقوا أكثر. فالتخفيضات ليست مصممة لتوفير مالك، بل لتجعلك تنفق أكثر وتشعر بالسعادة لذلك.'),
          ],
        },
        {
          type: 'qa', title: 'Questions inside the text', items: [
            { q: 'The word “falling for” in the text is closest in meaning to:', qAr: 'كلمة falling for أقرب معنى لـ:', opts: ['avoiding', 'being tricked by', 'understanding', 'comparing'], ans: 1, a: 'b. being tricked by', aAr: 'يقع ضحية / يُخدع بـ.' },
            q('Identify', 'What happens to the jacket price in the example?', 'ماذا يحدث لسعر الجاكيت؟', 'The sign says it was 800 LE and is now 400 LE, a 50% discount, which makes it feel much more attractive even though you do not need it.', 'اللافتة تقول كان 800 والآن 400 (خصم 50%)، فيبدو أكثر جاذبية رغم أنك لا تحتاجه.'),
            q('Identify', 'Name two tricks used in sales.', 'اذكر حيلتين.', 'Loss aversion and urgency phrases such as “Only 3 left in stock!” (also social proof and countdown clocks).', 'النفور من الخسارة، وعبارات الاستعجال مثل "متبقٍ 3 فقط" (وأيضًا رؤية الآخرين يشترون وساعات العد التنازلي).'),
            q('Evaluate', 'Do you think people really save money during sales? Why or why not?', 'هل يوفر الناس فعلًا في التخفيضات؟', 'Not usually. Research shows that people who shop during sales spend more money overall, because they buy things they do not need just because they look cheaper.', 'غالبًا لا؛ الأبحاث تُظهر أنهم ينفقون أكثر إجمالًا لأنهم يشترون ما لا يحتاجونه لمجرد أنه يبدو أرخص.'),
          ],
        },
        {
          type: 'qa', title: 'Comprehension Check & JRE', items: [
            q('Explain', 'What are three tricks the article describes? Explain each one briefly using your own words.', 'ما الحيل الثلاث؟ اشرح كل واحدة.', '1) Loss aversion: a big discount makes us feel that not buying is losing money. 2) Urgency: messages like “Only 3 left” make us decide quickly. 3) Social proof/countdown: seeing others buy, and timers on websites, push us to buy before thinking.', '1) النفور من الخسارة: الخصم الكبير يجعل عدم الشراء يبدو خسارة. 2) الاستعجال: "متبقٍ 3 فقط" تجعلنا نقرر بسرعة. 3) تقليد الآخرين والعد التنازلي يدفعاننا للشراء قبل التفكير.'),
            q('Analyze', 'What does the research show about how much money sale shoppers really spend?', 'ماذا تُظهر الأبحاث عن إنفاق متسوقي التخفيضات؟', 'They actually spend more money overall than people who do not shop during sales, even though they feel they have saved.', 'ينفقون أكثر إجمالًا ممن لا يتسوقون في التخفيضات رغم شعورهم بالتوفير.'),
            q('Analyze', 'What is the writer’s main argument about the purpose of a sale?', 'ما الحجة الرئيسية للكاتب عن هدف التخفيضات؟', 'A sale is not designed to save you money; it is designed to make you spend more and feel happy about it.', 'التخفيضات ليست لتوفير مالك بل لجعلك تنفق أكثر وتشعر بالسعادة.'),
            q('Evaluate', 'Do you think sale events help consumers save money or encourage unnecessary spending? Use evidence from the article.', 'هل التخفيضات توفر أم تشجع الإنفاق غير الضروري؟', 'They mainly encourage unnecessary spending. The jacket example shows that we buy things we “do not really need”, and research shows sale shoppers spend more overall.', 'تشجع الإنفاق غير الضروري أساسًا؛ مثال الجاكيت يوضح أننا نشتري ما "لا نحتاجه فعلًا"، والأبحاث تُظهر أننا ننفق أكثر.'),
            q('JRE', 'Can sales events really help people save money? Justify your answer with reasons and evidence from the text.', 'هل تساعد التخفيضات على التوفير؟', 'Only if people buy things they had already planned to buy. In most cases, they do not, because tricks like loss aversion and countdown clocks make people buy unplanned items, and research shows that sale shoppers spend more overall.', 'فقط إذا اشترى الناس ما خططوا له مسبقًا، وهذا نادر لأن الحيل تجعلهم يشترون أشياء غير مخططة، والأبحاث تُظهر أنهم ينفقون أكثر.'),
            q('JRE', 'To what extent are sale shoppers responsible for their own overspending? Use evidence from the text.', 'إلى أي مدى المتسوقون مسؤولون عن إنفاقهم الزائد؟', 'Partly. Shoppers make the final decision, but companies use clever tricks designed to push them “towards buying” before they have time to think, so shops share the responsibility.', 'جزئيًا؛ المتسوق يتخذ القرار الأخير، لكن الشركات تستخدم حيلًا مصممة لدفعه للشراء قبل التفكير، فالمحلات تشاركه المسؤولية.'),
          ],
        },
        {
          type: 'tfng', items: [
            tf('In the example, the jacket’s original price was 800 LE.', 'في المثال كان السعر الأصلي للجاكيت 800 جنيه.', 'T', 'The sign says: ‘Was 800 LE, Now 400 LE’.', 'اللافتة: كان 800 والآن 400.'),
            tf('Loss aversion makes people slow down and think more carefully before buying.', 'النفور من الخسارة يجعل الناس يتمهلون ويفكرون.', 'F', 'It makes not buying feel like a loss, so people buy quickly.', 'يجعل عدم الشراء يبدو خسارة فيشترون بسرعة.'),
            tf('Seeing others buying something makes us think the product must be good.', 'رؤية الآخرين يشترون تجعلنا نظن أن المنتج جيد.', 'T', '“When you see many other people buying something, you think it must be a good idea.”', 'مذكورة نصًا.'),
            tf('Research shows that sale shoppers always spend less than regular shoppers.', 'الأبحاث تُظهر أن متسوقي التخفيضات ينفقون أقل دائمًا.', 'F', 'They “actually spend more money overall”.', 'ينفقون أكثر إجمالًا.'),
            tf('The article says that countdown clocks were banned in some countries.', 'يقول المقال إن ساعات العد التنازلي مُنعت في بعض الدول.', 'NG', 'The article mentions countdown clocks but says nothing about banning them.', 'المقال يذكرها لكن لا يذكر منعها.'),
          ],
        },
        {
          type: 'vocab', key: '1-e  2-b  3-f  4-c  5-a  6-d', items: [
            v('purchase', 'يشتري / شراء', 'to buy something'),
            v('fall for', 'ينخدع بـ', 'to be tricked into believing something'),
            v('loss aversion', 'النفور من الخسارة', 'avoiding loss more than gaining'),
            v('urgency', 'استعجال / إلحاح', 'a feeling that something must be done quickly'),
            v('countdown', 'عدّ تنازلي', 'a timer showing how much time is left'),
            v('trick', 'خدعة / حيلة', 'something done to deceive people'),
            v('impulse buying', 'الشراء الاندفاعي', 'buying something suddenly without planning'),
            v('overspend', 'ينفق أكثر من اللازم', 'to spend more money than you planned or can afford'),
          ],
        },
        {
          type: 'qa', title: 'Reflect and discuss in small groups', items: [
            q('Discuss', 'Why do you think people get so excited about sales like Black Friday?', 'لماذا يتحمس الناس للتخفيضات؟', 'Because they love the feeling of getting a bargain, sales are advertised everywhere for weeks, and seeing big discounts gives a feeling of winning.', 'لأنهم يحبون إحساس "اللقطة"، والتخفيضات يُعلن عنها في كل مكان لأسابيع، والخصومات الكبيرة تعطي إحساسًا بالفوز.'),
            q('Discuss', 'What if sales events didn’t exist? How would people’s shopping habits change?', 'لو لم توجد التخفيضات كيف ستتغير عادات الشراء؟', 'People would probably buy only when they need something, compare prices more calmly and spend less overall.', 'غالبًا سيشترون عند الحاجة فقط ويقارنون الأسعار بهدوء وينفقون أقل.'),
            q('Discuss', 'How might Egyptian culture influence attitudes towards sales differently from other cultures?', 'كيف تؤثر الثقافة المصرية على الموقف من التخفيضات؟', 'Egyptians are used to bargaining in markets and look for good value, so they may be more careful. Also, big shopping seasons in Egypt are linked to Ramadan, Eid and back-to-school rather than Black Friday.', 'المصريون معتادون على الفصال ويبحثون عن القيمة فقد يكونون أكثر حذرًا، كما أن مواسم الشراء الكبرى مرتبطة برمضان والعيد والمدارس أكثر من الجمعة السوداء.'),
          ],
        },
        { type: 'grammar', ref: 'presentperfect' },
        {
          type: 'table', title: 'Grammar in Context A – Present perfect verbs in the reading text', head: ['Present perfect verb', 'Time Relationship'],
          rows: [
            ['has found (Research has found something surprising)', 'a completed action with a present result'],
            ['have not lost (you have not lost anything)', 'a result now: nothing is missing at this moment'],
            ['have saved (They feel they have saved money)', 'a past action that the shoppers feel is important now'],
            ['have spent (in fact they have spent more)', 'a completed action with a present result (less money now)'],
          ],
        },
        {
          type: 'qa', title: 'Grammar in Context B & C', items: [
            q('Complete', 'B1. Researchers …… (find) that bread waste is very high in Egyptian cities.', '', 'have found', 'نتيجة لها أثر الآن.'),
            q('Complete', 'B2. The company …… (not / introduce) the new system yet.', '', 'has not (hasn’t) introduced', 'yet مع النفي.'),
            q('Complete', 'B3. Some schools in Cairo …… (already / start) teaching food education.', '', 'have already started', 'already بين have والتصريف الثالث.'),
            q('Complete', 'B4. Food waste …… (become) a bigger problem since 2000.', '', 'has become', 'since + نقطة زمنية.'),
            { q: 'C1. Choose the correct sentence:', qAr: 'اختر الجملة الصحيحة', opts: ['She has bought a jacket during the sale.', 'She have bought a jacket during the sale.', 'She has buy a jacket during the sale.', 'She has buyed a jacket during the sale.'], ans: 0, a: 'a. She has bought a jacket during the sale.', aAr: 'has + bought (التصريف الثالث لـ buy).' },
            { q: 'C2. Choose the correct sentence:', qAr: 'اختر الجملة الصحيحة', opts: ['You have ever fallen for a loss aversion trick?', 'Have you ever fall for a loss aversion trick?', 'Did you ever have fallen for a loss aversion trick?', 'Have you ever fallen for a loss aversion trick?'], ans: 3, a: 'd. Have you ever fallen for a loss aversion trick?', aAr: 'السؤال: Have + فاعل + ever + p.p.' },
            { q: 'C3. Choose the correct sentence:', qAr: 'اختر الجملة الصحيحة', opts: ['Shops have use countdown clocks for years.', 'Shops have used countdown clocks for years.', 'Shops has used countdown clocks for years.', 'Shops have using countdown clocks for years.'], ans: 1, a: 'b. Shops have used countdown clocks for years.', aAr: 'Shops جمع ← have + used.' },
            q('Write', 'Write (5) sentences about sales culture using the present perfect tense.', 'اكتب 5 جمل عن ثقافة التخفيضات بالمضارع التام.', '1) Black Friday has become very popular in Egypt.\n2) Many shoppers have bought things they did not need.\n3) I have never fallen for a countdown clock.\n4) Online shops have used urgency tricks for years.\n5) My family hasn’t paid off last year’s sale purchases yet.', '1) أصبحت الجمعة السوداء شائعة في مصر. 2) اشترى كثيرون أشياء لم يحتاجوها. 3) لم أنخدع أبدًا بساعة عد تنازلي. 4) تستخدم المتاجر الإلكترونية حيل الاستعجال منذ سنوات. 5) لم تسدد أسرتي بعد ثمن مشتريات تخفيضات العام الماضي.'),
          ],
        },
        {
          type: 'writing', title: 'Presentation Task – “Black Friday does more harm than good” (argue FOR)', task: 'Choose your two strongest points, acknowledge the other side with a concession, then end with a strong conclusion.', taskAr: 'اختر أقوى نقطتين، واعترف بالرأي الآخر، واختم بقوة.',
          model: 'Good morning. Our group believes that Black Friday does more harm than good.\nFirst, it encourages impulse buying. Signs such as “Only 3 left!” and countdown clocks push people to buy before they think, and research shows that sale shoppers actually spend more overall.\nSecond, it creates financial pressure. Many families buy things on credit and spend more than they can afford, which leaves them worried for months.\nAdmittedly, Black Friday can help people buy things they really need at a lower price. However, for most shoppers, the money they waste is far greater than the money they save.\nIn conclusion, Black Friday is not designed to save us money — it is designed to make us spend more and feel happy about it. Thank you.',
          modelAr: 'صباح الخير. يرى فريقنا أن الجمعة السوداء تضر أكثر مما تفيد. أولًا، تشجع الشراء الاندفاعي؛ فلافتات "متبقٍ 3 فقط" وساعات العد التنازلي تدفع الناس للشراء قبل التفكير، والأبحاث تُظهر أنهم ينفقون أكثر. ثانيًا، تخلق ضغطًا ماليًا؛ فكثير من الأسر تشتري بالتقسيط وتنفق فوق قدرتها. صحيح أنها قد تساعد على شراء ما نحتاجه فعلًا بسعر أقل، لكن المال المهدر أكبر بكثير من المُوفَّر. في الختام، الجمعة السوداء ليست مصممة لتوفير أموالنا بل لنُنفق أكثر ونشعر بالسعادة. شكرًا.',
        },
        {
          type: 'tip', items: [
            'Present perfect = have/has + p.p. مع: just – already – yet – ever – never – since – for.',
            'since + نقطة زمنية (since 2000) | for + مدة (for many years). yet في النفي والسؤال وتيجي آخر الجملة.',
            'لو في وقت محدد في الماضي (yesterday – last year – in 2020) نستخدم Past simple مش present perfect.',
          ],
        },
      ],
    },

    /* ======================= 4.5 ======================= */
    {
      id: '4.5', section: 'Summative Assessment', title: 'Summative Assessment', titleAr: 'التقييم الختامي للوحدة الرابعة',
      blocks: [
        {
          type: 'list', title: 'Writing Frame', items: [
            p('The issue of …… is something that affects many young people today. In this article, I will argue that ……', 'قضية …… تؤثر على كثير من الشباب اليوم. سأوضح في هذا المقال أن ……'),
            p('Although ……, it is also important to consider that …… As a result, ……', 'رغم أن …… من المهم أيضًا مراعاة أن …… ونتيجة لذلك ……'),
            p('Furthermore, ……, this shows that ……', 'علاوة على ذلك …… وهذا يوضح أن ……'),
            p('On the other hand, some people argue that …… However, ……', 'من ناحية أخرى يرى البعض أن …… لكن ……'),
            p('In conclusion, ……', 'في الختام ……'),
          ],
        },
        {
          type: 'writing', title: 'A. ‘Modern consumption — buying, wasting, shopping during sales and using screens — is making people less happy, not more.’ How much do you agree?', task: 'Write an opinion article of (150 – 180) words.', taskAr: 'الاستهلاك الحديث يجعل الناس أقل سعادة لا أكثر. إلى أي مدى توافق؟', words: true,
          model: 'More Stuff, Less Joy\nThe issue of modern consumption is something that affects many young people today. In this article, I will argue that the way we consume is making us less happy, not more.\nAlthough buying something new gives us a quick feeling of pleasure, it is also important to consider that this feeling disappears very fast. Brands sell us the feeling of belonging, and sales make us spend more than we planned. As a result, many people feel stressed about money and still want more.\nFurthermore, we waste huge amounts of food and spend hours scrolling apps that are designed to keep us online. By 17, the average teenager has spent more time on social media than in school; this shows that our time and attention are being consumed too.\nOn the other hand, some people argue that technology and shopping make life easier and more enjoyable. However, comfort is not the same as happiness.\nIn conclusion, I largely agree with the statement. Real happiness comes from mindful choices, not from buying more.',
          modelAr: 'أشياء أكثر وسعادة أقل. سأوضح أن طريقة استهلاكنا تجعلنا أقل سعادة. رغم أن شراء شيء جديد يمنح متعة سريعة، فهذه المتعة تختفي بسرعة؛ فالماركات تبيعنا الشعور بالانتماء والتخفيضات تجعلنا ننفق أكثر مما خططنا، فيشعر كثيرون بضغط مالي ويريدون المزيد. علاوة على ذلك، نهدر كميات ضخمة من الطعام ونقضي ساعات في تطبيقات مصممة لإبقائنا؛ فبحلول 17 سنة يكون المراهق قضى على السوشيال ميديا وقتًا أكثر من المدرسة، أي أن وقتنا وانتباهنا يُستهلكان أيضًا. ويرى البعض أن التكنولوجيا والتسوق يجعلان الحياة أسهل وأمتع، لكن الراحة ليست هي السعادة. في الختام، أوافق إلى حد كبير؛ السعادة الحقيقية تأتي من الاختيارات الواعية لا من شراء المزيد.',
        },
        {
          type: 'writing', title: 'B. Which of the four topics in this unit — brand culture, food waste, sale events, or digital consumption — is the biggest challenge for young people today? Argue your case.', task: 'Write an opinion article of (150 – 180) words.', taskAr: 'أي موضوعات الوحدة الأربعة هو التحدي الأكبر للشباب اليوم؟', words: true,
          model: 'Our Attention Is the New Product\nThe issue of consumption is something that affects many young people today. In this article, I will argue that digital consumption is the biggest challenge of all.\nAlthough brand culture, food waste and sale events are serious problems, it is also important to consider that digital consumption is part of every hour of our day. Apps use infinite scroll and autoplay, which were not created by accident, to keep us online. As a result, our time, sleep and concentration suffer.\nFurthermore, digital consumption makes the other problems worse. Adverts for brands and countdown sales reach us through our phones, and research shows that even an unopened notification makes it harder to focus. This shows that the phone is the gateway to almost every kind of overconsumption.\nOn the other hand, some people argue that food waste is more serious because it harms the planet. However, young people have far more control over food than over the powerful apps designed to capture them.\nIn conclusion, if we learn to protect our attention, we will make better choices in every other area.',
          modelAr: 'انتباهنا هو المنتج الجديد. سأوضح أن الاستهلاك الرقمي هو التحدي الأكبر. رغم خطورة ثقافة الماركات والهدر والتخفيضات، فإن الاستهلاك الرقمي حاضر في كل ساعة من يومنا؛ فالتطبيقات تستخدم التمرير والتشغيل التلقائي – غير المصنوعين صدفة – لإبقائنا، فيتأثر وقتنا ونومنا وتركيزنا. علاوة على ذلك، يزيد الاستهلاك الرقمي المشكلات الأخرى سوءًا؛ فإعلانات الماركات والتخفيضات تصلنا عبر الموبايل، وحتى الإشعار غير المفتوح يصعّب التركيز، أي أن الموبايل بوابة لكل أنواع الاستهلاك الزائد. ويرى البعض أن الهدر أخطر لأنه يضر الكوكب، لكن الشباب يتحكمون في طعامهم أكثر من تحكمهم في تطبيقات قوية مصممة لاصطيادهم. في الختام، إذا تعلمنا حماية انتباهنا سنتخذ قرارات أفضل في كل المجالات.',
        },
      ],
    },
  ],
}
