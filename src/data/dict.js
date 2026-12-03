/* English → Arabic dictionary for tap-to-translate (base forms; the lookup strips -s/-ed/-ing/-ly) */
const RAW = `
a|أداة نكرة (واحد / ما)
an|أداة نكرة (واحد / ما)
the|أداة تعريف (الـ)
and|و
or|أو
but|لكن
so|لذلك / جدًا
because|لأن
if|إذا / لو
when|عندما / متى
while|بينما / في حين
although|على الرغم من أن
though|مع أن
even|حتى
despite|على الرغم من
however|ومع ذلك / لكن
therefore|لذلك / ولهذا
thus|وهكذا / بالتالي
moreover|علاوة على ذلك
furthermore|علاوة على ذلك / بالإضافة إلى ذلك
consequently|نتيجة لذلك
nevertheless|ومع ذلك
meanwhile|في الوقت نفسه
finally|أخيرًا
firstly|أولًا
first|أول / أولًا
second|ثاني / ثانية
third|ثالث
last|آخر / أخير / استمر
next|التالي
then|ثم / بعد ذلك
also|أيضًا
too|أيضًا / جدًا (زيادة عن اللزوم)
very|جدًا
really|حقًا / فعلًا
just|فقط / للتو
already|بالفعل / سابقًا
yet|بعد (في النفي) / ومع ذلك
still|ما زال / لا يزال
ever|أبدًا (في السؤال) / من قبل
never|أبدًا / لم يحدث قط
always|دائمًا
often|غالبًا
sometimes|أحيانًا
usually|عادةً
rarely|نادرًا
regularly|بانتظام
frequently|بشكل متكرر
since|منذ / بما أن
for|لـ / من أجل / لمدة
from|من
to|إلى / لـ
in|في
on|على / في (يوم/تاريخ)
at|في / عند
by|بواسطة / بحلول / عن طريق
with|مع / بـ
without|بدون
about|عن / حوالي
of|من / الخاص بـ
into|إلى داخل
onto|على / إلى
through|خلال / عبر
during|أثناء / خلال
across|عبر / في كل أنحاء
along|على طول
between|بين
among|بين (أكثر من اثنين)
against|ضد
towards|نحو / تجاه
toward|نحو / تجاه
over|فوق / على مدار / أكثر من
under|تحت
above|فوق / أعلاه
below|أدناه / تحت
before|قبل
after|بعد
until|حتى
within|داخل / في غضون
beyond|ما وراء / أبعد من
around|حول / حوالي
near|قرب / بالقرب من
beside|بجانب
behind|خلف / وراء
like|مثل / يحب
unlike|على عكس
than|من (للمقارنة)
as|كـ / بينما / لأن
such|مثل هذا / كهذا
both|كلا / الاثنين
either|إما / أيٌّ من
neither|ولا / لا هذا ولا ذاك
each|كل (واحد على حدة)
every|كل
all|كل / جميع
some|بعض
any|أي
many|كثير (معدود)
much|كثير (غير معدود)
more|أكثر
most|معظم / أكثر
less|أقل
least|الأقل
few|قليل
fewer|أقل عددًا
several|عدة
other|آخر / أخرى
another|آخر / واحد آخر
same|نفس
different|مختلف
own|خاص بـ / يملك
only|فقط / الوحيد
whole|كامل / كل
half|نصف
i|أنا
you|أنت / أنتم
he|هو
she|هي
it|هو / هي (لغير العاقل)
we|نحن
they|هم
me|ني / لي
him|ـه / له
her|ـها / لها
us|نا / لنا
them|ـهم / لهم
my|ـي (ملكي)
your|ـك (ملكك)
his|ـه (ملكه)
its|ـه / ـها (لغير العاقل)
our|ـنا (ملكنا)
their|ـهم (ملكهم)
this|هذا / هذه
that|ذلك / أن / الذي
these|هؤلاء / هذه
those|أولئك / تلك
who|من / الذي (للعاقل)
whom|من / الذي (مفعول)
whose|الذي يخصه / لمن
which|الذي / التي / أيّ
what|ماذا / ما
why|لماذا
how|كيف
where|أين / حيث
whether|ما إذا كان
is|يكون (فعل مساعد)
are|يكونون (فعل مساعد)
was|كان
were|كانوا
be|يكون
been|كان (تصريف ثالث)
being|كائن / كونه / حالة
am|أكون
do|يفعل
does|يفعل (للمفرد)
did|فعل (ماضي)
done|منجز / تم
have|يملك / فعل مساعد
has|يملك / فعل مساعد (للمفرد)
had|كان لديه / فعل مساعد ماضي
will|سوف
would|سوف (في الماضي) / كان سـ
can|يستطيع
could|استطاع / يمكن أن
may|قد / ربما
might|قد / ربما (احتمال أضعف)
must|يجب
should|ينبغي / يجب
ought|ينبغي
shall|سوف
not|لا / ليس
no|لا / ليس هناك
yes|نعم
there|هناك
here|هنا
now|الآن
today|اليوم
ago|منذ (في الماضي)
again|مرة أخرى
once|مرة واحدة / بمجرد أن
twice|مرتين
able|قادر
ability|قدرة
absolute|مطلق / تام
absolutely|تمامًا / بالتأكيد
absorbed|مستغرق / منغمس
absorption|استغراق / امتصاص
academic|أكاديمي / دراسي
accept|يقبل
access|وصول / إمكانية الوصول
accessible|سهل الوصول / متاح للجميع
accident|حادث / صدفة
accompany|يرافق
according|وفقًا لـ
account|حساب
accumulate|يتراكم / يجمع
accumulated|متراكم
accuracy|دقة
accurate|دقيق / صحيح
achieve|يحقق / ينجز
achievement|إنجاز
acidification|تحمّض (زيادة الحموضة)
acknowledge|يعترف بـ / يقر بـ
act|يتصرف / فعل
action|فعل / إجراء
active|نشيط / فعّال
activism|نشاط (في قضايا عامة)
activist|ناشط
activity|نشاط
actual|فعلي / حقيقي
actually|في الواقع
adapt|يتكيف
add|يضيف
addition|إضافة
additional|إضافي
address|يعالج (مشكلة) / عنوان
adjective|صفة
admit|يعترف
admittedly|من المسلّم به / يجب الاعتراف
adolescent|مراهق
adopt|يتبنى
adult|شخص بالغ
advantage|ميزة
adventure|مغامرة
adverb|ظرف
adverbial|ظرفي / تعبير ظرفي
advertising|الإعلان
advertisement|إعلان
advice|نصيحة
advise|ينصح
advocacy|دفاع / مناصرة
advocate|مؤيد / يدعو إلى
affect|يؤثر على
affordable|في متناول اليد / سعره مناسب
afternoon|بعد الظهر
afterwards|بعد ذلك
age|عمر / عصر
agency|القدرة على الفعل والاختيار / وكالة
aggressive|عدواني
agree|يوافق
agreement|اتفاق / موافقة
agriculture|زراعة
aim|يهدف / هدف
air|هواء
alarm|ينذر / يقلق / إنذار
alarming|مقلق / مثير للقلق
alone|وحده
already|بالفعل
algorithm|خوارزمية
amazing|مدهش
amount|كمية
analysis|تحليل
analytical|تحليلي
analyze|يحلل
ancient|قديم / أثري
answer|إجابة / يجيب
anxiety|قلق
anything|أي شيء
appear|يظهر / يبدو
application|تطبيق
apply|يطبق / يتقدم
appreciate|يقدّر
approach|طريقة / نهج
appropriate|مناسب
app|تطبيق (على الموبايل)
arabesque|الأرابيسك (زخرفة)
archaeological|أثري
archive|أرشيف
arctic|القطب الشمالي
area|منطقة
arena|ساحة / مجال
argue|يجادل / يرى أن
argument|حجة / جدال
argumentative|جدلي / حِجاجي
arid|جاف / قاحل
arrange|يرتب
arrive|يصل
art|فن
article|مقال
artifact|قطعة أثرية
artefact|قطعة أثرية
artist|فنان
ask|يسأل / يطلب
aspect|جانب
assess|يقيّم
assessment|تقييم / اختبار
assume|يفترض
assumption|افتراض
atmosphere|الغلاف الجوي / جو
attention|انتباه
attitude|موقف / اتجاه
attract|يجذب
attractive|جذاب
audience|جمهور
audio|صوتي / تسجيل صوتي
authentic|أصيل / حقيقي
autoplay|تشغيل تلقائي
available|متاح
average|متوسط
avoid|يتجنب
aversion|نفور / كراهية
aware|مدرك / واعٍ
awareness|وعي
away|بعيدًا
background|خلفية
bad|سيئ
balance|توازن
balanced|متوازن
ban|يحظر / يمنع
bank|بنك / ضفة (نهر)
barrier|عائق / حاجز
base|يبني على / قاعدة
based|مبني على
battery|بطارية
bear|يتحمل
become|يصبح
bedtime|وقت النوم
begin|يبدأ
behavior|سلوك
behaviour|سلوك
belief|اعتقاد
believe|يعتقد / يصدق
belong|ينتمي
belonging|انتماء
benefit|فائدة / يستفيد
beneficial|مفيد
best|الأفضل
better|أفضل
bias|تحيز
biased|متحيز
big|كبير
billion|مليار
biodiversity|التنوع البيولوجي
bird|طائر
black|أسود
blanks|فراغات
bleaching|ابيضاض (فقدان اللون)
blind|أعمى
blog|مدونة
body|جسم / متن (الموضوع)
bold|عريض / جريء
book|كتاب
boost|يعزز / يرفع
boundary|حد / حدود
brain|مخ / دماغ
brainstorm|عصف ذهني
brand|علامة تجارية / ماركة
branded|يحمل علامة تجارية
bread|خبز
break|استراحة / يكسر
breakfast|إفطار
breath|نَفَس
breathing|تنفّس
breathtaking|يخطف الأنفاس / مذهل
brisk|سريع / نشيط
broadcast|بث / إذاعة
build|يبني
building|مبنى
burn|يحرق
burning|احتراق / حارق
business|عمل تجاري / شركة
buy|يشتري
buying|الشراء
calligraphy|فن الخط العربي
calm|هادئ
campaign|حملة
capacity|قدرة / سعة
capture|يلتقط / يأسر
carbon|كربون
care|يهتم / رعاية
careful|حريص / دقيق
carefully|بعناية
careless|مهمل
carry|يحمل
carved|منحوت
case|حالة / قضية
catchy|جذاب / سهل التذكر
category|فئة
cause|سبب / يسبب
caution|حذر
cautious|حذر
celebrity|شخص مشهور
century|قرن
certain|مؤكد / معين
certainty|يقين / تأكيد
challenge|تحدٍّ / يتحدى
challenging|صعب / يمثل تحديًا
chance|فرصة
change|تغيير / يغير
check|يتحقق / يراجع
chemical|مادة كيميائية
choice|اختيار
choose|يختار
chronological|مرتب زمنيًا
citizen|مواطن
city|مدينة
civilization|حضارة
claim|ادعاء / رأي / يدعي
clause|جملة فرعية / شبه جملة
clean|نظيف / ينظف
clear|واضح
clearly|بوضوح
clever|ذكي / ماكر
climate|مناخ
clock|ساعة
close|يغلق / قريب
closely|عن قرب / بدقة
coal|فحم
coastal|ساحلي
cognitive|معرفي / ذهني (متعلق بالتفكير)
collaboration|تعاون
collaborative|تعاوني
collect|يجمع
collection|مجموعة
collective|جماعي
collectivist|جماعي (ثقافة تقدّم الجماعة)
colossal|ضخم جدًا
colorized|ملوّن
column|عمود
combine|يدمج / يربط
come|يأتي
comfort|راحة
comfortable|مريح
common|شائع / مشترك
communicate|يتواصل / ينقل
communication|تواصل
community|مجتمع (محلي)
company|شركة
compare|يقارن
comparison|مقارنة
compete|يتنافس
competition|مسابقة / منافسة
competitive|تنافسي
complain|يشتكي
complaint|شكوى
complete|كامل / يكمل
completely|تمامًا
complex|معقد
comprehension|فهم / استيعاب
concentrate|يركز
concentration|تركيز
concept|مفهوم
concern|قلق / اهتمام
conclusion|خاتمة / استنتاج
conclusive|حاسم / قاطع
concession|تنازل / اعتراف بالرأي الآخر
condition|حالة / شرط
conditional|شرطي (جملة شرطية)
confidence|ثقة
confident|واثق
confusion|ارتباك / خلط
connect|يربط / يتصل
connection|صلة / ارتباط
conscious|واعٍ
consensus|إجماع
consequence|نتيجة / عاقبة
conservation|الحفاظ / الصيانة (للآثار والبيئة)
consider|يفكر في / يعتبر
considerably|بشكل كبير
consistent|ثابت / متسق
consistently|باستمرار / بثبات
conspiracy|مؤامرة
constant|مستمر
construct|يبني / يكوّن
construction|بناء / تشييد
consume|يستهلك
consumer|مستهلك
consumption|استهلاك
contain|يحتوي
contemporary|معاصر
content|محتوى
context|سياق
continent|قارة
continue|يستمر
contrast|تباين / يقارن
contribute|يساهم
control|سيطرة / يتحكم
convenient|مريح / ملائم
convert|يحوّل
convince|يقنع
convincing|مقنع
cool|بارد / لطيف
coping|التكيف / التعامل مع
coptic|قبطي
copy|نسخة / ينسخ
coral|مرجان
correct|صحيح / يصحح
cost|تكلفة / يكلف
counseling|إرشاد نفسي
countdown|عدّ تنازلي
counter-argument|حجة مضادة
counterargument|حجة مضادة
country|دولة / ريف
crisis|أزمة
critical|نقدي / حرج
critically|بشكل نقدي
crop|محصول
crowd|زحام / حشد
crowded|مزدحم
cultural|ثقافي
culture|ثقافة
curated|منسَّق / مُختار بعناية
curation|تنسيق واختيار المعروضات
curator|أمين المتحف (المسؤول عن المعروضات)
curious|فضولي
current|حالي
currently|حاليًا
curtain|ستارة
cycle|دورة / يركب الدراجة
cycling|ركوب الدراجات
daily|يومي
damage|ضرر / يتلف
danger|خطر
dangerous|خطير
data|بيانات
date|تاريخ
dawn|فجر
day|يوم
deal|يتعامل
debate|مناظرة / جدل
decade|عقد (عشر سنوات)
decide|يقرر
decision|قرار
decorate|يزيّن
decoration|زينة / ديكور
deep|عميق
deeper|أعمق
deeply|بعمق
defeat|هزيمة
defend|يدافع عن
define|يعرّف
definition|تعريف
degree|درجة
delete|يحذف
deliberate|متعمد / مقصود
delicate|رقيق / هش
demand|طلب / يطلب بإصرار
depression|اكتئاب
describe|يصف
design|تصميم / يصمم
desirable|مرغوب فيه
desire|رغبة
destroy|يدمر
detail|تفصيل
determine|يحدد
determination|إصرار / عزيمة
determined|مصمم / عازم
develop|يطوّر / ينمو
development|تطور / تنمية
device|جهاز
diary|مذكرات / يوميات
diet|نظام غذائي
difference|فرق
difficult|صعب
difficulty|صعوبة
digital|رقمي
direct|مباشر
disaster|كارثة
disastrous|كارثي
discover|يكتشف
discovery|اكتشاف
discuss|يناقش
discussion|مناقشة
discursive|نقاشي (يعرض آراء متعددة)
disempowering|مُضعِف / يسلب الإحساس بالقدرة
display|عرض / يعرض
distinguish|يميّز
distort|يشوّه / يحرّف
document|يوثّق / وثيقة
documentation|توثيق
domain|مجال
donate|يتبرع
drink|مشروب / يشرب
drive|يقود / يدفع
driver|سائق / دافع / محرك
drought|جفاف
dry|جاف
due|بسبب (due to)
duration|مدة
dynasty|أسرة حاكمة
earth|الأرض
easily|بسهولة
easy|سهل
eat|يأكل
economic|اقتصادي
economy|اقتصاد
ecosystem|نظام بيئي
edit|يعدّل / يحرر
education|تعليم
educational|تعليمي
effect|تأثير / نتيجة
effective|فعّال
effectively|بفعالية
efficiency|كفاءة
efficient|كفء
effort|مجهود
effortless|بلا مجهود / سهل
electricity|كهرباء
electronic|إلكتروني
elegant|أنيق
eliminate|يقضي على / يزيل
embrace|يتقبل / يحتضن
emission|انبعاث
emotion|عاطفة / شعور
emotional|عاطفي / انفعالي
emphasis|تأكيد / تركيز
employer|صاحب عمل
encourage|يشجع
end|نهاية / ينهي
endorphin|إندورفين (هرمون السعادة)
energy|طاقة
engagement|انخراط / مشاركة / تفاعل
engaging|جذاب / ممتع
engineer|مهندس
enigmatic|غامض
enjoy|يستمتع
enjoyable|ممتع
enjoyment|استمتاع
enormous|هائل
enough|كافٍ
ensure|يضمن
entire|كامل
entirely|بالكامل
entrance|مدخل
environment|بيئة
environmental|بيئي
equal|متساوٍ
equally|بالتساوي
era|عصر / حقبة
error|خطأ
especially|خاصة / بشكل خاص
essay|مقال (موضوع تعبير)
essential|أساسي / ضروري
establish|يؤسس
evaluate|يقيّم
evaluation|تقييم
evaluative|تقييمي
event|حدث / فعالية
eventually|في النهاية
everyday|يومي
evidence|دليل
exaggerated|مبالغ فيه
exam|امتحان
examine|يفحص / يدرس
example|مثال
excavation|تنقيب / حفر أثري
excessive|مفرط / زائد عن الحد
excited|متحمس
exciting|مثير
excuse|عذر
exercise|تمرين / رياضة
exert|يمارس (ضغطًا/تأثيرًا)
exhausted|منهك
exhausting|مرهق
exhibition|معرض
exist|يوجد
existence|وجود
expect|يتوقع
expectation|توقع
expensive|غالي
experience|خبرة / تجربة
experiment|تجربة علمية
expert|خبير
explain|يشرح
explanation|شرح / تفسير
explore|يستكشف
exposure|تعرّض
express|يعبّر
expression|تعبير
extinction|انقراض
extract|مقتطف / يستخرج
extreme|متطرف / شديد
extremely|للغاية
face|وجه / يواجه
fact|حقيقة
factor|عامل
fail|يفشل
failure|فشل
fair|عادل / معرض
fake|مزيف
fall|يسقط / يقع
false|خاطئ / زائف
familiar|مألوف
family|أسرة / عائلة
famous|مشهور
far|بعيد / بكثير
farm|مزرعة
fashionable|عصري / على الموضة
fast|سريع
fat|دهون
fatigue|إرهاق
fear|خوف / يخاف
feature|سمة / ميزة
feel|يشعر
feeling|شعور
fertile|خصب
festival|مهرجان / عيد
figure|رقم / شخصية / يفهم
fill|يملأ
final|نهائي
find|يجد
finding|نتيجة (بحث)
fine|جيد / غرامة
finish|ينهي
fire|نار / حريق
fit|لائق بدنيًا / يناسب
fitness|لياقة
flaw|عيب
flexibility|مرونة
flexible|مرن
flood|فيضان
flow|التدفق (حالة الاستغراق التام)
focus|تركيز / يركز
follow|يتبع
food|طعام
force|قوة / يجبر
forget|ينسى
form|شكل / يكوّن / استمارة
formal|رسمي
fossil|أحفوري
foundation|أساس
founded|تأسس
fraction|جزء صغير / كسر
fragile|هش / قابل للكسر
frame|إطار
framing|تأطير / طريقة عرض الموضوع
free|حر / مجاني
freedom|حرية
fresh|طازج
friend|صديق
friendly|ودود
fronting|التقديم (تقديم كلمة لأول الجملة)
fruit|فاكهة
fuel|وقود
fulfilling|مُرضٍ / يشعرك بالإنجاز
full|ممتلئ / كامل
fully|بالكامل
function|وظيفة
future|مستقبل
gain|يكسب
gaming|ألعاب الفيديو
gap|فجوة
gas|غاز
gatekeeper|حارس البوابة / المتحكم في المعلومات
generation|جيل
generosity|كرم
generous|كريم
gentle|لطيف / هادئ
genuine|حقيقي / صادق
genuinely|بصدق / حقًا
geothermal|حرارة جوفية
gerund|اسم الفعل (فعل + ing)
gist|الفكرة العامة
give|يعطي
glacier|نهر جليدي
glance|نظرة سريعة
global|عالمي
goal|هدف
golden|ذهبي
good|جيد
government|حكومة
gracefully|بلباقة / بأناقة
gradually|تدريجيًا
grain|حبوب
grammar|قواعد
grand|عظيم / كبير
great|عظيم
greater|أكبر
greenhouse|صوبة / الاحتباس الحراري
grid|شبكة (كهرباء)
group|مجموعة
grow|ينمو / يزرع
growth|نمو
guide|مرشد / دليل
guideline|توجيه / إرشاد
habit|عادة
habitat|موطن (بيئة الكائن)
happen|يحدث
happiness|سعادة
happy|سعيد
hard|صعب / بجد
harm|ضرر / يضر
harmful|ضار
harness|يسخّر / يستغل
harvest|حصاد
hashtag|هاشتاج
hate|يكره
headline|عنوان رئيسي
health|صحة
healthy|صحي
heat|حرارة
heater|سخان
heavily|بشكل كبير
heavy|ثقيل
hedging|التحوط (استخدام لغة حذرة غير قاطعة)
help|يساعد
helpful|مفيد
heritage|تراث
hide|يخفي
hieroglyph|حرف هيروغليفي
hieroglyphic|هيروغليفي
high|عالي
highlight|يبرز / أبرز لقطة
historian|مؤرخ
historical|تاريخي
history|تاريخ
hobby|هواية
home|منزل
homeless|بلا مأوى
honest|صادق
hope|أمل / يأمل
hormone|هرمون
host|مقدّم / مضيف
hour|ساعة
house|منزل / يضم
household|أسرة / منزل
human|إنسان / بشري
humanity|البشرية
hurricane|إعصار
hydro|مائي
hydroelectric|كهرومائي
hydrogen|هيدروجين
hypostyle|ذو أعمدة (بهو الأعمدة)
idea|فكرة
ideal|مثالي
identify|يحدد / يتعرف على
identity|هوية
ignore|يتجاهل
illustrate|يوضح
image|صورة
imagine|يتخيل
immediate|فوري
immediately|فورًا
impact|تأثير
important|مهم
impose|يفرض
impossible|مستحيل
impression|انطباع
impressionable|سهل التأثر
impressive|مثير للإعجاب
improve|يحسّن
impulse|اندفاع
include|يشمل / يتضمن
inclusive|شامل (يشمل الجميع)
income|دخل
increase|يزيد / زيادة
increasingly|بشكل متزايد
independent|مستقل
independently|باستقلالية / وحدك
indicate|يشير
individual|فرد / فردي
individualistic|فردي (ثقافة تقدّم الفرد)
industrial|صناعي
industry|صناعة
infer|يستنتج
infinite|لا نهائي
infinitive|المصدر (to + فعل)
influence|تأثير / يؤثر
information|معلومات
informational|معلوماتي / تثقيفي
infrastructure|بنية تحتية
initial|مبدئي / أولي
initiative|مبادرة
innovation|ابتكار
innovative|مبتكر
inquiry|بحث / استقصاء
inscribed|منقوش
inscription|نقش
insist|يصر
inspire|يُلهم
inspiring|ملهم
install|يركّب
instance|مثال (for instance: على سبيل المثال)
instead|بدلًا من ذلك
instinctively|غريزيًا
instrument|آلة (موسيقية)
intake|كمية الاستهلاك
intense|مكثف / شديد
intensifier|كلمة مُقوِّية (تزيد قوة المعنى)
intensity|شدة / قوة
intention|نية
interactive|تفاعلي
interest|اهتمام
interfere|يتدخل / يعيق
intermittency|تقطّع (عدم الاستمرار)
internal|داخلي
international|دولي
interpret|يفسّر
interpretation|تفسير
interpreter|مترجم فوري
introduce|يقدم / يُدخل
invest|يستثمر
investment|استثمار
invite|يدعو
involve|يتضمن / يشمل
irreversible|لا رجعة فيه
issue|قضية / مشكلة
item|عنصر / غرض
jacket|جاكيت
job|وظيفة
join|ينضم
journey|رحلة
judge|حَكَم / يحكم
judgment|حُكم / رأي
justify|يبرّر
justification|تبرير
keep|يحتفظ / يستمر
kinetic|حركي
know|يعرف
knowledge|معرفة
label|ملصق / بطاقة
lack|نقص / يفتقر
landmark|معلم بارز
landscape|منظر طبيعي / مشهد
language|لغة
large|كبير
latest|الأحدث
law|قانون
lead|يقود / يؤدي إلى
leader|قائد
leaflet|منشور / نشرة إعلانية
lean|قليل الدهن
leapfrog|يقفز فوق (يتخطى مرحلة)
learn|يتعلم
leftover|بقايا الطعام
leisure|وقت الفراغ / الترفيه
lesson|درس
level|مستوى
life|حياة
lifelong|مدى الحياة
lifestyle|أسلوب الحياة
light|ضوء / خفيف
lightbulb|مصباح كهربائي
limit|حد / يحد من
limitation|قيد / حد
limited|محدود
link|رابط / يربط
literacy|محو الأمية / الثقافة (media literacy: الوعي الإعلامي)
literary|أدبي
live|يعيش / مباشر
lives|حيوات (جمع حياة)
loyalty|ولاء
local|محلي
locus|موضع / مركز (locus of control: مركز التحكم)
logo|شعار
loneliness|وحدة
long|طويل
look|ينظر / يبدو
lose|يخسر / يفقد
loss|خسارة
lot|كثير
loud|عالي الصوت
love|حب / يحب
low|منخفض
lying|كاذب / مستلقٍ
magazine|مجلة
main|رئيسي
maintain|يحافظ على
major|كبير / رئيسي
make|يصنع / يجعل
manage|يدير / يتمكن من
manipulated|متلاعب به
manufacturing|التصنيع
market|سوق
masterpiece|تحفة فنية
massive|ضخم
match|يطابق / يوصّل
matter|يهم / مسألة
mean|يعني
meaning|معنى
meaningful|ذو معنى / هادف
measurable|قابل للقياس
measure|يقيس / إجراء
media|وسائل الإعلام
medieval|من العصور الوسطى
meditation|تأمل
melt|يذوب
melting|ذوبان
memorable|لا يُنسى
memory|ذاكرة / ذكرى
mental|عقلي / نفسي
mention|يذكر
merely|مجرد / فقط
message|رسالة
meter|متر
milestone|علامة فارقة / حدث مهم
million|مليون
mind|عقل / يمانع
mindful|واعٍ / منتبه
mindfulness|اليقظة الذهنية
minimum|الحد الأدنى
minor|قاصر / ثانوي
minute|دقيقة
misinformation|معلومات مضللة
misleading|مضلل
mistake|خطأ
misunderstand|يسيء الفهم
modal|فعل ناقص (modal verb)
moderate|معتدل
modern|حديث
moment|لحظة
money|مال / فلوس
monument|أثر / نصب تذكاري
mood|مزاج
morning|صباح
motivate|يحفّز
motivated|متحمس / لديه دافع
motivation|دافع / حافز
mould|قالب
move|يتحرك / ينقل
movement|حركة
multilingual|متعدد اللغات
multiple|متعدد
museum|متحف
music|موسيقى
musician|موسيقي
myth|خرافة / أسطورة
narrative|سرد / قصة
narrator|الراوي
national|قومي / وطني
natural|طبيعي
nature|طبيعة
necessity|ضرورة
need|يحتاج / حاجة
negative|سلبي
neighborhood|حي
nervous|متوتر
network|شبكة
neural|عصبي
neutral|محايد
new|جديد
news|أخبار
noticeable|ملحوظ
notification|إشعار
nostalgia|حنين للماضي
noun|اسم
nudge|دفعة خفيفة / توجيه لطيف
number|عدد / رقم
nutrition|تغذية
nutritionist|أخصائي تغذية
nutritiously|بشكل مغذٍّ
object|شيء / غرض
objective|موضوعي / هدف
obligation|التزام
observe|يلاحظ
obstacle|عقبة
occur|يحدث
ocean|محيط
offer|يقدم / عرض
offline|بدون إنترنت / خارج الإنترنت
offshore|بحري (بعيد عن الشاطئ)
oil|بترول / زيت
old|قديم / كبير في السن
online|على الإنترنت
open|يفتح / مفتوح
opinion|رأي
opportunity|فرصة
opposite|عكس / مقابل
opposing|معارض
optimistic|متفائل
orchestra|أوركسترا (فرقة موسيقية)
order|ترتيب / يطلب
ordinary|عادي
organize|ينظم
origin|أصل
original|أصلي
outcome|نتيجة
outdoor|في الهواء الطلق
outlet|منفذ / وسيلة
overall|بشكل عام / إجمالي
overbuying|الشراء الزائد
overspending|الإنفاق الزائد
overwhelmed|مُثقَل / مغمور بالضغط
ownership|ملكية / تحمّل المسؤولية
package|عبوة / طرد
painting|لوحة / رسم
palace|قصر
panel|لوح (ألواح شمسية)
papyrus|بردية / ورق البردي
paragraph|فقرة
parent|والد / والدة
park|حديقة
part|جزء
participate|يشارك
participation|مشاركة
participial|اسمي (من اسم الفاعل/المفعول)
participle|اسم فاعل أو مفعول (التصريف)
particular|خاص / معين
particularly|خاصة / على وجه الخصوص
partner|شريك / زميل
passive|سلبي / مبني للمجهول
past|ماضٍ
pattern|نمط
pay|يدفع
peak|قمة
pedal|دواسة الدراجة / يبدّل
peer|زميل / نظير
people|ناس
percentage|نسبة مئوية
perfect|مثالي / تام
perform|يؤدي
performance|أداء
period|فترة
permanent|دائم
permanently|بشكل دائم
persevere|يثابر
person|شخص
personal|شخصي
personality|شخصية
perspective|منظور / وجهة نظر
persuade|يقنع
persuasive|مقنع / إقناعي
pharaoh|فرعون
phone|هاتف
photo|صورة
photograph|صورة فوتوغرافية
photovoltaic|كهروضوئي
phrase|عبارة
physical|جسدي / بدني
picture|صورة
place|مكان / يضع
plan|خطة / يخطط
planet|كوكب
platform|منصة
play|يلعب / مسرحية
point|نقطة / يشير
policy|سياسة
polite|مهذب
pollution|تلوث
poor|فقير / ضعيف
popular|مشهور / محبوب
popularity|شعبية
position|موقف / موقع
positive|إيجابي
possess|يمتلك
possibility|احتمال / إمكانية
possible|ممكن
post|منشور / ينشر
potential|إمكانية / محتمل
power|قوة / طاقة / يزود بالطاقة
powerful|قوي
practical|عملي
practice|ممارسة / يتدرب
predict|يتنبأ
predictor|مؤشر / متنبئ
prefer|يفضل
preference|تفضيل
prehistory|عصور ما قبل التاريخ
preparedness|الاستعداد
present|يقدم / الحاضر / حالي
presentation|عرض تقديمي
preserve|يحفظ / يحافظ على
preservation|الحفاظ / الصون
pressure|ضغط
price|سعر
pride|فخر
primary|أساسي / رئيسي
prioritize|يعطي الأولوية
priority|أولوية
private|خاص
problem|مشكلة
process|عملية
processed|مُصنَّع (طعام)
produce|ينتج
product|منتج
production|إنتاج
professional|مهني / محترف
profit|ربح / يربح
program|برنامج
progress|تقدم
project|مشروع
promote|يروّج / يعزز
proof|دليل
proper|مناسب / سليم
proponent|مؤيد
protect|يحمي
protein|بروتين
proud|فخور
prove|يثبت
provide|يقدم / يوفر
psychological|نفسي
psychologist|عالم / أخصائي نفسي
public|عام / الجمهور
purchase|شراء / يشتري
purpose|غرض / هدف
push|يدفع
pyramid|هرم
quality|جودة
question|سؤال
quickly|بسرعة
quiet|هادئ
quietly|بهدوء
rain|مطر
rainstorm|عاصفة ممطرة
ram|كبش
rank|يرتب / رتبة
rapid|سريع
rapidly|بسرعة
rate|معدل
reach|يصل إلى
reaction|رد فعل
read|يقرأ
reader|قارئ
real|حقيقي
realistic|واقعي
reality|الواقع
realize|يدرك
reason|سبب
reasoning|تعليل / استدلال
recognize|يتعرف على
recommend|يوصي
recommendation|توصية
record|سجل / يسجل
recording|تسجيل
recover|يتعافى
recovery|تعافٍ / استشفاء
recycle|يعيد التدوير
recycling|إعادة التدوير
reduce|يقلل
reduction|تخفيض / تقليل
reef|شعاب مرجانية
reel|بكرة / مقطع (highlight reel: أبرز اللقطات)
reflect|يعكس / يتأمل
reflection|تأمل / انعكاس
reflective|تأملي
refrigerator|ثلاجة
refute|يفنّد / يدحض
region|منطقة / إقليم
regulation|تنظيم / لائحة
rehearsal|بروفة / تدريب قبل العرض
reign|فترة حكم
relationship|علاقة
relax|يسترخي
relaxation|استرخاء
relaxing|مريح
release|يطلق / إفراز
relevant|ذو صلة
reliability|موثوقية
reliable|موثوق
relief|راحة / ارتياح
remain|يظل / يبقى
remarkable|رائع / لافت
remember|يتذكر
remove|يزيل
renewable|متجدد
replace|يستبدل
replicate|يكرر / يستنسخ
report|تقرير / يبلّغ
reported|منقول (reported speech: الكلام المنقول)
represent|يمثل
representative|ممثل / مندوب
require|يتطلب
research|بحث
resilience|المرونة النفسية / القدرة على التعافي
resist|يقاوم
resource|مورد
respect|احترام
respond|يستجيب / يرد
response|استجابة / رد
responsibility|مسؤولية
responsible|مسؤول
rest|راحة / باقي
restore|يرمم / يستعيد
restrict|يقيد
restriction|قيد
result|نتيجة
reveal|يكشف
review|مراجعة / نقد (لكتاب أو منتج)
rhetorical|بلاغي
right|صحيح / حق
rise|يرتفع / ارتفاع
risk|خطر / مخاطرة
river|نهر
role|دور
routine|روتين
royal|ملكي
rule|قاعدة / يحكم
safe|آمن
safety|سلامة
sale|تخفيضات / بيع
salt|ملح
sandstone|حجر رملي
satisfaction|رضا
satisfied|راضٍ
save|يوفر / ينقذ
saving|توفير
say|يقول
scale|حجم / مقياس
school|مدرسة
science|علم
scientific|علمي
scientist|عالم
screen|شاشة
scroll|يتصفح بالتمرير
scrolling|التمرير (على الشاشة)
sea|بحر
secrecy|سرية
section|قسم
sedentary|خامل / قليل الحركة
see|يرى
seem|يبدو
select|يختار
selective|انتقائي
self|نفس / ذات
self-efficacy|الكفاءة الذاتية
self-esteem|تقدير الذات
self-image|صورة الذات
sell|يبيع
sense|إحساس / معنى
sentence|جملة
series|مسلسل / سلسلة
serious|خطير / جاد
setting|بيئة / مكان
severe|شديد
shade|ظل
shaded|مظلل
shape|يشكّل / شكل
share|يشارك / حصة
shift|تحول / يتغير
shimmer|يتلألأ
shop|محل / يتسوق
shopping|التسوق
shortage|نقص
show|يُظهر / برنامج
side|جانب
sign|علامة / لافتة
significance|أهمية
significant|مهم / كبير
significantly|بشكل ملحوظ / كبير
silence|صمت
similar|مشابه
simile|تشبيه
simple|بسيط
simply|ببساطة
single|واحد / فردي
site|موقع
situation|موقف / حالة
size|حجم
skill|مهارة
skincare|العناية بالبشرة
sleep|نوم / ينام
slogan|شعار (جملة إعلانية)
slow|بطيء
small|صغير
smart|ذكي
smoothie|سموذي (عصير مخفوق)
social|اجتماعي
society|مجتمع
socioeconomic|اجتماعي اقتصادي
solar|شمسي
solution|حل
solve|يحل
source|مصدر
space|مساحة / فضاء
speak|يتكلم
speaker|متحدث
species|نوع (من الكائنات)
specific|محدد
speed|سرعة
spend|يقضي (وقت) / ينفق
sphinx|أبو الهول
sport|رياضة
spread|ينتشر / انتشار
stability|استقرار
stable|مستقر
stage|مرحلة / مسرح
staircase|درج / سلم
standard|معيار
state|يذكر / حالة / دولة
statement|عبارة / بيان
statistic|إحصائية
statue|تمثال
stay|يبقى
step|خطوة
stillness|سكون
stone|حجر
stop|يتوقف / يوقف
storage|تخزين
store|يخزن / متجر
story|قصة
storyteller|راوي القصص / حكّاء
storytelling|سرد القصص
strategy|استراتيجية
strength|قوة / نقطة قوة
strengthen|يقوي
stress|ضغط / توتر
stressful|مُجهِد / مسبب للتوتر
stressor|مصدر ضغط
strong|قوي
strongly|بقوة
structural|هيكلي / بنيوي
structure|هيكل / بنية
struggle|يكافح / يعاني
student|طالب
study|دراسة / يذاكر
style|أسلوب
subject|موضوع / فاعل
submerged|غارق / مغمور بالماء
success|نجاح
successful|ناجح
sudden|مفاجئ
suddenly|فجأة
sugar|سكر
suggest|يقترح / يشير إلى
summarize|يلخص
summary|ملخص
summative|ختامي (تقييم نهائي)
sun|شمس
sunlight|ضوء الشمس
supermarket|سوبرماركت
supply|إمداد / يوفر
support|يدعم / دعم
suppression|إخفاء / قمع
surprise|مفاجأة
surprising|مفاجئ
survey|استطلاع رأي
survive|ينجو / يستمر
sustainability|الاستدامة
sustainable|مستدام
swim|يسبح
swimming|السباحة
symbol|رمز
symptom|عَرَض (مرض)
synthesized|مُجمَّع ومُركَّب
system|نظام
table|جدول / ترابيزة
take|يأخذ
talent|موهبة
talented|موهوب
target|هدف / يستهدف
task|مهمة
taste|طعم / يتذوق
tax|ضريبة
teach|يعلّم
team|فريق
teamwork|العمل الجماعي
technique|أسلوب / تقنية
technology|تكنولوجيا
teenage|خاص بالمراهقة
teenager|مراهق
temperature|درجة حرارة
temple|معبد
temptation|إغراء
tendency|ميل / نزعة
tense|زمن (في القواعد) / متوتر
term|مصطلح / فصل دراسي
text|نص
theory|نظرية
think|يفكر / يعتقد
thinking|تفكير
thought|فكرة
thousand|ألف
threat|تهديد
threaten|يهدد
tick|علامة صح
time|وقت
timer|مؤقت
tiredness|تعب
tired|متعب
together|معًا
tomb|مقبرة / ضريح
tone|نبرة
tool|أداة
top|قمة / أعلى
topic|موضوع
total|إجمالي
tough|صعب / قاسٍ
tour|جولة
tourist|سائح
trace|أثر / يتتبع
track|يتتبع / مسار
tradition|تقليد
traditional|تقليدي
trail|درب / ممر
train|يدرّب / قطار
transform|يحوّل
transition|تحول / انتقال
translate|يترجم
trap|يحبس / فخ
travel|يسافر
treasure|كنز
trend|يصبح رائجًا / اتجاه
trick|خدعة
trip|رحلة
true|صحيح
trust|يثق
truth|حقيقة
try|يحاول / يجرب
turbine|توربين
turn|يتحول / دور
type|نوع
uncertain|غير متأكد
uncertainty|عدم يقين
underestimate|يستهين / يقلل من شأن
underestimated|مُستهان به / غير مُقدَّر كفاية
underline|يضع خطًا تحت
understand|يفهم
understanding|فهم
uneven|غير منتظم
unexpected|غير متوقع
unfair|غير عادل
unfamiliar|غير مألوف
unforgettable|لا يُنسى
uniform|زي موحد
unique|فريد
unit|وحدة
unknown|مجهول
unnecessary|غير ضروري
unrealistic|غير واقعي
unreliable|غير موثوق
unsafe|غير آمن
unwillingness|عدم الرغبة
urban|حضري
urgency|إلحاح / استعجال
urgent|عاجل
use|يستخدم / استخدام
useful|مفيد
user|مستخدم
valuable|قيّم
value|قيمة / يقدّر
variety|تنوع
various|متنوع
vegetable|خضار
verb|فعل
verify|يتحقق من
version|نسخة
video|فيديو
view|رأي / منظر / يرى
viewer|مشاهد
viewpoint|وجهة نظر
viral|منتشر بسرعة (فيرال)
virality|سرعة الانتشار
virtual|افتراضي
visible|مرئي
visit|يزور / زيارة
visitor|زائر
visual|بصري
vivid|حي / واضح
voice|صوت
volunteer|متطوع / يتطوع
waste|هدر / يهدر / نفايات
watch|يشاهد
water|ماء
way|طريقة
weakness|نقطة ضعف
wealth|ثروة
weather|طقس
weekend|عطلة نهاية الأسبوع
weight|وزن
well-being|الرفاهية / الصحة الجيدة والسعادة
wellbeing|الرفاهية
well-known|مشهور
wildfire|حريق غابات
willpower|قوة الإرادة
win|يفوز
wind|رياح
wonder|يتساءل
word|كلمة
work|عمل / يعمل
worker|عامل
workshop|ورشة عمل
world|العالم
worldwide|حول العالم
worry|قلق / يقلق
worth|يستحق
write|يكتب
writer|كاتب
writing|كتابة
wrong|خطأ
year|سنة
young|شاب / صغير
youth|الشباب
zero|صفر
`

export const DICT = Object.fromEntries(
  RAW.trim().split('\n').map((l) => l.split('|')).filter((p) => p.length === 2).map(([k, v]) => [k.trim().toLowerCase(), v.trim()])
)
