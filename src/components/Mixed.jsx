/* ---------- Arabic text with English inside: keep each English run in LTR so it doesn't get scrambled ---------- */
export const HAS_AR = /[\u0600-\u06FF]/
const LAT_RUN = /(["“]?[A-Za-z✘✔✗✓][A-Za-z0-9✘✔✗✓…'’"“”.,!?:;()\[\]\/+=&%≠→\-–— ]*[A-Za-z0-9…'’"”.)!?\]✔✘✓✗])|([A-Za-z✘✔])/g
export function Mixed({ text }) {
  const t = String(text || '')
  if (!HAS_AR.test(t)) return <span dir="ltr">{t}</span>
  const out = []; let last = 0; let m
  LAT_RUN.lastIndex = 0
  while ((m = LAT_RUN.exec(t))) {
    let run = m[0]
    // don't let an English run swallow an unbalanced bracket ("… (were" / "were)")
    const open = (run.match(/\(/g) || []).length, close = (run.match(/\)/g) || []).length
    if (open > close) run = run.slice(0, run.lastIndexOf('(')).replace(/\s+$/, '')
    else if (close > open && run.indexOf(')') > 0) run = run.slice(0, run.indexOf(')'))
    if (!run.trim()) { continue }
    if (m.index > last) out.push(t.slice(last, m.index))
    run = run.replace(/\s+$/, '')
    out.push(<bdi key={m.index} dir="ltr" className={'en-run' + (run.length > 24 ? ' long' : ' short')}>{run}</bdi>)
    last = m.index + run.length
    LAT_RUN.lastIndex = last
  }
  if (last < t.length) out.push(t.slice(last))
  const firstAr = /^[^A-Za-z\u0600-\u06FF]*[\u0600-\u06FF]/.test(t)
  return <span dir={firstAr ? 'rtl' : 'ltr'} className={'mixed ' + (firstAr ? 'm-rtl' : 'm-ltr')}>{out}</span>
}

export const startsAr = (t) => /^[^A-Za-z\u0600-\u06FF]*[\u0600-\u06FF]/.test(String(t || ''))
