/* small helpers to keep content files readable */
export const p = (en, ar) => ({ en, ar })
export const q = (tag, q, qAr, a, aAr) => ({ tag, q, qAr, a, aAr })
export const mcq = (q, qAr, opts, ans, a, aAr) => ({ q, qAr, opts, ans, a, aAr })
export const tf = (s, sAr, a, j, jAr) => ({ s, sAr, a, j, jAr })
export const v = (w, ar, m, ex) => ({ w, ar, m, ex })
export const LISTEN_NOTE = 'الأسئلة دي معتمدة على تسجيل صوتي مش موجود نصه في كتاب الطالب. الأسئلة معروضة بترجمتها، والنص الكامل للتسجيل وإجاباته هيتضافوا هنا مع ملف نصوص الاستماع.'
