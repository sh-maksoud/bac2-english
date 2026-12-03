/* small helpers to keep content files readable */
export const p = (en, ar) => ({ en, ar })
export const q = (tag, q, qAr, a, aAr) => ({ tag, q, qAr, a, aAr })
export const mcq = (q, qAr, opts, ans, a, aAr) => ({ q, qAr, opts, ans, a, aAr })
export const tf = (s, sAr, a, j, jAr) => ({ s, sAr, a, j, jAr })
export const v = (w, ar, m, ex) => ({ w, ar, m, ex })
export const LISTEN_NOTE = 'نص التسجيل كامل بترجمته موجود فوق الأسئلة مباشرة (🎧 Listening Script). اقرأه أو استمع له ثم حل الأسئلة وقارن إجابتك بالحل.'
