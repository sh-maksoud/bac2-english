import { useEffect, useMemo, useState } from 'react'
import { Tap, SpeakBtn } from './Tap.jsx'
import { useStored, useArMode } from '../lib.js'
import { TWO5, READING, TRANSLATION, REPHRASE, STORY, ESSAYS } from '../data/exam.js'
import { MCQ_BANK } from '../data/exam2.js'
import { ALL_LESSONS } from '../data/index.js'
import { GRAMMAR } from '../data/grammar.js'

const L = 'abcde'
const norm = (s) => String(s || '').toLowerCase()
  .replace(/[’‘`]/g, "'").replace(/\bcan't\b/g, 'cannot').replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'s\b/g, ' is')
  .replace(/\((should)\)/g, '').replace(/[^a-z0-9؀-ۿ ]/g, ' ').replace(/[إأآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim()
const shuffle = (a) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]] } return x }

/* ---------- choose two ---------- */
function Two5({ it, n, reveal, onScore }) {
  const [pick, setPick] = useState([])
  const [done, setDone] = useState(false)
  const show = done || reveal
  const ok = pick.length === 2 && it.a.every((x) => pick.includes(x))
  useEffect(() => { if (onScore) onScore(ok ? 1 : 0) }, [ok])
  const toggle = (k) => { if (done) return; setPick((p) => (p.includes(k) ? p.filter((x) => x !== k) : p.length < 2 ? [...p, k] : [p[1], k])) }
  return (
    <li className="qa">
      <div className="qa-q"><span className="qn">{n}</span><div className="qa-main">
        <div className="q-row"><Tap text={it.q} as="div" className="q-text" /><SpeakBtn text={it.q} /></div>
        <ol className="opts" dir="ltr">
          {it.o.map((o, k) => {
            let c = 'opt'
            if (pick.includes(k)) c += ' picked'
            if (show && it.a.includes(k)) c += ' right'
            else if (show && pick.includes(k)) c += ' wrong'
            return <li key={k} className={c} onClick={() => toggle(k)}><span className="opt-l">{L[k]}</span> <Tap text={o} /></li>
          })}
        </ol>
        {!onScore && <button className="reveal" disabled={pick.length < 2 && !done} onClick={() => setDone(!done)}>{done ? 'Try again' : pick.length < 2 ? 'Choose 2 answers' : 'Check'}</button>}
        {show && <div className="answer"><div className={'verdict ' + (ok ? 'ok' : 'no')}>{ok ? '✔ Both correct!' : '✘ Correct answers: (' + it.a.map((x) => L[x]).join(') and (') + ')'}</div><Tap text={it.why} as="div" className="a-en" /></div>}
      </div></div>
    </li>
  )
}

/* ---------- MCQ (reading / mock) ---------- */
function MCQ({ q, o, a, n, reveal, onScore }) {
  const [pick, setPick] = useState(null)
  const show = reveal || (!onScore && pick != null)
  useEffect(() => { if (onScore) onScore(pick === a ? 1 : 0) }, [pick])
  return (
    <li className="qa">
      <div className="qa-q"><span className="qn">{n}</span><div className="qa-main">
        <div className="q-row"><Tap text={q} as="div" className="q-text" /><SpeakBtn text={q} /></div>
        <ol className="opts" dir="ltr">
          {o.map((t, k) => {
            let c = 'opt'
            if (pick === k) c += ' picked'
            if (show && k === a) c += ' right'
            else if (show && k === pick) c += ' wrong'
            return <li key={k} className={c} onClick={() => !reveal && setPick(k)}><span className="opt-l">{L[k]}</span> <Tap text={t} /></li>
          })}
        </ol>
      </div></div>
    </li>
  )
}

/* ---------- reading ---------- */
function ReadingTask({ r, reveal, onScore }) {
  const [sc, setSc] = useState({})
  useEffect(() => { if (onScore) onScore(Object.values(sc).reduce((a, b) => a + b, 0)) }, [sc])
  const [showAll, setShowAll] = useState(false)
  return (
    <section className="block">
      <header className="block-head"><h3 className="en-title" dir="ltr">📖 {r.title} <small>({r.text.split(/\s+/).length} words)</small></h3>
        {!onScore && <button className="mini" onClick={() => setShowAll(!showAll)}>{showAll ? 'Hide answers' : 'Show all answers'}</button>}</header>
      <div className="mex-text"><SpeakBtn text={r.text} id={'rd-' + r.id} label="Listen" />{r.text.split('\n\n').map((p, i) => <Tap key={i} text={p} as="p" />)}</div>
      <ol className="qa-list">{r.qs.map((x, i) => <MCQ key={i} {...x} n={i + 1} reveal={reveal || showAll} onScore={onScore ? (v) => setSc((s) => ({ ...s, [i]: v })) : null} />)}</ol>
    </section>
  )
}

/* ---------- translation ---------- */
function TransTask({ t, n, reveal, onScore }) {
  const [txt, setTxt] = useState('')
  const [open, setOpen] = useState(false)
  const [self, setSelf] = useState(null)
  const show = open || reveal
  const found = t.keys.filter((k) => norm(txt).includes(norm(k)))
  useEffect(() => { if (onScore) onScore(self || 0) }, [self])
  return (
    <li className="qa trans">
      <div className="qa-q"><span className="qn">{n}</span><div className="qa-main">
        <div className="tr-dir">{t.dir === 'en-ar' ? 'Translate into Arabic' : 'Translate into English'}</div>
        <div className={'tr-src ' + (t.dir === 'ar-en' ? 'rtl' : '')}>{t.dir === 'en-ar' ? <><Tap text={t.src} /> <SpeakBtn text={t.src} /></> : t.src}</div>
        <textarea className={'tr-in ' + (t.dir === 'en-ar' ? 'rtl' : '')} rows={3} value={txt} onChange={(e) => setTxt(e.target.value)} placeholder={t.dir === 'en-ar' ? 'اكتب الترجمة هنا…' : 'Write your translation here…'} />
        {!reveal && <button className="reveal" onClick={() => setOpen(!open)}>{open ? 'Hide model answer' : 'Check my translation'}</button>}
        {show && (
          <div className="answer">
            <div className="verdict ok">Model answer:</div>
            <div className={'a-en ' + (t.dir === 'en-ar' ? 'rtl' : '')}>{t.model}</div>
            {txt.trim() && <div className="kw">Key words you used: <b>{found.length}/{t.keys.length}</b> {t.keys.map((k) => <span key={k} className={'kwc ' + (found.includes(k) ? 'on' : '')}>{k}</span>)}</div>}
            <div className="selfmark">Mark yourself (2 marks): {[0, 1, 2].map((v) => <button key={v} className={'gchip' + (self === v ? ' on' : '')} onClick={() => setSelf(v)}>{v}</button>)}</div>
          </div>
        )}
      </div></div>
    </li>
  )
}

/* ---------- translation in exam format: one paragraph each way (4 marks) ---------- */
function TransExam({ units }) {
  const pick = () => {
    const inU = (x) => units.includes(x.u)
    return [shuffle(TRANSLATION.filter((t) => inU(t) && t.dir === 'en-ar'))[0], shuffle(TRANSLATION.filter((t) => inU(t) && t.dir === 'ar-en'))[0]]
  }
  const [pair, setPair] = useState(pick)
  const [n, setN] = useState(0)
  const [sc, setSc] = useState({})
  const total = (sc[0] || 0) + (sc[1] || 0)
  return (
    <section className="block trans-exam">
      <header className="block-head"><h3 className="en-title" dir="ltr">📝 Translation – exam format <small>(4 marks)</small></h3>
        <button className="mini" onClick={() => { setPair(pick()); setN(n + 1); setSc({}) }}>🔄 New test</button></header>
      <p className="note" dir="ltr">Exactly like the exam: A) translate the paragraph into Arabic (2 marks); B) translate the paragraph into English (2 marks).</p>
      <ol className="qa-list">{pair.filter(Boolean).map((t, i) => <TransTask key={n + '-' + i} t={t} n={i === 0 ? 'A' : 'B'} onScore={(v) => setSc((s) => (s[i] === v ? s : { ...s, [i]: v }))} />)}</ol>
      <div className="tr-total" dir="ltr">Your mark: <b>{total} / 4</b></div>
    </section>
  )
}

/* ---------- rephrase ---------- */
function RephraseTask({ r, n, reveal, onScore }) {
  const [txt, setTxt] = useState('')
  const [open, setOpen] = useState(false)
  const ok = txt.trim() && r.a.some((x) => norm(x) === norm(txt))
  const show = open || reveal
  useEffect(() => { if (onScore) onScore(ok ? 1 : 0) }, [ok])
  return (
    <li className="qa">
      <div className="qa-q"><span className="qn">{n}</span><div className="qa-main">
        <div className="q-row"><Tap text={r.q} as="div" className="q-text" /><SpeakBtn text={r.q} /></div>
        <div className="bracket" dir="ltr">({r.w})</div>
        <input className="tr-in one" value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Rewrite the sentence…" dir="ltr" />
        {!reveal && <button className="reveal" onClick={() => setOpen(!open)}>{open ? 'Hide answer' : 'Check'}</button>}
        {show && (
          <div className="answer">
            {txt.trim() && <div className={'verdict ' + (ok ? 'ok' : 'no')}>{ok ? '✔ Correct!' : '✘ Compare your sentence with the model answer:'}</div>}
            {r.a.map((x) => <div key={x} className="a-en">✔ {x}</div>)}
          </div>
        )}
      </div></div>
    </li>
  )
}

/* ---------- story ---------- */
function StoryTask({ s, n, reveal, onScore }) {
  const [txt, setTxt] = useState('')
  const [open, setOpen] = useState(false)
  const [self, setSelf] = useState(null)
  useEffect(() => { if (onScore) onScore(self || 0) }, [self])
  const show = open || reveal
  return (
    <li className="qa">
      <div className="qa-q"><span className="qn">{n}</span><div className="qa-main">
        <div className="q-row"><Tap text={s.q} as="div" className="q-text" /><SpeakBtn text={s.q} /></div>
        <textarea className="tr-in" rows={3} value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Write your answer and justify it…" dir="ltr" />
        {!reveal && <button className="reveal" onClick={() => setOpen(!open)}>{open ? 'Hide model answer' : 'Show model answer'}</button>}
        {show && <div className="answer"><div className="q-row"><Tap text={s.a} as="div" className="a-en" /><SpeakBtn text={s.a} /></div>
          {onScore && <div className="selfmark">Mark yourself (1 mark): {[0, 0.5, 1].map((v) => <button key={v} className={'gchip' + (self === v ? ' on' : '')} onClick={() => setSelf(v)}>{v}</button>)}</div>}</div>}
      </div></div>
    </li>
  )
}

/* ---------- essay ---------- */
const CRIT = ['Coherence of ideas', 'Vocabulary choice', 'Grammar', 'Punctuation', 'Spelling']
function EssayTask({ e, onScore }) {
  const [txt, setTxt] = useState('')
  const [crit, setCrit] = useState([])
  const words = txt.trim() ? txt.trim().split(/\s+/).length : 0
  useEffect(() => { if (onScore) onScore(crit.length) }, [crit])
  return (
    <section className="block">
      <h3 className="en-title" dir="ltr">✍️ {e.t}</h3>
      <div className="essay-plan" dir="ltr"><b>Plan:</b><ol>{e.plan.map((p) => <li key={p}>{p}</li>)}</ol></div>
      <textarea className="tr-in" rows={9} value={txt} onChange={(ev) => setTxt(ev.target.value)} placeholder="Write your essay here (up to 180 words)…" dir="ltr" />
      <div className={'wc ' + (words > 180 ? 'over' : '')} dir="ltr">{words} / 180 words{words > 180 ? ' – too long!' : ''}</div>
      <div className="essay-crit" dir="ltr"><b>Check yourself (1 mark each):</b>
        {CRIT.map((c) => <label key={c} className="crit"><input type="checkbox" checked={crit.includes(c)} onChange={() => setCrit((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]))} /> {c}</label>)}
        <b>{crit.length}/5</b>
      </div>
    </section>
  )
}

/* ---------- mock exam ---------- */
function useMCQPool(units) {
  return useMemo(() => {
    const all = []
    const take = (u, it) => { if (it.opts && it.opts.length === 4 && it.ans != null && units.includes(u)) all.push({ q: String(it.q).replace(/^\d+\.\s*/, ''), o: it.opts, a: it.ans }) }
    ALL_LESSONS.forEach((l) => l.blocks.forEach((b) => {
      if (b.type === 'qa') b.items.forEach((it) => take(l.unit, it))
      if (b.type === 'listening') b.groups.forEach((g) => g.items.forEach((it) => take(l.unit, it)))
    }))
    GRAMMAR.forEach((g) => g.blocks.forEach((b) => { if (b.type === 'qa') b.items.forEach((it) => take(g.unit, it)) }))
    MCQ_BANK.forEach((x) => { if (units.includes(x.u)) all.push({ q: x.q, o: x.o, a: x.a }) })
    // shuffle the options so the right answer is not always in the same place
    return all.map((x) => { const idx = shuffle([0, 1, 2, 3]); return { q: x.q, o: idx.map((i) => x.o[i]), a: idx.indexOf(x.a) } })
  }, [units.join()])
}

function MockExam({ units }) {
  const pool = useMCQPool(units)
  const [seed, setSeed] = useState(0)
  const [started, setStarted] = useState(false)
  const [end, setEnd] = useState(null)
  const [now, setNow] = useState(Date.now())
  const [done, setDone] = useState(false)
  const [sc, setSc] = useState({})
  const set = (k) => (v) => setSc((s) => (s[k] === v ? s : { ...s, [k]: v }))
  const paper = useMemo(() => {
    if (!pool) return null
    const inU = (x) => units.includes(x.u)
    return {
      two: shuffle(TWO5.filter(inU)).slice(0, 2),
      mcq: shuffle(pool).slice(0, 12),
      read: shuffle(READING.filter(inU))[0] || READING[0],
      trEA: shuffle(TRANSLATION.filter((t) => inU(t) && t.dir === 'en-ar'))[0],
      trAE: shuffle(TRANSLATION.filter((t) => inU(t) && t.dir === 'ar-en'))[0],
      story: shuffle(STORY).slice(0, 3),
      reph: shuffle(REPHRASE.filter(inU)).slice(0, 3),
      essay: shuffle(ESSAYS.filter(inU))[0] || ESSAYS[0],
    }
  }, [pool, seed])
  useEffect(() => { if (!started || done) return; const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [started, done])
  useEffect(() => { if (started && end && now >= end && !done) setDone(true) }, [now])
  if (!paper) return <p className="lead">Preparing the exam…</p>
  const left = end ? Math.max(0, end - now) : 3 * 3600 * 1000
  const hh = Math.floor(left / 3600000), mm = Math.floor((left % 3600000) / 60000), ss = Math.floor((left % 60000) / 1000)
  const sum = (p) => Object.entries(sc).filter(([k]) => k.startsWith(p)).reduce((a, [, v]) => a + v, 0)
  const parts = [
    ['Vocabulary & Grammar', sum('two') + sum('mcq') * 0.5, 8],
    ['Reading', sum('read'), 7],
    ['Translation', sum('tr'), 4],
    ['Story', sum('story'), 3],
    ['Writing', sum('reph') + sum('essay'), 8],
  ]
  const total = parts.reduce((a, p) => a + p[1], 0)
  if (!started) return (
    <section className="block mock-start">
      <h3 className="en-title" dir="ltr">🕒 Full mock exam – 3 hours – 30 marks</h3>
      <p dir="ltr">Same sections as the real exam: Vocabulary & Grammar (8) · Reading (7) · Translation (4) · Story (3) · Writing (8). Multiple-choice questions are marked automatically; for translation, story and the essay you compare with the model answer and mark yourself.</p>
      <button className="btn" onClick={() => { setStarted(true); setEnd(Date.now() + 3 * 3600 * 1000) }}>Start the exam</button>
    </section>
  )
  return (
    <div className="mock">
      <div className="mock-bar" dir="ltr"><b>⏱ {String(hh).padStart(2, '0')}:{String(mm).padStart(2, '0')}:{String(ss).padStart(2, '0')}</b>
        {!done ? <button className="btn" onClick={() => setDone(true)}>Finish & see my score</button> : <button className="btn ghost" onClick={() => { setSeed(seed + 1); setSc({}); setDone(false); setStarted(false) }}>New exam</button>}
      </div>
      {done && (
        <section className="block result">
          <h3 className="en-title" dir="ltr">Your score: {Math.round(total * 10) / 10} / 30</h3>
          {parts.map(([n, v, m]) => <div key={n} className="er" dir="ltr"><span>{n}</span><b>{Math.round(v * 10) / 10} / {m}</b></div>)}
          <p className="note">Answers are now shown below. Translation, story and essay marks come from your own self-marking.</p>
        </section>
      )}
      <h2 className="sec-title" dir="ltr">1. Vocabulary & Grammar (8 marks)</h2>
      <p className="note" dir="ltr">A. Choose TWO correct answers (2 marks).</p>
      <ol className="qa-list">{paper.two.map((it, i) => <Two5 key={seed + 'two' + i} it={it} n={i + 1} reveal={done} onScore={set('two' + i)} />)}</ol>
      <p className="note" dir="ltr">B. Choose the correct answer (6 marks).</p>
      <ol className="qa-list">{paper.mcq.map((x, i) => <MCQ key={seed + 'mcq' + i} {...x} n={i + 1} reveal={done} onScore={set('mcq' + i)} />)}</ol>
      <h2 className="sec-title" dir="ltr">2. Reading (7 marks)</h2>
      <ReadingTask key={seed + 'read'} r={paper.read} reveal={done} onScore={set('read')} />
      <h2 className="sec-title" dir="ltr">3. Translation (4 marks)</h2>
      <ol className="qa-list">{[paper.trEA, paper.trAE].filter(Boolean).map((t, i) => <TransTask key={seed + 'tr' + i} t={t} n={i + 1} reveal={done} onScore={set('tr' + i)} />)}</ol>
      <h2 className="sec-title" dir="ltr">4. The Lost World (3 marks)</h2>
      <ol className="qa-list">{paper.story.map((s, i) => <StoryTask key={seed + 'st' + i} s={s} n={i + 1} reveal={done} onScore={set('story' + i)} />)}</ol>
      <h2 className="sec-title" dir="ltr">5. Writing (8 marks)</h2>
      <p className="note" dir="ltr">A. Rewrite using the word(s) in brackets (3 marks).</p>
      <ol className="qa-list">{paper.reph.map((r, i) => <RephraseTask key={seed + 'rp' + i} r={r} n={i + 1} reveal={done} onScore={set('reph' + i)} />)}</ol>
      <p className="note" dir="ltr">B. Essay (5 marks).</p>
      <EssayTask key={seed + 'es'} e={paper.essay} onScore={set('essay')} />
    </div>
  )
}

function MCQTab({ units }) {
  const pool = useMCQPool(units)
  const [n, setN] = useState(20)
  return (<>
    <p className="note" dir="ltr">Exam question 2 format: choose the correct answer (a, b, c or d). {pool.length} questions.</p>
    <ol className="qa-list">{pool.slice(0, n).map((x, i) => <MCQ key={i} {...x} n={i + 1} />)}</ol>
    {n < pool.length && <button className="btn ghost" onClick={() => setN(n + 20)}>Show 20 more</button>}
  </>)
}

/* ---------- page ---------- */
const TABS = [['mock', '🕒 Mock exam'], ['mcq', '✅ Multiple choice'], ['two', '✌️ Choose two'], ['read', '📖 Unseen reading'], ['trans', '🔁 Translation'], ['reph', '✏️ Rephrasing'], ['story', '📚 The Lost World'], ['essay', '✍️ Essay']]
export function ExamPracticePage({ tab }) {
  const [t, setT] = useStored('exTab', 'mock')
  useEffect(() => { if (tab) setT(tab) }, [tab])
  const cur = t
  const [unit, setUnit] = useStored('exUnit', 0)
  const units = unit ? [unit] : [1, 2, 3, 4, 5]
  const inU = (x) => units.includes(x.u)
  const ar = useArMode()
  return (
    <div className="lesson exam-practice">
      <h1 className="page-title">📝 Exam Practice</h1>
      <p className="lead">Practise every part of the real exam in the same format. {ar && <span className="ar-inline">تدرب على كل أجزاء الامتحان بنفس شكله.</span>}</p>
      <div className="gchips" dir="ltr">
        <button className={'gchip' + (!unit ? ' on' : '')} onClick={() => setUnit(0)}>All units</button>
        {[1, 2, 3, 4, 5].map((u) => <button key={u} className={'gchip' + (unit === u ? ' on' : '')} onClick={() => setUnit(u)}>Unit {u}</button>)}
      </div>
      <div className="sum-tabs" dir="ltr">{TABS.map(([k, l]) => <button key={k} className={'gchip' + (cur === k ? ' on' : '')} onClick={() => setT(k)}>{l}</button>)}</div>

      {cur === 'mock' && <MockExam key={units.join()} units={units} />}
      {cur === 'mcq' && <MCQTab units={units} />}
      {cur === 'two' && <><p className="note" dir="ltr">Choose the TWO correct answers from a, b, c, d or e.</p><ol className="qa-list">{TWO5.filter(inU).map((it, i) => <Two5 key={unit + '-' + i} it={it} n={i + 1} />)}</ol></>}
      {cur === 'read' && READING.filter(inU).map((r) => <ReadingTask key={r.id} r={r} />)}
      {cur === 'trans' && <TransExam key={'te' + units.join()} units={units} />}
      {cur === 'trans' && <><h3 className="sec-title" dir="ltr">All translation exercises ({TRANSLATION.filter(inU).length})</h3><p className="note">💡 Write your translation first, then press “Check”. You will see the model answer and which key words you used. Translate the meaning, not word by word, and keep the same tense.</p>
        <ol className="qa-list">{TRANSLATION.filter(inU).map((x, i) => <TransTask key={unit + '-' + i} t={x} n={i + 1} />)}</ol></>}
      {cur === 'reph' && <><p className="note" dir="ltr">Rewrite each sentence using the word(s) in brackets. Your answer is checked automatically against the accepted answers.</p>
        <ol className="qa-list">{REPHRASE.filter(inU).map((r, i) => <RephraseTask key={unit + '-' + i} r={r} n={i + 1} />)}</ol></>}
      {cur === 'story' && <><p className="note" dir="ltr">Critical-thinking questions – always give your opinion AND a reason from the story. <a href="https://lost-world-red.vercel.app/" target="_blank" rel="noreferrer">Study the story →</a></p>
        <ol className="qa-list">{STORY.map((s, i) => <StoryTask key={i} s={s} n={i + 1} />)}</ol></>}
      {cur === 'essay' && ESSAYS.filter(inU).map((e) => <EssayTask key={e.t} e={e} />)}
    </div>
  )
}
