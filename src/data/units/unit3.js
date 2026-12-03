import { p, q, tf, v, LISTEN_NOTE } from './h.js'

export const unit3 = {
  id: 3,
  concept: 'Identity',
  title: 'Echoes of the Past',
  titleAr: 'أصداء الماضي',
  color: '#b5838d',
  overview: [
    {
      type: 'text', title: 'Unit Overview', titleAr: 'نظرة عامة على الوحدة', numbered: false, paras: [
        p('This unit explores the concept of identity through how memory and history are created, kept, and sometimes debated in Egypt and the wider world. You will study how places hold shared memories, how museums tell historical stories, and how digital platforms are changing the way historical events are recorded and shared.',
          'تستكشف هذه الوحدة مفهوم الهوية من خلال الطريقة التي تُصنع بها الذاكرة والتاريخ وتُحفظ وأحيانًا يُختلف حولها في مصر والعالم. ستدرس كيف تحمل الأماكن ذكريات مشتركة، وكيف تحكي المتاحف قصصًا تاريخية، وكيف تغيّر المنصات الرقمية طريقة تسجيل الأحداث التاريخية ومشاركتها.'),
      ],
    },
    {
      type: 'list', title: 'Language – You will:', titleAr: 'لغة الوحدة', items: [
        p('use prepositional phrases of place and time accurately.', 'استخدام عبارات حروف الجر للمكان والزمان بدقة.'),
        p('use concession clauses to demonstrate counter-arguments.', 'استخدام جمل الاعتراف/التنازل لعرض الرأي المعارض.'),
        p('write a discursive paragraph and a personal landmark analysis.', 'كتابة فقرة نقاشية وتحليل شخصي لمعلم أثري.'),
        p('construct structured arguments using the JRE framework.', 'بناء حجج منظمة باستخدام JRE.'),
      ],
    },
    {
      type: 'table', title: 'Timeline: Key Milestones in Egyptian Memory', head: ['Date', 'Key Milestones'],
      rows: [
        ['3100 BC', 'King Narmer united Upper & Lower Egypt — the first hieroglyphic records were created'],
        ['332 BC', 'Alexander the Great founded Alexandria'],
        ['1822 AD', 'Champollion deciphered the Rosetta Stone — ancient Egyptian writing was finally understood'],
        ['1858 AD', 'The Egyptian Museum was founded in Cairo (initially opened to the public in 1902)'],
        ['2025 AD', 'Grand Egyptian Museum (GEM) opened to the public on 4 November 2025'],
      ],
    },
    {
      type: 'qa', title: 'Inquiry Question: How do the places, institutions, and digital platforms we use to preserve the past shape the stories we tell?', items: [
        q('Evaluate', 'Which event on the timeline do you think has had the greatest impact on how Egypt is remembered today? Explain your reasoning.', 'أي حدث في الخط الزمني له التأثير الأكبر على طريقة تذكّر مصر اليوم؟',
          'I think Champollion deciphering the Rosetta Stone in 1822 had the greatest impact, because once hieroglyphs could be read, the inscriptions on temples and tombs told us the real history of ancient Egypt in its own words.',
          'أعتقد أن فك شامبليون لحجر رشيد عام 1822 له التأثير الأكبر، لأنه بعد قراءة الهيروغليفية أصبحت النقوش على المعابد والمقابر تحكي التاريخ الحقيقي لمصر القديمة بلغتها.'),
        q('Explain', 'Why might some historical events be remembered more clearly than others?', 'لماذا تُتذكر بعض الأحداث التاريخية بوضوح أكثر من غيرها؟',
          'Because they left more written records, monuments or objects, because they are taught more in schools and shown in museums, or because they are connected to national pride.',
          'لأنها تركت سجلات مكتوبة أو آثارًا أو قطعًا أكثر، أو لأنها تُدرَّس أكثر في المدارس وتُعرض في المتاحف، أو لارتباطها بالفخر الوطني.'),
        q('Analyze', 'How do you think digital platforms are changing the way your generation understands Egyptian history?', 'كيف تغيّر المنصات الرقمية فهم جيلك لتاريخ مصر؟',
          'They make history fast and visual: discoveries are shared immediately and short videos reach millions. However, they also spread myths and false claims, so young people need media literacy to check what they see.',
          'تجعل التاريخ سريعًا ومرئيًا؛ الاكتشافات تُنشر فورًا والفيديوهات القصيرة تصل لملايين، لكنها تنشر أيضًا خرافات وادعاءات كاذبة، فيحتاج الشباب للوعي الإعلامي للتحقق مما يرونه.'),
      ],
    },
  ],
  lessons: [
    /* ======================= 3.1 ======================= */
    {
      id: '3.1', section: 'Section A: Historical Landscape', title: 'Sites of Memory', titleAr: 'مواقع الذاكرة',
      blocks: [
        {
          type: 'text', title: 'Why historical sites still matter.', titleAr: 'لماذا ما زالت المواقع التاريخية مهمة', numbered: false, paras: [
            p('Ancient monuments and historical sites play an important role in preserving the identity and heritage of nations. They reflect the achievements of past civilizations and help people understand their history more deeply. Exploring these landmarks allows visitors to connect with the past, appreciate cultural values, and learn important lessons that continue to influence society and future generations.',
              'تلعب الآثار القديمة والمواقع التاريخية دورًا مهمًا في الحفاظ على هوية الأمم وتراثها؛ فهي تعكس إنجازات الحضارات السابقة وتساعد الناس على فهم تاريخهم بعمق. واستكشاف هذه المعالم يسمح للزوار بالتواصل مع الماضي وتقدير القيم الثقافية وتعلّم دروس مهمة ما زالت تؤثر على المجتمع والأجيال القادمة.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion in groups of four', items: [
            q('Explain', 'What makes a place a “site of memory”? How is it different from an ordinary historical building?', 'ما الذي يجعل المكان "موقع ذاكرة"؟ وكيف يختلف عن مبنى تاريخي عادي؟',
              'A place becomes a site of memory when people connect it with important events, experiences or individuals and use it to remember who they are. An ordinary historical building is simply old, while a site of memory carries shared meaning and identity for a community.',
              'يصبح المكان موقع ذاكرة عندما يربطه الناس بأحداث أو تجارب أو أشخاص مهمين ويستخدمونه لتذكّر هويتهم. أما المبنى التاريخي العادي فهو قديم فقط، بينما يحمل موقع الذاكرة معنى وهوية مشتركة للمجتمع.'),
            q('Explain', 'Which historical sites in Egypt do you know or have you visited? What feelings or ideas do they bring to mind?', 'ما المواقع التاريخية التي تعرفها أو زرتها؟ وما المشاعر التي تثيرها؟',
              'I have visited the Pyramids of Giza and the Citadel of Salah El-Din. They make me feel proud of my country and amazed at what people achieved thousands of years ago.',
              'زرت أهرامات الجيزة وقلعة صلاح الدين، وهي تشعرني بالفخر ببلدي والانبهار بما حققه الناس منذ آلاف السنين.'),
            q('Analyze', 'Why do governments spend money on preserving old monuments?', 'لماذا تنفق الحكومات المال على حفظ الآثار؟',
              'To protect national identity and heritage for future generations, to educate people about their history, and to attract tourists, which supports the economy.',
              'لحماية الهوية الوطنية والتراث للأجيال القادمة، ولتعليم الناس تاريخهم، ولجذب السياح مما يدعم الاقتصاد.'),
            q('Evaluate', 'Who benefits from preserving old monuments and who might lose out?', 'من يستفيد من حفظ الآثار ومن قد يخسر؟',
              'Citizens, students, researchers and the tourism sector benefit. However, people living near sites may lose out if they are moved from their homes, and some public money is not spent on other needs such as health or housing.',
              'يستفيد المواطنون والطلاب والباحثون وقطاع السياحة، لكن قد يخسر السكان القريبون من المواقع إذا نُقلوا من بيوتهم، كما أن بعض المال العام لا يُنفق على احتياجات أخرى كالصحة والإسكان.'),
          ],
        },
        {
          type: 'listening', title: 'Listening – Personal Landmark Analysis: “The Stones That Remember: A Walk Through Karnak”', note: LISTEN_NOTE, groups: [
            {
              title: 'Before listening', items: [
                { q: 'What do you think the speaker meant by the title “The Stones That Remember”? Write one prediction.', qAr: 'ماذا تتوقع أن يقصد المتحدث بعنوان "الحجارة التي تتذكر"؟', a: 'Prediction: the stones of Karnak “remember” because the carvings and inscriptions on them have kept the history, beliefs and achievements of ancient Egyptians for thousands of years.', aAr: 'التوقع: حجارة الكرنك "تتذكر" لأن النقوش عليها حفظت تاريخ المصريين القدماء ومعتقداتهم وإنجازاتهم لآلاف السنين.' },
              ],
            },
            {
              title: 'Listen, then answer these questions.', items: [
                { tag: 'Identify', q: 'Where is the speaker standing at the beginning of the recording?', qAr: 'أين يقف المتحدث في بداية التسجيل؟', a: 'At the entrance to the Karnak Temple complex in Luxor.', aAr: 'عند مدخل مجمع معابد الكرنك في الأقصر.' },
                { tag: 'Identify', q: 'Over how many years was Karnak Temple built?', qAr: 'على مدى كم سنة بُني معبد الكرنك؟', a: 'Over more than two thousand years (from the reign of Senusret in the Middle Kingdom to the Ptolemaic era).', aAr: 'على مدار أكثر من ألفي عام (من عهد سنوسرت في الدولة الوسطى حتى العصر البطلمي).' },
                { tag: 'Identify', q: 'What does the speaker find most significant?', qAr: 'ما أكثر ما يراه المتحدث مهمًا؟', a: 'Not what has survived, but the question the site invites Egyptians to ask today: how a site of memory that belongs to everyone should be understood, and whose voices should shape the way it is told.', aAr: 'ليس ما بقي، بل السؤال الذي يدعو المكان المصريين لطرحه اليوم: كيف يُفهم مكان الذاكرة الذي يملكه الجميع، ومن الذين يجب أن تشكّل أصواتهم طريقة روايته.' },
              ],
            },
            {
              title: 'Listen again, complete the statements below.', items: [
                { q: '1. The Hypostyle Hall contains …… massive columns.', qAr: 'بهو الأعمدة يحتوي على …… عمودًا ضخمًا.', a: '134', aAr: '134 عمودًا ضخمًا.' },
                { q: '2. The columns were designed to communicate that the pharaoh was the gods’ …… on earth.', qAr: 'صُممت الأعمدة لتوضح أن الفرعون هو …… الآلهة على الأرض.', a: 'representative', aAr: 'ممثل الآلهة على الأرض.' },
                { q: '3. The speaker says history is not only observed, but also …… and carried forward.', qAr: 'يقول المتحدث إن التاريخ لا يُشاهد فقط بل …… ويُنقل للأمام.', a: 'interpreted', aAr: 'يُفسَّر (something we interpret and carry forward).' },
                { q: '4. The speaker believes that every Egyptian student should feel encouraged to …… these questions.', qAr: 'يرى المتحدث أن كل طالب مصري يجب أن يُشجَّع على …… هذه الأسئلة.', a: 'explore', aAr: 'استكشاف.' },
              ],
            },
            {
              title: 'Listen a third time. Answer in full sentences.', items: [
                { tag: 'Explain', q: 'Why does the speaker contrast “silence” with “size” at the beginning of the recording? What effect does this create?', qAr: 'لماذا يقارن المتحدث بين "الصمت" و"الحجم" في البداية؟ وما التأثير؟', a: 'He expected to be impressed by Karnak’s enormous size, but he was struck by its silence instead. This contrast surprises the listener and creates a calm, almost spiritual atmosphere, making us feel “as if time has not moved at all”.', aAr: 'كان متوقعًا أن يبهره حجم الكرنك الضخم، لكن الذي أبهره هو صمته. هذا التضاد يفاجئ المستمع ويخلق جوًا هادئًا شبه روحاني، فنشعر "وكأن الزمن لم يتحرك".' },
                { tag: 'Analyze', q: 'The speaker says Karnak is “a landscape of accumulated memory.” What does this phrase mean? Give evidence from the recording.', qAr: 'ماذا تعني عبارة "منظر من الذاكرة المتراكمة"؟', a: 'It means that Karnak was not built at one time; it was built over more than two thousand years and “each pharaoh added, changed, or inscribed something, leaving layers of devotion and ambition encoded in stone”. It is “the longest continuous building project in human history”.', aAr: 'تعني أن الكرنك لم يُبنَ مرة واحدة؛ بل بُني على مدار أكثر من ألفي عام، وكل فرعون أضاف أو غيّر أو نقش شيئًا تاركًا طبقات من التعبد والطموح محفورة في الحجر، فهو أطول مشروع بناء متواصل في تاريخ البشرية.' },
                { tag: 'Evaluate', q: 'Why does the speaker say the Hypostyle Hall was designed “not simply to impress”? What was its real purpose?', qAr: 'لماذا يقول إن بهو الأعمدة لم يُصمم "لمجرد الإبهار"؟ وما هدفه الحقيقي؟', a: 'Because it was “designed not simply to impress, but to communicate”. Its real purpose was to show that the space belonged to the gods and that the pharaoh was their representative on earth.', aAr: 'هدفه الحقيقي نقل رسالة القوة والعقيدة: الأعمدة الضخمة والنقوش أظهرت أن الفرعون ممثل الآلهة على الأرض.' },
              ],
            },
          ],
        },
        {
          type: 'tfng', note: 'العبارتان 1 و2 محلولتان في الكتاب كمثال.', items: [
            tf('The speaker visited Karnak Temple in the early morning.', 'زار المتحدث معبد الكرنك في الصباح الباكر.', 'T', 'The recording says: “In the early morning, before the tour groups arrive…”.', 'التسجيل يقول: في الصباح الباكر قبل وصول المجموعات السياحية.'),
            tf('The speaker visited Karnak to avoid the crowds.', 'زار المتحدث الكرنك لتجنب الزحام.', 'NG', 'The recording says he visited “before the tour groups arrive”, but does NOT say why. To mark it True, it would need to say: “I visited early to avoid the crowds.”', 'التسجيل يذكر الوقت لكن لا يذكر السبب. لتكون True يجب أن يقول: زرت مبكرًا لأتجنب الزحام.'),
            { s: 'The avenue of ram-headed sphinxes is made of sandstone.', sAr: 'طريق الكباش مصنوع من الحجر الرملي.', a: 'T', j: 'The recording says: “each one carved from sandstone that was already ancient when Cleopatra walked beside it.”', jAr: 'التسجيل: كل كبش منحوت من حجر رملي كان قديمًا بالفعل عندما مشت كليوباترا بجواره.' },
            tf('The Hypostyle Hall contains 134 columns.', 'بهو الأعمدة يحتوي على 134 عمودًا.', 'T', 'The Hypostyle Hall contains 134 massive columns.', 'بهو الأعمدة فيه 134 عمودًا ضخمًا.'),
            tf('The speaker gives a clear and final answer to the questions asked.', 'يقدم المتحدث إجابة واضحة ونهائية للأسئلة المطروحة.', 'F', 'The speaker leaves the questions open (“whose voices should shape the way it is told?”) and says every Egyptian student should feel encouraged to explore them.', 'المتحدث يترك الأسئلة مفتوحة ويشجع كل طالب مصري على التفكير فيها.'),
          ],
        },
        {
          type: 'qa', title: 'JRE – Read the two views, then decide which one you agree with', titleAr: 'رأيان: الكرنك مليء بذاكرة الماضي / الكرنك ليس عن الماضي فقط – يبقى "حيًا" عندما يعطيه كل جيل معنى جديدًا', items: [
            q('JRE', 'Do you agree that Karnak represents continuity in Egyptian history? Give evidence for your answer.', 'هل توافق أن الكرنك يمثل الاستمرارية في التاريخ المصري؟',
              'Yes. Karnak was built and changed over about two thousand years, with many pharaohs adding to it, so it connects many periods of Egyptian history in one place. Today it is still visited and studied, which continues that story.',
              'نعم. بُني الكرنك وتغيّر على مدار نحو ألفي عام وأضاف إليه فراعنة كثيرون، فهو يربط عصورًا عديدة في مكان واحد، وما زال يُزار ويُدرس اليوم فتستمر قصته.'),
            q('JRE', 'To what extent do the massive columns and hieroglyphics help communicate the power and beliefs of ancient Egyptian civilization?', 'إلى أي مدى تساعد الأعمدة الضخمة والهيروغليفية في نقل قوة ومعتقدات الحضارة المصرية؟',
              'To a great extent. The 134 massive columns of the Hypostyle Hall make visitors feel small and impressed, showing the power of the pharaoh, while the inscribed hieroglyphics record religious devotion and present the pharaoh as the gods’ representative on earth.',
              'إلى حد كبير. الأعمدة الضخمة الـ134 تجعل الزائر يشعر بالصغر والانبهار فتُظهر قوة الفرعون، والنقوش الهيروغليفية تسجل التعبد وتقدم الفرعون كممثل للآلهة على الأرض.'),
            q('JRE', 'Which view do you agree with: “Karnak is full of memories from the past” or “Karnak stays alive when each new generation gives it a new meaning”?', 'أي الرأيين توافق عليه؟',
              'I agree more with the second view. Although Karnak is full of memories, a historical place stays meaningful only when people today visit it, ask questions such as “Whose voices should shape its story?” and connect it to their own identity.',
              'أتفق أكثر مع الرأي الثاني. ورغم أن الكرنك مليء بالذكريات، فإن المكان التاريخي يبقى ذا معنى فقط عندما يزوره الناس اليوم ويطرحون أسئلة مثل "أصوات من يجب أن تشكّل قصته؟" ويربطونه بهويتهم.'),
          ],
        },
        {
          type: 'vocab', key: '1-c  2-d  3-b  4-a  5-e  6-g  7-f', items: [
            v('massive', 'ضخم', 'extremely large in size', 'the massive columns of the Hypostyle Hall'),
            v('accumulated', 'متراكم', 'built up or collected over time', 'a landscape of accumulated memory'),
            v('representative', 'ممثل / مندوب', 'a person who speaks for others', 'the gods’ representative on earth'),
            v('inscribed', 'منقوش', 'written or carved into a surface'),
            v('encoded', 'مُشفَّر / مُرمَّز', 'converted into signs or symbols to carry meaning'),
            v('devotion', 'تفانٍ / إخلاص / تعبّد', 'strong love and care for someone or something'),
            v('ram-headed sphinx', 'كبش (تمثال أبو الهول برأس كبش)', 'an ancient Egyptian statue with a lion’s body and a ram’s head'),
            v('Hypostyle Hall', 'بهو الأعمدة', 'a large hall whose roof rests on many columns'),
            v('heritage', 'تراث', 'traditions and history passed down from the past'),
          ],
        },
        {
          type: 'qa', title: 'Practice (Identify – Analyze)', items: [
            q('Write', 'Write FOUR sentences using vocabulary from the text to describe an Egyptian historical site you know. Then analyze one detail.', 'اكتب 4 جمل تصف موقعًا تاريخيًا مصريًا ثم حلل تفصيلة.',
              '1) Abu Simbel Temple was built during the reign of Ramesses II.\n2) Four massive statues of the king stand at the entrance.\n3) The walls are inscribed with scenes of the Battle of Kadesh.\n4) Twice a year, sunlight reaches the inner sanctuary.\nAnalysis: The massive statues at the entrance tell visitors that the builders wanted to show the king’s power and to impress anyone who came from the south.',
              '1) بُني معبد أبو سمبل في عهد رمسيس الثاني. 2) تقف أربعة تماثيل ضخمة للملك عند المدخل. 3) الجدران منقوشة بمشاهد معركة قادش. 4) مرتين في السنة تصل الشمس إلى قدس الأقداس. التحليل: التماثيل الضخمة توضح أن البنّائين أرادوا إظهار قوة الملك وإبهار كل من يأتي من الجنوب.'),
          ],
        },
        { type: 'grammar', ref: 'prepositions' },
        {
          type: 'qa', title: 'Grammar in Context – Prepositional phrases', items: [
            q('Complete', 'B. Ahmed and his family visited Luxor last weekend. They arrived (1)…… the morning and went to see the ancient temples. The guide spoke (2)…… the group and explained the history of the place. Later, they walked (3)…… the Nile and took many photos. They had lunch (4)…… a small restaurant near the river. (5)…… the end of the day, they were tired but very happy.', 'املأ بحروف الجر المناسبة.',
              '(1) in  (2) to  (3) along  (4) at  (5) At',
              '(1) in the morning – (2) spoke to the group – (3) along the Nile (على طول) – (4) at a small restaurant (مكان محدد) – (5) At the end of the day.'),
            q('Correct', 'C. Find the mistakes and correct them: “Karnak Temple in Luxor is a symbol of Egypt’s history. On the entrance, visitors admire the avenue of sphinxes and the great columns during the Hypostyle Hall. Built in more than two thousand years and developed cross the reign of many pharaohs, Karnak preserved Egypt’s memory and cultural identity for future generations.”', 'استخرج الأخطاء وصححها.',
              'On the entrance → At the entrance\nduring the Hypostyle Hall → in the Hypostyle Hall\nBuilt in more than two thousand years → Built over (for) more than two thousand years\ncross the reign → across (during) the reign',
              'At للمكان المحدد (المدخل) – in للمكان المغلق (البهو) – for/over للمدة – across/during لفترة الحكم.'),
          ],
        },
        {
          type: 'writing', title: 'Presentation – Young guide at Heritage Day (2–3 minutes)', task: 'Prepare a presentation about a heritage site: describe the site, explain its historical significance, analyze the memory it preserves, and reflect on the different views it highlights.', taskAr: 'قدّم عرضًا عن موقع تراثي: صفه، واشرح أهميته، وحلل الذاكرة التي يحفظها، وتأمل الآراء المختلفة حوله.',
          model: 'Good morning, everyone. Today I am going to take you to the Citadel of Salah El-Din.\nThe site is located on the Mokattam Hill in Cairo. It was built during the reign of Salah El-Din in the twelfth century to protect the city.\nThis place represents strength and unity, because for about seven hundred years it was the centre of government in Egypt. Inside the walls, visitors can see the Mosque of Muhammad Ali, which was built in the nineteenth century.\nOne important idea it preserves is that Egypt has always defended itself and its people. For me, this site shows how different periods of history can exist side by side in one place.\nAlthough some people believe that the Citadel is only a tourist attraction, I think it is a living classroom where we can understand who we are. Thank you.',
          modelAr: 'صباح الخير. اليوم سآخذكم إلى قلعة صلاح الدين. يقع الموقع على هضبة المقطم بالقاهرة، وقد بُني في عهد صلاح الدين في القرن الثاني عشر لحماية المدينة. ويمثل هذا المكان القوة والوحدة، لأنه ظل مركز الحكم في مصر نحو 700 عام، وبداخل أسواره يرى الزوار مسجد محمد علي الذي بُني في القرن التاسع عشر. ومن أهم الأفكار التي يحفظها أن مصر دافعت دائمًا عن نفسها وشعبها. وبالنسبة لي، يوضح الموقع كيف يمكن لعصور تاريخية مختلفة أن تتجاور في مكان واحد. ورغم أن البعض يعتقد أن القلعة مجرد مزار سياحي، أرى أنها فصل دراسي حي نفهم فيه من نحن. شكرًا.',
        },
        {
          type: 'tip', items: [
            'at = مكان محدد/نقطة (at the entrance, at the top). in = داخل مكان مغلق أو مدينة (in the hall, in Luxor). on = سطح أو تاريخ (on the wall, on 4 November).',
            'during + فترة (during the reign of…) | for + مدة (for 2000 years) | from… to… | across = عبر مساحة واسعة | along = على طول خط (along the Nile).',
            'في T/F/NG: لو النص ذكر الحدث بس ما ذكرش السبب → NG (زي مثال الكرنك).',
          ],
        },
      ],
    },

    /* ======================= 3.2 ======================= */
    {
      id: '3.2', section: 'Section A: Historical Landscape', title: 'The Museum as a Storyteller', titleAr: 'المتحف كراوٍ للقصص',
      blocks: [
        {
          type: 'text', title: 'In what way does a museum act as a “storyteller” rather than just a collection of old objects?', titleAr: 'كيف يكون المتحف "راويًا" وليس مجرد مجموعة قطع قديمة؟', numbered: false, paras: [
            p('A museum is a storyteller because it does not just show us history; it interprets the past. By choosing which artifacts to display and how to describe them, curation creates a narrative.',
              'المتحف راوٍ للقصص لأنه لا يعرض التاريخ فقط؛ بل يفسّر الماضي. فمن خلال اختيار القطع الأثرية التي تُعرض وطريقة وصفها، يصنع التنسيق المتحفي (curation) قصة.'),
          ],
        },
        {
          type: 'table', title: 'Egypt’s Major History Museums', head: ['Museum', 'Location', 'Founded', 'Focus', 'Notable Feature'],
          rows: [
            ['Grand Egyptian Museum', 'Giza Plateau', '2002', 'Complete Egyptian civilization', 'World’s largest archaeological museum'],
            ['Coptic Museum', 'Old Cairo', '1910', 'Christian Egypt (Coptic era)', 'The world’s largest collection of Coptic artifacts'],
            ['Museum of Islamic Art', 'Bab al-Khalq, Cairo', '1881', 'Islamic & medieval Egypt', '100,000 artifacts'],
            ['Alexandria National Museum', 'Alexandria', '2003', 'All eras of Alexandria', 'Multi-era chronological displays'],
          ],
          ar: 'المتحف المصري الكبير (الجيزة) – المتحف القبطي (مصر القديمة) – متحف الفن الإسلامي (باب الخلق) – متحف الإسكندرية القومي. "المتاحف ذاكرة الحضارة".',
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion', items: [
            q('Explain', 'What does the word ‘curation’ mean? How might it apply to history and museums?', 'ما معنى "التنسيق المتحفي"؟ وكيف ينطبق على التاريخ والمتاحف؟',
              'Curation means carefully choosing, organizing and explaining objects for display. In museums, curators decide which artifacts to show, in what order and with what descriptions, so they shape the story of history that visitors understand.',
              'التنسيق يعني اختيار القطع وتنظيمها وشرحها بعناية للعرض. وفي المتاحف يقرر الأمناء أي القطع تُعرض وبأي ترتيب وبأي وصف، فيشكّلون قصة التاريخ التي يفهمها الزوار.'),
            q('Evaluate', 'What impression did these museums give you about Egyptian history?', 'ما الانطباع الذي أعطته لك هذه المتاحف عن التاريخ المصري؟',
              'They show that Egyptian history is long and rich, with many layers — Pharaonic, Coptic, Islamic and Greco-Roman — that together form one national identity.',
              'توضح أن التاريخ المصري طويل وغني بطبقات كثيرة – فرعونية وقبطية وإسلامية ويونانية رومانية – تكوّن معًا هوية وطنية واحدة.'),
          ],
        },
        {
          type: 'text', title: 'A Journey Through Time', titleAr: 'رحلة عبر الزمن – النص كامل بالترجمة', paras: [
            p('Since the Grand Egyptian Museum (GEM) opened its doors to the public on 4 November 2025, it has been described as the largest archaeological museum in the world. Located near the famous Pyramids of Giza, the museum covers 45,000 square meters and houses more than 100,000 artifacts from ancient Egypt. Among these treasures is the complete collection of Tutankhamun, displayed together for the first time in history. The impressive Grand Staircase alone features 87 colossal royal statues, arranged in chronological order, offering visitors a breathtaking introduction to thousands of years of Egyptian civilization. Even though the museum is modern, it presents the story of one of the world’s oldest civilizations.',
              'منذ أن فتح المتحف المصري الكبير أبوابه للجمهور في 4 نوفمبر 2025، وُصف بأنه أكبر متحف أثري في العالم. ويقع المتحف بالقرب من أهرامات الجيزة الشهيرة، ويغطي 45,000 متر مربع ويضم أكثر من 100,000 قطعة أثرية من مصر القديمة. ومن بين هذه الكنوز مجموعة توت عنخ آمون الكاملة، المعروضة معًا لأول مرة في التاريخ. والدرج العظيم المبهر وحده يضم 87 تمثالًا ملكيًا ضخمًا مرتبة ترتيبًا زمنيًا، ليقدم للزوار مقدمة تخطف الأنفاس لآلاف السنين من الحضارة المصرية. ورغم أن المتحف حديث، فإنه يقدم قصة واحدة من أقدم حضارات العالم.'),
            p('Designing a museum of this scale is no simple task. Curators must make careful decisions about which objects to display, how to arrange them, and what stories to tell. At the GEM, the journey begins in prehistory and moves forward through the great dynasties of ancient Egypt. This structure helps visitors understand how one of the world’s greatest civilizations developed step-by-step over time. Multilingual labels, interactive screens, and guided tours make the experience enjoyable and accessible to Egyptian and international visitors of all ages.',
              'تصميم متحف بهذا الحجم ليس مهمة بسيطة؛ فعلى الأمناء اتخاذ قرارات دقيقة حول القطع التي تُعرض وكيفية ترتيبها والقصص التي تُروى. وفي المتحف الكبير تبدأ الرحلة من عصور ما قبل التاريخ وتتقدم عبر الأسرات العظيمة لمصر القديمة. وهذا الهيكل يساعد الزوار على فهم كيف تطورت واحدة من أعظم حضارات العالم خطوة بخطوة عبر الزمن. كما أن البطاقات متعددة اللغات والشاشات التفاعلية والجولات المصحوبة بمرشدين تجعل التجربة ممتعة ومتاحة للزوار المصريين والأجانب من كل الأعمار.'),
            p('One of the most exciting aspects of the GEM is its strong focus on education. School trips, workshops, and special programs are available to students across Egypt, giving young people the opportunity to connect with their heritage in a hands-on and memorable way. Although a single museum cannot include every story from Egypt’s rich past, the GEM makes a remarkable effort to represent the depth and variety of ancient Egyptian life — from royal tombs and temple art to everyday objects used by ordinary people thousands of years ago. Unlike many museums that are mainly designed for tourists, the GEM plays an important educational role for Egyptian students.',
              'ومن أكثر جوانب المتحف الكبير إثارة تركيزه القوي على التعليم؛ فالرحلات المدرسية وورش العمل والبرامج الخاصة متاحة للطلاب في كل أنحاء مصر، مما يمنح الشباب فرصة التواصل مع تراثهم بطريقة عملية لا تُنسى. ورغم أن متحفًا واحدًا لا يمكنه أن يضم كل قصة من ماضي مصر الغني، فإن المتحف الكبير يبذل جهدًا لافتًا لتمثيل عمق وتنوع الحياة المصرية القديمة – من المقابر الملكية وفن المعابد إلى الأدوات اليومية التي استخدمها الناس العاديون منذ آلاف السنين. وعلى عكس متاحف كثيرة مصممة أساسًا للسياح، يلعب المتحف الكبير دورًا تعليميًا مهمًا للطلاب المصريين.'),
            p('The GEM is not only a place to view ancient objects; it is also a space where science and history come together. Conservation laboratories inside the museum allow experts to study and restore artifacts using the latest technology, ensuring that these national treasures are carefully preserved for future generations. The collection continues to grow, develop, and surprise its visitors, keeping the museum a dynamic experience for many years to come. Having successfully opened its doors to the public, the museum has firmly established itself as an important cultural landmark.',
              'والمتحف الكبير ليس مجرد مكان لمشاهدة القطع القديمة؛ بل مساحة يلتقي فيها العلم بالتاريخ. فمعامل الترميم داخل المتحف تسمح للخبراء بدراسة القطع وترميمها بأحدث التقنيات، لضمان الحفاظ على هذه الكنوز الوطنية بعناية للأجيال القادمة. والمجموعة مستمرة في النمو والتطور ومفاجأة زوارها، مما يجعل المتحف تجربة متجددة لسنوات طويلة. وبعد أن فتح أبوابه للجمهور بنجاح، رسّخ المتحف مكانته كمعلم ثقافي مهم.'),
          ],
        },
        {
          type: 'qa', title: 'JRE', items: [
            q('JRE', 'One view: the GEM helps students learn in a practical and memorable way. The other view: one museum cannot tell every story from Egypt’s rich past. Look at both sides before you make a judgment.', 'رأيان عن المتحف الكبير – احكم بعد النظر للجانبين.',
              'Although a single museum cannot include every story, I believe the GEM is a very effective way for students to learn. School trips, workshops and special programs let them see real objects, from royal tombs to everyday tools, and connect their school subjects with history in a hands-on way. Other museums, books and sites can complete the stories the GEM does not tell.',
              'رغم أن متحفًا واحدًا لا يضم كل القصص، أرى أن المتحف الكبير وسيلة فعالة جدًا للتعلم؛ فالرحلات والورش والبرامج تتيح للطلاب رؤية قطع حقيقية من المقابر الملكية للأدوات اليومية وربط موادهم بالتاريخ عمليًا، ويمكن للمتاحف والكتب والمواقع الأخرى استكمال القصص التي لا يرويها.'),
            q('JRE', 'How does the writer show that the GEM is more than just a place for displaying artifacts?', 'كيف يوضح الكاتب أن المتحف الكبير أكثر من مكان لعرض القطع؟',
              'The writer explains that the GEM focuses strongly on education through school trips and workshops, and that it is “a space where science and history come together”, with conservation laboratories where experts study and restore artifacts using the latest technology.',
              'يوضح الكاتب أن المتحف يركز بقوة على التعليم من خلال الرحلات والورش، وأنه "مساحة يلتقي فيها العلم بالتاريخ" بمعامل ترميم يدرس فيها الخبراء القطع ويرممونها بأحدث التقنيات.'),
          ],
        },
        {
          type: 'qa', title: 'Comprehension Check', items: [
            q('Explain', 'What makes the Grand Staircase significant? What impression does the writer say it gives visitors?', 'ما أهمية الدرج العظيم؟ وما الانطباع الذي يعطيه للزوار؟',
              'It features 87 colossal royal statues arranged in chronological order. The writer says it offers visitors “a breathtaking introduction to thousands of years of Egyptian civilization”.',
              'يضم 87 تمثالًا ملكيًا ضخمًا مرتبة زمنيًا، ويقول الكاتب إنه يقدم للزوار "مقدمة تخطف الأنفاس لآلاف السنين من الحضارة المصرية".'),
            q('Analyze', 'How does the GEM organize the visitor’s journey? What does the writer suggest this helps visitors understand?', 'كيف ينظم المتحف رحلة الزائر؟ وماذا يساعد ذلك على فهمه؟',
              'The journey begins in prehistory and moves forward through the great dynasties of ancient Egypt in chronological order. This helps visitors understand how the civilization developed step-by-step over time.',
              'تبدأ الرحلة من عصور ما قبل التاريخ وتتقدم عبر الأسرات العظيمة بترتيب زمني، وهذا يساعد الزوار على فهم كيف تطورت الحضارة خطوة بخطوة.'),
            q('Evaluate', 'What does ‘curators’ mean in the context of this article? Use the text to support your answer.', 'ما معنى curators في سياق المقال؟',
              'Curators are the people who look after and organize the contents of a museum. The text says they “must make careful decisions about which objects to display, how to arrange them, and what stories to tell”.',
              'هم المسؤولون عن رعاية محتويات المتحف وتنظيمها؛ يقول النص إنهم "يتخذون قرارات دقيقة حول القطع التي تُعرض وكيفية ترتيبها والقصص التي تُروى".'),
          ],
        },
        {
          type: 'tfng', items: [
            tf('The Grand Egyptian Museum is located near the Pyramids of Giza.', 'المتحف الكبير يقع بالقرب من أهرامات الجيزة.', 'T', '“Located near the famous Pyramids of Giza…”', 'يقع بالقرب من أهرامات الجيزة الشهيرة.'),
            tf('The complete collection of Tutankhamun has been displayed together before at another museum.', 'مجموعة توت عنخ آمون الكاملة عُرضت معًا من قبل في متحف آخر.', 'F', 'It is “displayed together for the first time in history”.', 'معروضة معًا لأول مرة في التاريخ.'),
            tf('The article states that the GEM’s full collection is ready.', 'يذكر المقال أن مجموعة المتحف الكاملة جاهزة.', 'F', '“The collection continues to grow, develop, and surprise its visitors.”', 'المجموعة مستمرة في النمو والتطور.'),
            tf('Conservation laboratories inside the GEM help preserve artifacts for the future.', 'معامل الترميم داخل المتحف تساعد على حفظ القطع للمستقبل.', 'T', 'They allow experts to restore artifacts, “ensuring that these national treasures are carefully preserved for future generations”.', 'تضمن حفظ الكنوز للأجيال القادمة.'),
          ],
        },
        {
          type: 'vocab', key: '1-g  2-d  3-c  4-e  5-f  6-a  7-b', items: [
            v('artifact', 'قطعة أثرية', 'an object made or used by humans in the past, especially one of historical interest'),
            v('curators', 'أمناء المتحف', 'people who look after and organize the contents of a museum or exhibition'),
            v('dynasties', 'أسرات حاكمة', 'a series of rulers or kings from the same family who rule a country over a long period of time'),
            v('conservation', 'الحفظ / الترميم', 'the process of protecting and preserving natural or cultural things from damage'),
            v('accessible', 'متاح / سهل الوصول', 'easy for people of all backgrounds and abilities to reach, use, or understand'),
            v('chronological', 'مرتب زمنيًا', 'arranged in the order in which events happened over time'),
            v('multilingual', 'متعدد اللغات', 'able to speak, use, or write in more than two languages'),
            v('colossal', 'ضخم جدًا', 'extremely large'),
            v('curation', 'التنسيق المتحفي', 'choosing and organizing objects to create a narrative'),
            v('hands-on', 'عملي / بالممارسة', 'learning by doing'),
          ],
        },
        { type: 'grammar', ref: 'concession' },
        {
          type: 'list', title: 'How to structure a discursive paragraph', titleAr: 'خطوات الفقرة النقاشية', items: [
            p('1. Topic Sentence: Introduce the issue clearly. e.g. Many people have different opinions about preserving history.', 'جملة الموضوع: قدّم القضية بوضوح.'),
            p('2. First Perspective: On the one hand, … / Some people believe that … / One argument in favor of … is that …', 'الرأي الأول بالشرح أو مثال.'),
            p('3. Opposite Perspective (use concession clauses): On the other hand, … / However, …', 'الرأي المعارض باستخدام جمل الاعتراف.'),
            p('4. Personal Opinion / Balanced View: In my opinion, … / From my perspective, … / A balanced approach may be the best solution.', 'رأيك الشخصي أو رأي متوازن.'),
            p('5. Concluding Sentence: In conclusion, … / To sum up, … / Overall, …', 'الجملة الختامية.'),
          ],
        },
        {
          type: 'writing', title: 'Writing Task – Discursive Paragraph (150–180 words)', task: 'As a student contributor to your school’s heritage blog, write for a classmate who thinks “museums are just for tourists”. Discuss the extent to which museums play an important role in preserving history and identity. Use at least 3 concession clauses and prepositional phrases.', taskAr: 'اكتب لزميل يعتقد أن "المتاحف للسياح فقط" وناقش دور المتاحف في حفظ التاريخ والهوية.', words: true,
          model: 'Many people have different opinions about the role of museums in modern Egypt. On the one hand, some people believe that museums are mainly designed for tourists. Admittedly, museums attract millions of international visitors and support the economy; however, this is not their only purpose. On the other hand, museums play a vital role in preserving our history and identity. While it is true that a single museum cannot tell every story from Egypt’s past, the Grand Egyptian Museum offers a remarkable journey from prehistory through the great dynasties. In the conservation laboratories, experts restore fragile artifacts for future generations. Moreover, school trips and workshops help students across Egypt connect with their heritage in a hands-on way. Despite their modern design, museums keep ancient history at the heart of our national memory. From my perspective, museums are classrooms for everyone, not just attractions for visitors. In conclusion, although tourists benefit from museums, Egyptians benefit even more, because museums remind us who we are and where we come from.',
          modelAr: 'تختلف الآراء حول دور المتاحف في مصر الحديثة. فمن ناحية، يعتقد البعض أن المتاحف مصممة أساسًا للسياح. ومن المسلّم به أنها تجذب ملايين الزوار وتدعم الاقتصاد، لكن هذا ليس هدفها الوحيد. ومن ناحية أخرى، تلعب المتاحف دورًا حيويًا في حفظ تاريخنا وهويتنا. وصحيح أن متحفًا واحدًا لا يروي كل قصص الماضي، لكن المتحف الكبير يقدم رحلة رائعة من عصور ما قبل التاريخ عبر الأسرات العظيمة. وفي معامل الترميم يرمم الخبراء القطع الهشة للأجيال القادمة، كما تساعد الرحلات والورش الطلاب على التواصل مع تراثهم عمليًا. ورغم تصميمها الحديث، تُبقي المتاحف التاريخ القديم في قلب ذاكرتنا الوطنية. ومن وجهة نظري، المتاحف فصول دراسية للجميع وليست مزارات للسياح فقط. في الختام، رغم استفادة السياح من المتاحف، يستفيد المصريون أكثر لأنها تذكّرنا من نحن ومن أين أتينا.',
        },
        {
          type: 'tip', items: [
            'Despite / In spite of + اسم أو v-ing (Despite its modern design). Although / Even though / While + جملة كاملة (Although the GEM is large, …).',
            'خطأ شائع في الامتحان: ✘ Despite the museum is modern ✔ Although the museum is modern / Despite the museum being modern.',
            'Admittedly, …; however, … و It may be argued that …; nevertheless, … = أساليب ممتازة للرأي المعارض.',
          ],
        },
      ],
    },

    /* ======================= 3.3 ======================= */
    {
      id: '3.3', section: 'Section B: Documenting History', title: 'The Viral Past', titleAr: 'الماضي المنتشر (الفيرال)',
      blocks: [
        {
          type: 'text', title: 'What it means for historical content to “go viral”', titleAr: 'معنى أن "ينتشر" المحتوى التاريخي', numbered: false, paras: [
            p('To “go viral” means to spread rapidly and widely online (often within 24 hours). This spread is driven by emotional engagement (surprise, pride, or nostalgia) rather than historical accuracy or truth.',
              '"ينتشر فيرال" يعني أن ينتشر بسرعة وعلى نطاق واسع على الإنترنت (غالبًا خلال 24 ساعة). وهذا الانتشار يحركه التفاعل العاطفي (المفاجأة أو الفخر أو الحنين) وليس الدقة التاريخية أو الحقيقة.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Question & Discussion', items: [
            q('Explain', 'How can a historical event go viral? Give an example.', 'كيف ينتشر حدث تاريخي بشكل فيرال؟ اعط مثالًا.',
              'It goes viral when a post makes people feel surprise, pride or nostalgia, so they share it quickly. For example, a colorized photo of old Alexandria or a dramatic claim about how the pyramids were built can reach millions within a day.',
              'ينتشر عندما يثير منشور الدهشة أو الفخر أو الحنين فيشاركه الناس بسرعة، مثل صورة ملونة للإسكندرية القديمة أو ادعاء مثير عن بناء الأهرامات يصل لملايين في يوم.'),
            q('Analyze', 'Have you ever seen a historical fact or image go viral on social media? Was it accurate? How could you tell?', 'هل رأيت معلومة تاريخية منتشرة؟ هل كانت دقيقة؟ وكيف عرفت؟',
              'Yes, I once saw a post claiming that the pyramids were built by aliens. I knew it was not accurate because it gave no reliable source, and historians and archaeologists explain that thousands of Egyptian workers built them.',
              'نعم، رأيت منشورًا يدّعي أن الكائنات الفضائية بنت الأهرامات، وعرفت أنه غير دقيق لأنه بلا مصدر موثوق، والمؤرخون وعلماء الآثار يوضحون أن آلاف العمال المصريين بنوها.'),
            q('Evaluate', 'Why might people share historical content that is false or exaggerated? What motivates this?', 'لماذا يشارك الناس محتوى تاريخيًا كاذبًا أو مبالغًا فيه؟',
              'Because it is exciting, it makes them feel proud or surprised, they want likes and attention, and they do not take time to check the source.',
              'لأنه مثير ويشعرهم بالفخر أو الدهشة، ولأنهم يريدون الإعجابات والانتباه، ولا يأخذون وقتًا للتحقق من المصدر.'),
          ],
        },
        {
          type: 'text', title: 'The Algorithm and the Archive – Why Viral History is Not Always True History', titleAr: 'الخوارزمية والأرشيف: لماذا التاريخ المنتشر ليس دائمًا التاريخ الحقيقي', paras: [
            p('Never before in human history have historical images, artifacts, and claims reached many people so quickly. A single post about an Egyptian pharaoh can accumulate millions of views within twenty-four hours; a colorized photograph of ancient Alexandria can be shared across continents before a single historian has had the opportunity to verify its accuracy. The scale and speed of this spread are, in themselves, remarkable. The problem is that scale and speed have no real relationship to truth.',
              'لم يحدث من قبل في تاريخ البشرية أن وصلت الصور والقطع والادعاءات التاريخية إلى هذا العدد من الناس بهذه السرعة. فمنشور واحد عن فرعون مصري يمكن أن يجمع ملايين المشاهدات خلال 24 ساعة، وصورة ملونة للإسكندرية القديمة يمكن أن تنتشر عبر القارات قبل أن تتاح لمؤرخ واحد فرصة التحقق من دقتها. وحجم هذا الانتشار وسرعته مدهشان في حد ذاتهما. لكن المشكلة أن الحجم والسرعة لا علاقة حقيقية لهما بالحقيقة.'),
            p('The way social media platforms work increases this risk considerably. These platforms are designed not to prioritize accuracy but to promote engagement. Research consistently shows that engagement is driven by emotion. Content that causes surprise, pride, nostalgia, or strong reaction spreads more rapidly than content that is measured, detailed, or carefully qualified. A viral post may claim that the Great Pyramid was built in a single decade by a team of fifty engineers. Such posts often accumulate more shares than carefully sourced corrections. In reality, the actual construction process unfolded over decades and involved tens of thousands of workers.',
              'وطريقة عمل منصات التواصل تزيد هذا الخطر بشكل كبير. فهذه المنصات مصممة لا لإعطاء الأولوية للدقة بل لتعزيز التفاعل. وتُظهر الأبحاث باستمرار أن التفاعل يحركه العاطفة. فالمحتوى الذي يسبب المفاجأة أو الفخر أو الحنين أو ردود فعل قوية ينتشر أسرع من المحتوى المتزن أو المفصل أو المكتوب بحذر. فقد يدّعي منشور منتشر أن الهرم الأكبر بُني في عقد واحد على يد فريق من خمسين مهندسًا، وغالبًا ما تحصد هذه المنشورات مشاركات أكثر من التصحيحات الموثقة بعناية. بينما في الواقع استغرقت عملية البناء عقودًا وشارك فيها عشرات الآلاف من العمال.'),
            p('The consequences for our understanding of history are significant. In Egypt, where the relationship between ancient heritage and national identity is particularly important, the viral spread of historical myths and false claims risks distorting the public’s understanding of who they are and where they come from. Rarely do virality and accuracy move in the same direction. Only through deliberate media literacy — the developed habit of questioning sources, checking dates, and consulting multiple perspectives — can citizens distinguish between the past that actually happened and the past that merely trends.',
              'والعواقب على فهمنا للتاريخ كبيرة. ففي مصر، حيث العلاقة بين التراث القديم والهوية الوطنية مهمة بشكل خاص، يهدد الانتشار الفيرال للخرافات والادعاءات الكاذبة بتشويه فهم الناس لمن هم ومن أين أتوا. ونادرًا ما يسير الانتشار والدقة في اتجاه واحد. ولا يستطيع المواطنون التمييز بين الماضي الذي حدث فعلًا والماضي الذي يصبح "ترند" فقط إلا من خلال وعي إعلامي متعمد – أي عادة التشكيك في المصادر والتحقق من التواريخ والرجوع إلى وجهات نظر متعددة.'),
          ],
        },
        {
          type: 'qa', title: 'JRE', items: [
            q('JRE', 'Should people trust viral historical posts just because they reach millions of people quickly? Justify your answer.', 'هل يجب أن نثق في المنشورات التاريخية لأنها تصل لملايين بسرعة؟',
              'No. The writer explains that “scale and speed have no real relationship to truth”. A post can be shared across continents “before a single historian has had the opportunity to verify its accuracy”, so popularity does not prove that a claim is true.',
              'لا. يوضح الكاتب أن "الحجم والسرعة لا علاقة لهما بالحقيقة"، فالمنشور قد ينتشر عبر القارات "قبل أن يتحقق مؤرخ واحد من دقته"، والشعبية لا تثبت صحة الادعاء.'),
            q('JRE', 'To what extent is media literacy a sufficient response to the problem of viral misinformation? Justify with evidence from the text.', 'إلى أي مدى يكفي الوعي الإعلامي لمواجهة التضليل المنتشر؟',
              'Media literacy is essential but not completely sufficient. The writer says that only through media literacy — questioning sources, checking dates and consulting multiple perspectives — can citizens tell real history from trends. However, platforms are “designed not to prioritize accuracy”, so platforms and experts must also share responsibility by promoting correct information.',
              'الوعي الإعلامي ضروري لكنه ليس كافيًا تمامًا. يقول الكاتب إنه الطريق الوحيد للتمييز بين التاريخ الحقيقي والترند، لكن المنصات "مصممة لا لإعطاء الأولوية للدقة"، لذلك يجب أن تتحمل المنصات والخبراء المسؤولية أيضًا بنشر المعلومات الصحيحة.'),
            q('JRE', 'How does human emotion play a role in making false historical claims spread more rapidly than accurate ones?', 'كيف تجعل العاطفة الادعاءات الكاذبة تنتشر أسرع من الصحيحة؟',
              'Engagement is driven by emotion. False claims are often surprising or make people proud, so they react and share them immediately, while accurate content is “measured, detailed, or carefully qualified” and seems less exciting.',
              'التفاعل تحركه العاطفة؛ فالادعاءات الكاذبة غالبًا مدهشة أو تثير الفخر فيتفاعل الناس ويشاركونها فورًا، بينما المحتوى الدقيق "متزن ومفصل" فيبدو أقل إثارة.'),
          ],
        },
        {
          type: 'qa', title: 'Comprehension Check', items: [
            q('Explain', 'In your own words explain the example the writer uses about the Great Pyramid. What point does it illustrate?', 'اشرح مثال الهرم الأكبر بأسلوبك. وما النقطة التي يوضحها؟',
              'A viral post may claim that the Great Pyramid was built in only ten years by fifty engineers, but in fact it took decades and tens of thousands of workers. The example shows that false, exciting posts often get more shares than careful, sourced corrections.',
              'قد يدّعي منشور أن الهرم بُني في 10 سنوات فقط على يد 50 مهندسًا، بينما استغرق في الحقيقة عقودًا وعشرات الآلاف من العمال. والمثال يوضح أن المنشورات الكاذبة المثيرة تحصد مشاركات أكثر من التصحيحات الموثقة.'),
            q('Explain', 'The specific danger the writer identifies for Egyptian national identity. Why is Egypt given as a particular example?', 'ما الخطر على الهوية الوطنية المصرية؟ ولماذا مصر مثال خاص؟',
              'The danger is that historical myths and false claims may distort Egyptians’ understanding of who they are and where they come from. Egypt is a particular example because ancient heritage is very closely connected to Egyptian national identity.',
              'الخطر أن الخرافات والادعاءات الكاذبة قد تشوه فهم المصريين لمن هم ومن أين أتوا. ومصر مثال خاص لأن التراث القديم مرتبط بقوة بالهوية الوطنية المصرية.'),
            q('Analyze', 'The social media platforms promote certain types of content. How does this affect historical understanding?', 'المنصات تروّج لأنواع معينة من المحتوى. كيف يؤثر ذلك على فهم التاريخ؟',
              'Platforms promote emotional content that causes surprise, pride or nostalgia, because it creates engagement. As a result, exciting myths spread faster than careful history, and people may learn a false version of the past.',
              'المنصات تروّج للمحتوى العاطفي لأنه يخلق تفاعلًا، فتنتشر الخرافات المثيرة أسرع من التاريخ الدقيق، وقد يتعلم الناس نسخة خاطئة من الماضي.'),
            q('Evaluate', 'The solution the writer proposes in the final paragraph. Do you find it sufficient? Justify your view.', 'هل الحل الذي يقترحه الكاتب كافٍ؟',
              'The writer proposes deliberate media literacy. I find it necessary but not sufficient on its own, because many people will not check every post; schools should teach it, and platforms should also label or limit false historical content.',
              'يقترح الكاتب الوعي الإعلامي المتعمد. أراه ضروريًا لكنه غير كافٍ وحده، لأن كثيرين لن يتحققوا من كل منشور؛ يجب أن تعلّمه المدارس، وأن تضع المنصات علامات على المحتوى التاريخي الكاذب أو تحد منه.'),
          ],
        },
        {
          type: 'tfng', items: [
            tf('The writer argues that social media has made historical knowledge more accessible and more accurate.', 'يرى الكاتب أن السوشيال ميديا جعلت المعرفة التاريخية أسهل وأدق.', 'F', 'The writer says scale and speed “have no real relationship to truth” and that viral myths risk distorting understanding.', 'الكاتب يقول إن الانتشار لا علاقة له بالحقيقة وإن الخرافات تشوّه الفهم.'),
            tf('According to the essay, content that provokes emotion spreads more quickly than nuanced content.', 'المحتوى الذي يثير العاطفة ينتشر أسرع من المحتوى المتزن.', 'T', 'Emotional content “spreads more rapidly than content that is measured, detailed, or carefully qualified”.', 'المحتوى العاطفي ينتشر أسرع من المحتوى المتزن والمفصل.'),
            tf('The writer believes that virality and accuracy usually support each other.', 'يعتقد الكاتب أن الانتشار والدقة عادة يدعمان بعضهما.', 'F', '“Rarely do virality and accuracy move in the same direction.”', 'نادرًا ما يسير الانتشار والدقة في نفس الاتجاه.'),
            tf('The essay gives the Great Pyramid as an example of accurate viral content.', 'يعطي المقال الهرم الأكبر كمثال لمحتوى منتشر دقيق.', 'F', 'It is an example of a false viral claim (a single decade, fifty engineers).', 'هو مثال على ادعاء منتشر كاذب.'),
            tf('The writer advocates for media literacy as a key solution to historical misinformation.', 'يدعو الكاتب للوعي الإعلامي كحل أساسي للتضليل التاريخي.', 'T', '“Only through deliberate media literacy … can citizens distinguish between the past that actually happened and the past that merely trends.”', 'فقط من خلال الوعي الإعلامي يمكن التمييز بين الماضي الحقيقي والترند.'),
          ],
        },
        {
          type: 'vocab', key: '1-b  2-a  3-c  4-e  5-f  6-d', items: [
            v('media literacy', 'الوعي الإعلامي', 'the ability to critically read and evaluate media content'),
            v('significant', 'مهم / ملحوظ', 'important or noticeable'),
            v('claims', 'ادعاءات', 'statements that something is true'),
            v('priorities', 'أولويات', 'things that are considered more important than others'),
            v('consistently', 'باستمرار', 'always happens or behaves in the same way over time'),
            v('verify', 'يتحقق من', 'to check or prove that something is true, correct, or accurate'),
            v('go viral', 'ينتشر بسرعة', 'to spread rapidly and widely online'),
            v('nostalgia', 'الحنين للماضي', 'a sad but pleasant feeling when remembering the past'),
            v('distort', 'يشوّه / يحرّف', 'to change something so that it is no longer accurate'),
            v('myth', 'خرافة', 'a widely believed but false story or idea'),
          ],
        },
        {
          type: 'text', title: 'Social Media Post for Analysis (@AncientEgyptFacts – 3.2M followers)', numbered: false, paras: [
            p('MIND-BLOWING FACT: The ancient Egyptians had electricity! These Dendera lightbulb carvings PROVE it. Modern science is hiding the truth. Share before this gets deleted! If you care about REAL history, share this NOW!',
              'حقيقة مذهلة: المصريون القدماء كان عندهم كهرباء! نقوش "لمبة دندرة" تثبت ذلك. العلم الحديث يخفي الحقيقة. شارك قبل ما يتحذف! لو بتهتم بالتاريخ الحقيقي، شارك دلوقتي!'),
          ],
        },
        {
          type: 'table', title: 'Media Analysis: Reliability and Language – Answer', head: ['Feature', 'What to look for', 'Example from the post'],
          rows: [
            ['Emotional language', 'words designed to provoke, excite, or alarm', '“MIND-BLOWING FACT”'],
            ['Absolute language', 'claims with no qualification or evidence', '“These carvings PROVE it.”'],
            ['Urgency signals', 'language creating panic or secrecy', '“Share before this gets deleted!” / “share this NOW!”'],
            ['Selective evidence', 'using only part of the image/information', 'Using only the Dendera carvings, out of their religious context, as “proof”.'],
            ['Conspiracy framing', 'suggesting official suppression of truth', '“Modern science is hiding the truth.”'],
          ],
          ar: 'تقييم المصداقية (Fact-check rating): False / Misleading – ادعاء كاذب ومضلل؛ لا يوجد دليل أثري على استخدام المصريين القدماء للكهرباء، والنقش له تفسير ديني معروف.',
        },
        {
          type: 'writing', title: 'Presentation Task – Young fact-checker', task: 'Prepare a presentation to help students identify unreliable historical information on social media. Evaluate ONE viral post using the reliability table, explain how social media can be misleading and conclude how to protect historical accuracy online.', taskAr: 'قدّم عرضًا يساعد الطلاب على اكتشاف المعلومات التاريخية غير الموثوقة.',
          model: 'Hello everyone. Today I want to help you spot fake history online.\nLet’s look at a post with 741,000 likes claiming that “The ancient Egyptians had electricity!” First, it uses emotional language: “MIND-BLOWING FACT”. Second, it uses absolute language — the carvings “PROVE it” — without any expert evidence. Third, it creates urgency: “Share before this gets deleted!” Finally, it uses conspiracy framing: “Modern science is hiding the truth.”\nThis shows how social media can be misleading: platforms reward emotion, not accuracy, so false posts often spread faster than careful corrections.\nIn conclusion, before you share, ask three questions: Who wrote it? What is the source? Do historians agree? Check dates and look for multiple perspectives. Only then can we protect our real history. Thank you.',
          modelAr: 'مرحبًا. سأساعدكم اليوم على اكتشاف التاريخ المزيف. لننظر لمنشور عليه 741 ألف إعجاب يدّعي أن المصريين القدماء امتلكوا الكهرباء. أولًا يستخدم لغة عاطفية "حقيقة مذهلة"، وثانيًا لغة مطلقة "النقوش تثبت ذلك" بلا دليل من خبراء، وثالثًا يخلق استعجالًا "شارك قبل الحذف"، وأخيرًا يستخدم أسلوب المؤامرة "العلم يخفي الحقيقة". وهذا يوضح كيف تضلل السوشيال ميديا: المنصات تكافئ العاطفة لا الدقة. في الختام، قبل أن تشارك اسأل: من كتب؟ ما المصدر؟ هل يتفق المؤرخون؟ وتحقق من التواريخ وابحث عن وجهات نظر متعددة. شكرًا.',
        },
        {
          type: 'tip', items: [
            'Fronting/Inversion في النص: Never before … have historical images reached… / Rarely do virality and accuracy move… / Only through media literacy can citizens… (الفعل المساعد قبل الفاعل بعد الكلمات السلبية).',
            'علامات المنشور غير الموثوق: كلمات عاطفية بالكابيتال – PROVE – Share NOW – "hiding the truth" – بدون مصدر.',
          ],
        },
      ],
    },

    /* ======================= 3.4 ======================= */
    {
      id: '3.4', section: 'Section B: Documenting History', title: 'Social Media and Historical Events', titleAr: 'السوشيال ميديا والأحداث التاريخية',
      blocks: [
        {
          type: 'text', title: 'What does it mean to document historical events?', titleAr: 'معنى توثيق الأحداث التاريخية', numbered: false, paras: [
            p('To document a historical event means to create a lasting record of an occurrence through primary evidence — such as a text, a photograph, or a video — that can be analyzed and verified by future generations. Traditionally, this was the job of “official” gatekeepers like government ministries, academic historians, or professional news outlets.',
              'توثيق حدث تاريخي يعني إنشاء سجل دائم له من خلال دليل أولي – مثل نص أو صورة أو فيديو – يمكن للأجيال القادمة تحليله والتحقق منه. وتقليديًا كانت هذه مهمة "حراس البوابة" الرسميين مثل الوزارات الحكومية والمؤرخين الأكاديميين ووسائل الإعلام المحترفة.'),
          ],
        },
        {
          type: 'qa', title: 'Inquiry Questions & Discussion', items: [
            q('Explain', 'What is ‘citizen journalism’?', 'ما هي "صحافة المواطن"؟',
              'Citizen journalism is news reporting carried out by members of the public, not trained journalists, often by recording events with their phones and sharing them online.',
              'هي نقل الأخبار بواسطة أفراد من الجمهور وليس صحفيين مدربين، غالبًا بتصوير الأحداث بالموبايل ونشرها على الإنترنت.'),
            q('Explain', 'How has social media changed the way historical events are documented?', 'كيف غيّرت السوشيال ميديا طريقة توثيق الأحداث التاريخية؟',
              'Events are now recorded and shared in real time by ordinary people, not only by official gatekeepers. This makes documentation faster and includes more voices, but posts can be deleted, edited or shared out of context.',
              'أصبحت الأحداث تُسجل وتُنشر لحظيًا بواسطة الناس العاديين وليس الجهات الرسمية فقط، مما يجعل التوثيق أسرع ويشمل أصواتًا أكثر، لكن المنشورات قد تُحذف أو تُعدّل أو تُنشر خارج سياقها.'),
            q('Evaluate', 'Is a smartphone video taken by a civilian more or less reliable than a news broadcast? Justify your view.', 'هل فيديو بموبايل مواطن أكثر أم أقل موثوقية من نشرة أخبار؟',
              'It can be more authentic because it is recorded directly at the moment, but it is often less reliable because it shows only a small part of the event, may be edited, and is not checked by professionals. The best approach is to compare both.',
              'قد يكون أكثر أصالة لأنه سُجّل في اللحظة نفسها، لكنه غالبًا أقل موثوقية لأنه يعرض جزءًا صغيرًا من الحدث وقد يكون معدلًا ولا يراجعه محترفون. الأفضل المقارنة بين الاثنين.'),
          ],
        },
        {
          type: 'text', title: 'Social Media Posts for Analysis (fictional threads)', numbered: false, paras: [
            p('@ArtHistoryNow – A Museum of Art or a Journey through History? The Louvre in Paris is the world’s largest art museum, housing over 30,000 works of art in a former royal palace. But what story does it tell — and what story does it leave out? What’s on display: The Mona Lisa – Leonardo da Vinci’s enigmatic masterpiece; Venus de Milo – the iconic Greek statue; Works from European masters spanning centuries.',
              'متحف فن أم رحلة عبر التاريخ؟ اللوفر في باريس أكبر متحف فني في العالم، يضم أكثر من 30,000 عمل فني في قصر ملكي سابق. لكن أي قصة يحكي – وأي قصة يترك؟ المعروضات: الموناليزا – تحفة دافنشي الغامضة؛ فينوس دي ميلو – التمثال اليوناني الشهير؛ أعمال لأساتذة أوروبيين على مدى قرون.'),
            p('@ArtHistoryNow – A collection of Artifacts or a Story of the World? The British Museum in London traces “the story of world cultures from the very dawn of humanity.” But who wrote that story? And who is left out? What’s on display: The Rosetta Stone – key to understanding hieroglyphs; Parthenon sculptures (the Elgin Marbles); Artifacts from every continent.',
              'مجموعة قطع أم قصة العالم؟ المتحف البريطاني في لندن يتتبع "قصة ثقافات العالم منذ فجر البشرية". لكن من كتب هذه القصة؟ ومن تم استبعاده؟ المعروضات: حجر رشيد – مفتاح فهم الهيروغليفية؛ منحوتات البارثينون (رخاميات إلجين)؛ قطع من كل القارات.'),
          ],
        },
        {
          type: 'vocab', title: 'Media Analysis: Key Concepts', items: [
            v('citizen journalism', 'صحافة المواطن', 'news reporting carried out by members of the public, not trained journalists'),
            v('real-time documentation', 'التوثيق اللحظي', 'recording and sharing events as they happen, without delay'),
            v('hashtag', 'هاشتاج', 'a word or phrase preceded by # used on social media to tag content by topic'),
            v('digital archive', 'أرشيف رقمي', 'a collection of historical materials stored and accessible online'),
            v('selective framing', 'التأطير الانتقائي', 'choosing which details to include or exclude to shape the audience’s understanding'),
            v('gatekeepers', 'حراس البوابة / الجهات المتحكمة في النشر', 'official people or organizations that decide what information is published'),
          ],
        },
        {
          type: 'qa', title: 'JRE – Should artifacts be returned?', items: [
            q('JRE', 'Some argue that museums preserve artifacts for all humanity. Others argue that they were taken without consent and belong to their original countries. To what extent should historical artifacts be returned to their countries of origin?', 'إلى أي مدى يجب إعادة القطع الأثرية إلى بلادها الأصلية؟',
              'I believe that artifacts such as the Rosetta Stone should be returned to their countries of origin to a great extent. Although museums like the British Museum preserve them well and make them accessible to millions, many were taken without consent. Today Egypt has world-class museums such as the GEM with conservation laboratories, so it can protect its own heritage and tell its own story.',
              'أعتقد أن القطع مثل حجر رشيد يجب أن تعود لبلادها إلى حد كبير. ورغم أن متاحف مثل المتحف البريطاني تحافظ عليها جيدًا وتتيحها للملايين، فإن كثيرًا منها أُخذ دون موافقة. واليوم تمتلك مصر متاحف عالمية مثل المتحف الكبير بمعامل ترميم، فتستطيع حماية تراثها ورواية قصتها بنفسها.'),
            q('JRE', 'Who benefits from current museum displays — and who might lose out?', 'من يستفيد من طريقة العرض الحالية في المتاحف ومن قد يخسر؟',
              'Visitors in Paris and London and the museums themselves benefit, while the countries of origin and their people lose out, because they cannot easily see their own heritage and their voices may be left out of the story.',
              'يستفيد زوار باريس ولندن والمتاحف نفسها، بينما تخسر الدول الأصلية وشعوبها لأنها لا تستطيع رؤية تراثها بسهولة وقد تُستبعد أصواتها من القصة.'),
          ],
        },
        {
          type: 'listening', title: 'Listening – A mass media audio report about Egyptian discoveries', note: LISTEN_NOTE, groups: [
            {
              title: 'Listen and answer the following questions.', items: [
                { tag: 'Analyze', q: 'According to the audio report, how was news of an archaeological discovery shared with the public in the past? What were the limitations of this process?', qAr: 'كيف كانت أخبار الاكتشافات تُنشر في الماضي؟ وما عيوب ذلك؟', a: 'In the past, news traveled slowly: a discovery might be reported in a specialist journal months after the excavation began. Limitations: it reached only a small community of scholars and museum professionals, the wider public waited years to see even a photograph, and knowledge was carefully managed through official channels before reaching ordinary people.', aAr: 'في الماضي كانت الأخبار تنتقل ببطء؛ فالاكتشاف قد يُنشر في مجلة متخصصة بعد شهور من بدء الحفر. العيوب: لا يصل إلا لمجموعة صغيرة من العلماء والعاملين في المتاحف، والجمهور ينتظر سنوات ليرى ولو صورة، والمعرفة تُدار عبر القنوات الرسمية قبل وصولها للناس.' },
                { tag: 'Evaluate', q: 'The speaker says social media allows Egypt’s heritage to be shared ‘at the very moment it is found.’ Do you think this is more beneficial or harmful? Use ideas from the audio to support your opinion.', qAr: 'هل مشاركة التراث "لحظة اكتشافه" مفيدة أم ضارة؟', a: 'I think it is more beneficial. Discoveries can be shared with millions of people within hours, and official accounts like the Ministry of Tourism and Antiquities let followers “from Cairo to Tokyo” watch history being uncovered. However, it can be harmful if posts are inaccurate or disappear, so it works best alongside careful academic documentation.', aAr: 'أراها مفيدة أكثر؛ فالاكتشافات تصل لملايين الناس خلال ساعات، والحسابات الرسمية مثل وزارة السياحة والآثار تتيح للمتابعين "من القاهرة إلى طوكيو" مشاهدة التاريخ وهو يُكشف. لكنها قد تضر إذا كانت المنشورات غير دقيقة أو اختفت، لذلك تكون أفضل مع التوثيق الأكاديمي الدقيق.' },
                { tag: 'Analyze', q: 'What three specific examples does the speaker give to show that social media content can disappear or be unreliable?', qAr: 'ما الأمثلة الثلاثة على أن محتوى السوشيال ميديا قد يختفي أو يكون غير موثوق؟', a: '1) A post on X can be deleted. 2) An Instagram story expires after 24 hours. 3) A TikTok video may be removed by its creator or by the platform’s moderation systems within minutes of going viral.', aAr: '1) المنشور على X يمكن حذفه. 2) قصة إنستجرام تنتهي بعد 24 ساعة. 3) فيديو تيك توك قد يحذفه صاحبه أو أنظمة الرقابة في المنصة خلال دقائق من انتشاره.' },
                { tag: 'Explain', q: 'According to the audio report, what is the risk of sharing archaeological content on social media without expert involvement? Explain in your own words.', qAr: 'ما خطر مشاركة المحتوى الأثري بدون مشاركة الخبراء؟', a: 'Without experts, images or claims about a discovery can be misunderstood or shared out of context, so people may believe false information about the discovery.', aAr: 'بدون الخبراء قد تُفهم الصور أو الادعاءات خطأ أو تُنشر خارج سياقها، فيصدق الناس معلومات خاطئة عن الاكتشاف.' },
              ],
            },
          ],
        },
        {
          type: 'tfng', note: 'التبرير من نص التسجيل.', items: [
            tf('According to the audio report, social media now allows archaeological discoveries to be shared with the public much faster than before.', 'السوشيال ميديا تسمح الآن بنشر الاكتشافات أسرع بكثير من قبل.', 'T', 'The speaker says heritage can be shared “at the very moment it is found”.', 'المتحدث يقول إن التراث يُنشر "لحظة اكتشافه".'),
            tf('The speaker argues that social media is a complete replacement for careful academic documentation and preservation.', 'يرى المتحدث أن السوشيال ميديا بديل كامل للتوثيق الأكاديمي.', 'F', '“Specialists argue that social media is most valuable when it works alongside careful academic documentation and preservation.”', 'المتحدث يحذر من أن المحتوى قد يختفي أو يكون غير موثوق ويؤكد أهمية الخبراء.'),
            tf('Instagram stories are available permanently and can always be accessed as part of a digital archive.', 'قصص إنستجرام متاحة بشكل دائم ويمكن الرجوع إليها كأرشيف.', 'F', '“An Instagram story expires after 24 hours.”', 'القصص مثال على المحتوى الذي يختفي.'),
            tf('The audio report states that images or claims about discoveries on social media can sometimes be misunderstood or shared out of context.', 'الصور أو الادعاءات عن الاكتشافات قد تُفهم خطأ أو تُنشر خارج سياقها.', 'T', '“Images or claims can sometimes be misunderstood or shared out of context.”', 'هذا هو خطر النشر بدون الخبراء.'),
            tf('The audio report presents social media as having no disadvantages when used to share archaeological discoveries.', 'التقرير يقدم السوشيال ميديا بلا أي عيوب.', 'F', 'It mentions disadvantages: content can disappear, be unreliable or be misunderstood.', 'يذكر عيوبًا: المحتوى قد يختفي أو يكون غير موثوق أو يُفهم خطأ.'),
          ],
        },
        {
          type: 'qa', title: 'JRE', items: [
            q('JRE', 'To what extent has social media transformed the speed at which historical discoveries are shared?', 'إلى أي مدى غيّرت السوشيال ميديا سرعة نشر الاكتشافات؟',
              'Completely. In the past, news of a discovery reached the public slowly through official reports and newspapers, but today it can be shared “at the very moment it is found” and reach millions within hours.',
              'تمامًا. في الماضي كانت أخبار الاكتشاف تصل ببطء عبر التقارير الرسمية والصحف، أما اليوم فيمكن نشرها "لحظة اكتشافها" لتصل لملايين خلال ساعات.'),
            q('JRE', 'To what extent can deleted posts and short videos threaten the preservation of historical information?', 'إلى أي مدى تهدد المنشورات المحذوفة والفيديوهات القصيرة حفظ المعلومات التاريخية؟',
              'To a large extent. If a discovery is documented only on social media, the record can disappear when a story expires or a post is deleted, and short videos often leave out important context. That is why professional documentation and digital archives are still necessary.',
              'إلى حد كبير. إذا وُثّق اكتشاف على السوشيال ميديا فقط قد يختفي السجل بانتهاء القصة أو حذف المنشور، والفيديوهات القصيرة تُسقط سياقًا مهمًا، لذلك ما زال التوثيق المهني والأرشيف الرقمي ضروريين.'),
            q('JRE', '‘Social media is a useful tool for sharing heritage, but it cannot replace professional documentation.’ To what extent do you agree / disagree? Defend your position.', 'السوشيال ميديا أداة مفيدة لكنها لا تحل محل التوثيق المهني. إلى أي مدى توافق؟',
              'I strongly agree. Social media spreads heritage quickly and makes young people interested in it. However, posts can disappear, be edited or be shared out of context, while professional documentation by archaeologists is careful, verified and permanent.',
              'أوافق بشدة. السوشيال ميديا تنشر التراث بسرعة وتثير اهتمام الشباب، لكن المنشورات قد تختفي أو تُعدل أو تُنشر خارج سياقها، بينما التوثيق المهني لعلماء الآثار دقيق وموثق ودائم.'),
          ],
        },
        {
          type: 'vocab', key: '1-b  2-d  3-e  4-a  5-c  6-f', items: [
            v('excavation', 'التنقيب / الحفر الأثري', 'the activity of digging to discover old objects or buildings'),
            v('remarkable', 'رائع / لافت', 'very unusual or surprising in a positive way'),
            v('submerged', 'غارق / مغمور بالماء', 'covered or hidden under water', 'a submerged site near Alexandria'),
            v('documentation', 'التوثيق', 'the process of recording and keeping information, evidence, or details about something'),
            v('fragile', 'هش', 'easily damaged or broken'),
            v('accuracy', 'الدقة', 'the state of being correct and free from mistakes'),
          ],
        },
        { type: 'grammar', ref: 'passive' },
        {
          type: 'list', title: 'How to Structure a news report', titleAr: 'هيكل التقرير الإخباري', items: [
            p('1. Headline (short and interesting): Ancient Tomb Discovered in Luxor', 'العنوان: قصير وجذاب.'),
            p('2. Lead (What + Where + When): A royal tomb was discovered in Luxor this week.', 'المقدمة: ماذا + أين + متى.'),
            p('3. Details: who discovered it / what it is / why it is important.', 'التفاصيل: من اكتشفه، ما هو، ولماذا هو مهم.'),
            p('4. Background: In the past, discoveries were reported slowly.', 'الخلفية.'),
            p('5. Closing: Experts say more details will be revealed.', 'الخاتمة.'),
          ],
        },
        {
          type: 'writing', title: 'Writing Task – News Report (150–180 words)', task: 'You are a reporter for a school magazine. Write a news report about a new archaeological discovery in Egypt (e.g. a tomb in Luxor, a papyrus in the Delta, or a submerged site near Alexandria). Include a headline, where/when, who, why it is important and how it was shared. Use the passive voice.', taskAr: 'اكتب تقريرًا إخباريًا عن اكتشاف أثري جديد في مصر باستخدام المبني للمجهول.', words: true,
          model: 'Sunken Temple Found Near Alexandria\nThe remains of an ancient temple were discovered under the sea near Abu Qir Bay, Alexandria, last Monday.\nThe site was found by a team of Egyptian underwater archaeologists from the Ministry of Tourism and Antiquities. Massive granite columns, gold coins and a statue of a Ptolemaic queen were recovered from a depth of about eight metres. According to the team, the temple was probably submerged after a strong earthquake more than two thousand years ago.\nThe discovery is considered extremely important because it shows how Alexandria was connected to trade across the Mediterranean. The fragile objects have been taken to conservation laboratories, where they will be cleaned and studied.\nIn the past, discoveries were reported slowly through official reports and newspapers. This time, however, the first photos were shared on the Ministry’s official social media pages within hours, and they were viewed by millions of people.\nExperts say that more details will be revealed after further excavation next spring.',
          modelAr: 'العثور على معبد غارق قرب الإسكندرية. اكتُشفت بقايا معبد قديم تحت البحر في خليج أبي قير بالإسكندرية يوم الاثنين الماضي، على يد فريق من علماء الآثار المصريين المتخصصين في الغوص من وزارة السياحة والآثار. واستُخرجت أعمدة جرانيتية ضخمة وعملات ذهبية وتمثال لملكة بطلمية من عمق نحو 8 أمتار، ويرجح الفريق أن المعبد غرق بعد زلزال قوي منذ أكثر من ألفي عام. ويُعد الاكتشاف مهمًا جدًا لأنه يوضح ارتباط الإسكندرية بالتجارة عبر البحر المتوسط. وقد نُقلت القطع الهشة إلى معامل الترميم لتنظيفها ودراستها. في الماضي كانت الاكتشافات تُعلن ببطء، أما هذه المرة فنُشرت الصور الأولى على صفحات الوزارة الرسمية خلال ساعات وشاهدها الملايين. ويقول الخبراء إن تفاصيل أكثر ستُكشف بعد استكمال الحفر الربيع القادم.',
        },
        {
          type: 'tip', items: [
            'التقرير الإخباري = Passive voice كتير: was discovered / were recovered / is considered / will be revealed.',
            'الـ Lead لازم يجاوب: What? Where? When? في جملة واحدة.',
          ],
        },
      ],
    },

    /* ======================= 3.5 ======================= */
    {
      id: '3.5', section: 'Summative Assessment', title: 'Summative Assessment', titleAr: 'التقييم الختامي للوحدة الثالثة',
      blocks: [
        {
          type: 'list', title: 'Writing Frame', items: [
            p('The issue of …… is widely discussed today, particularly in the context of Egyptian heritage.', 'قضية …… تُناقش اليوم خاصة في سياق التراث المصري.'),
            p('This essay examines multiple perspectives using evidence from ……', 'يتناول هذا المقال وجهات نظر متعددة بأدلة من ……'),
            p('Although ……, it is also true that …… This suggests that ……', 'رغم أن …… فمن الصحيح أيضًا أن …… وهذا يشير إلى ……'),
            p('Despite ……, only by …… can we ……', 'رغم …… فقط من خلال …… يمكننا ……'),
            p('In contrast, it has been argued that …… However, ……', 'على العكس، يُقال إن …… لكن ……'),
            p('Overall, it can be argued that …… because …… Only when …… will ……', 'بشكل عام …… لأن …… فقط عندما …… سوف ……'),
          ],
        },
        {
          type: 'writing', title: 'A. Physical sites of memory such as monuments and museums are more valuable for preserving history than digital platforms. To what extent do you agree?', task: 'Write a discursive essay of (150-180) words.', taskAr: 'المواقع والمتاحف أثمن من المنصات الرقمية في حفظ التاريخ. إلى أي مدى توافق؟', words: true,
          model: 'The issue of how to preserve history is widely discussed today, particularly in the context of Egyptian heritage. This essay examines both physical and digital ways of keeping the past alive, using evidence from this unit. Although digital platforms can share a discovery “at the very moment it is found”, it is also true that their content can disappear, be edited or be shared out of context. This suggests that they are useful for spreading interest but weak for keeping reliable records. In contrast, physical sites such as Karnak, which was built over about two thousand years, and museums like the GEM, with its conservation laboratories, protect real evidence for future generations. However, some people argue that digital archives make history accessible to everyone, wherever they live. Despite this advantage, only by protecting the original monuments and artifacts can we make sure that history stays accurate. Overall, it can be argued that physical sites are more valuable because they preserve the real evidence. Only when digital tools support them, not replace them, will our heritage be fully protected.',
          modelAr: 'قضية حفظ التاريخ مطروحة اليوم خاصة في سياق التراث المصري. ورغم أن المنصات الرقمية تنشر الاكتشاف "لحظة العثور عليه"، فمن الصحيح أن محتواها قد يختفي أو يُعدّل أو يُنشر خارج سياقه، أي أنها مفيدة لنشر الاهتمام لكنها ضعيفة في حفظ سجلات موثوقة. وعلى العكس، تحفظ المواقع مثل الكرنك – الذي بُني على مدى ألفي عام – والمتاحف مثل المتحف الكبير بمعامل ترميمه الأدلة الحقيقية للأجيال القادمة. ويرى البعض أن الأرشيف الرقمي يتيح التاريخ للجميع أينما كانوا، لكن رغم هذه الميزة، فقط بحماية الآثار والقطع الأصلية نضمن دقة التاريخ. بشكل عام، المواقع المادية أثمن لأنها تحفظ الدليل الحقيقي، ولن يُحمى تراثنا بالكامل إلا عندما تدعمها الأدوات الرقمية لا تحل محلها.',
        },
        {
          type: 'writing', title: 'B. Social media has done more harm than good to our understanding of Egyptian history. Discuss.', task: 'Write a discursive essay of (150-180) words.', taskAr: 'السوشيال ميديا أضرت بفهمنا للتاريخ المصري أكثر مما أفادت. ناقش.', words: true,
          model: 'The issue of social media and history is widely discussed today, particularly in the context of Egyptian heritage. This essay examines both sides of the argument. On the one hand, social media has helped many young Egyptians become interested in their past. Discoveries are shared within hours, and museums such as the GEM use online pages to invite students to visit. On the other hand, platforms are designed to promote engagement rather than accuracy. Although accurate posts exist, it is also true that emotional myths spread much faster. For example, viral posts claim that the Great Pyramid was built in a single decade by fifty engineers, while in reality tens of thousands of workers built it over decades. This suggests that social media can distort Egyptians’ understanding of who they are and where they come from. Despite its benefits, only by developing media literacy can we protect our history online. Overall, it can be argued that social media has done more harm than good so far, because false claims are shared more often than carefully sourced corrections.',
          modelAr: 'من ناحية، ساعدت السوشيال ميديا كثيرًا من الشباب المصري على الاهتمام بماضيه؛ فالاكتشافات تُنشر خلال ساعات والمتاحف تدعو الطلاب للزيارة عبر صفحاتها. ومن ناحية أخرى، المنصات مصممة للتفاعل لا للدقة، ورغم وجود منشورات دقيقة فإن الخرافات العاطفية تنتشر أسرع بكثير، مثل الادعاء بأن الهرم بُني في عقد واحد على يد 50 مهندسًا بينما بناه عشرات الآلاف على مدى عقود. وهذا قد يشوّه فهم المصريين لهويتهم. ورغم فوائدها، فقط بالوعي الإعلامي نحمي تاريخنا على الإنترنت. بشكل عام، أضرت السوشيال ميديا أكثر مما أفادت حتى الآن، لأن الادعاءات الكاذبة تُشارك أكثر من التصحيحات الموثقة.',
        },
        {
          type: 'writing', title: 'C. The way a society preserves its past reveals its values and priorities. Use examples from Egyptian heritage to evaluate this claim.', task: 'Write a discursive essay of (150-180) words.', taskAr: 'طريقة حفظ المجتمع لماضيه تكشف قيمه وأولوياته. قيّم هذا الرأي بأمثلة من التراث المصري.', words: true,
          model: 'The issue of how societies preserve the past is widely discussed today, particularly in the context of Egyptian heritage. This essay evaluates the claim that preservation reveals a society’s values. Firstly, Egypt’s decision to build the Grand Egyptian Museum, the largest archaeological museum in the world, shows that heritage and national identity are a top priority. Its strong focus on education, with school trips and workshops, reveals that Egypt values passing history on to young people. Furthermore, the conservation laboratories inside the museum show respect for science and for future generations. Although some people argue that such projects mainly aim to attract tourists and money, it is also true that the GEM tells the story of ordinary people, not only kings, through everyday objects. In contrast, a society that ignored its monuments would show that it did not value its memory. Overall, it can be argued that the way Egypt protects Karnak, the GEM and its many museums clearly reflects its pride in its identity. Only when every citizen shares this value will our heritage be truly safe.',
          modelAr: 'أولًا، قرار مصر بناء المتحف المصري الكبير – أكبر متحف أثري في العالم – يوضح أن التراث والهوية أولوية قصوى، وتركيزه على التعليم بالرحلات والورش يكشف أن مصر تقدّر نقل التاريخ للشباب، ومعامل الترميم تُظهر احترام العلم والأجيال القادمة. ورغم أن البعض يرى أن هذه المشروعات تهدف أساسًا لجذب السياح والمال، فإن المتحف يروي قصة الناس العاديين لا الملوك فقط من خلال الأدوات اليومية. وعلى العكس، المجتمع الذي يهمل آثاره يُظهر أنه لا يقدّر ذاكرته. بشكل عام، طريقة حماية مصر للكرنك والمتحف الكبير ومتاحفها تعكس فخرها بهويتها، ولن يكون تراثنا آمنًا حقًا إلا عندما يشارك كل مواطن هذه القيمة.',
        },
      ],
    },
  ],
}
