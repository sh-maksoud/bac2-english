import { useEffect, useState } from 'react'
import { Tap, SpeakBtn, SaveWord } from './Tap.jsx'
import { progStore, fixedStore, notebookStore, toggleWord, speak, useArMode } from '../lib.js'
import { UNITS, ALL_LESSONS } from '../data/index.js'
import { GRAMMAR } from '../data/grammar.js'
import { SUMMARIES } from '../data/summaries.js'

const Ar = ({ children, cls = '' }) => (useArMode() ? <p className={'ar-line ' + cls}>{children}</p> : null)

/* ================= Unit summary ================= */
export function SummaryPage({ unit }) {
  const u = UNITS.find((x) => x.id === unit) || UNITS[0]
  const S = SUMMARIES[u.id]
  const vocab = u.lessons.flatMap((l) => l.blocks.filter((b) => b.type === 'vocab').flatMap((b) => b.items))
  const [open, setOpen] = useState('ideas')
  const tabs = [['ideas', '📌 Main ideas'], ['grammar', '📘 Grammar'], ['tricks', '💡 Top tricks'], ['tricky', '🧩 Difficult points'], ['vocab', '🔤 Key words'], ['writing', '✍️ Writing']]
  return (
    <div className="lesson summary" style={{ '--uc': u.color }}>
      <div className="crumbs"><a href={'#/unit/' + u.id}>Unit {u.id}: {u.title}</a></div>
      <h1 className="lesson-title" dir="ltr"><span>U{u.id}</span> Unit Summary – {u.title}</h1>
      <div className="gchips" dir="ltr">
        {UNITS.map((x) => <a key={x.id} href={'#/summary/' + x.id} className={'gchip' + (x.id === u.id ? ' on' : '')}>Unit {x.id}</a>)}
      </div>
      <section className="block sum-over">
        <div className="q-row"><Tap text={S.overview.en} as="p" /><SpeakBtn text={S.overview.en} /></div>
        <Ar>{S.overview.ar}</Ar>
      </section>
      <div className="sum-tabs" dir="ltr">
        {tabs.map(([k, l]) => <button key={k} className={'gchip' + (open === k ? ' on' : '')} onClick={() => setOpen(k)}>{l}</button>)}
      </div>

      {open === 'ideas' && S.lessons.map((x) => {
        const l = ALL_LESSONS.find((y) => y.id === x.id)
        return (
          <section key={x.id} className="block sum-card">
            <h3 dir="ltr"><a href={'#/lesson/' + x.id}>{x.id} {l ? l.title : ''}</a></h3>
            <div className="q-row"><Tap text={x.en} as="p" /><SpeakBtn text={x.en} /></div>
            <Ar>{x.ar}</Ar>
          </section>
        )
      })}

      {open === 'grammar' && S.grammar.map((g) => {
        const G = GRAMMAR.find((y) => y.id === g.id)
        return (
          <section key={g.id} className="block sum-card">
            <h3 dir="ltr">{G ? G.title : g.id}</h3>
            <div className="q-row"><Tap text={g.en} as="p" /><SpeakBtn text={g.en} /></div>
            <Ar>{g.ar}</Ar>
            <a className="mini-link" href={'#/grammar/' + g.id}>Study the full rule & solved exercises →</a>
          </section>
        )
      })}

      {open === 'tricks' && (
        <section className="block">
          <ol className="tricks">
            {S.tricks.map((t, i) => (
              <li key={i}><div className="q-row"><Tap text={t.en} as="div" /><SpeakBtn text={t.en} /></div><Ar>{t.ar}</Ar></li>
            ))}
          </ol>
        </section>
      )}

      {open === 'tricky' && S.tricky.map((t, i) => (
        <section key={i} className="block sum-card">
          <h3 dir="ltr"><SpeakBtn text={t.t} /> {t.t} <SaveWord w={t.t} ar={t.ar} small /></h3>
          <div className="q-row"><Tap text={t.en} as="p" /><SpeakBtn text={t.en} /></div>
          <Ar>{t.ar}</Ar>
        </section>
      ))}

      {open === 'vocab' && (
        <section className="block">
          <p className="note">⭐ Tap the star to save a word to My Notebook.</p>
          <div className="sum-vocab" dir="ltr">
            {vocab.map((v, i) => (
              <div key={i} className="sv"><SpeakBtn text={v.w} /><SaveWord w={v.w} ar={v.ar} small /><b>{v.w}</b><span className="sv-ar">{v.ar}</span></div>
            ))}
          </div>
        </section>
      )}

      {open === 'writing' && (
        <section className="block sum-card">
          <div className="q-row"><Tap text={S.writing.en} as="p" /><SpeakBtn text={S.writing.en} /></div>
          <Ar>{S.writing.ar}</Ar>
        </section>
      )}
    </div>
  )
}

/* ================= Mistakes review ================= */
function resolveL(id) {
  const [, lid, b, ...rest] = id.split(':')
  const l = ALL_LESSONS.find((x) => x.id === lid); if (!l) return null
  const blk = l.blocks[+b]; if (!blk) return null
  let it
  if (blk.type === 'listening') it = blk.groups[+rest[0]] && blk.groups[+rest[0]].items[+rest[1]]
  else it = blk.items && blk.items[+rest[0]]
  if (!it) return null
  if (blk.type === 'tfng') return { kind: 'tf', q: it.s, choices: it.choices || ['T', 'F', 'NG'], ans: it.a, why: it.j, href: '#/lesson/' + lid, src: 'Lesson ' + lid }
  if (it.opts && it.ans != null) return { kind: 'mcq', q: String(it.q).replace(/^\d+\.\s*/, ''), opts: it.opts, ans: it.ans, why: it.a, href: '#/lesson/' + lid, src: 'Lesson ' + lid }
  return null
}
function resolveM(id, M) {
  if (!M) return null
  const [, lid, ex, n] = id.split(':')
  const e = M[lid] && M[lid][+ex]; if (!e) return null
  const it = e.items.find((x) => String(x.n) === n); if (!it || !it.o || it.a == null) return null
  return { kind: 'mcq', q: it.q, opts: it.o, ans: it.a, letters: it.L, href: '#/moasser/' + lid, src: 'Al-Moasser ' + lid + ' · p.' + e.p }
}

function RetryCard({ id, r }) {
  const [pick, setPick] = useState(null)
  const fixed = fixedStore.use()
  const ok = pick != null && (r.kind === 'tf' ? pick === r.ans : pick === r.ans)
  const choose = (v) => {
    setPick(v)
    const right = v === r.ans
    if (right) fixedStore.set({ ...fixedStore.get(), [id]: true })
  }
  const letters = r.letters ? r.letters.split('') : ['a', 'b', 'c', 'd']
  return (
    <li className={'qa mistake' + (fixed[id] ? ' fixed' : '')}>
      <div className="mk-src" dir="ltr"><a href={r.href}>{r.src}</a>{fixed[id] && <span className="mk-ok">✔ fixed</span>}</div>
      <div className="q-row"><Tap text={r.q} as="div" className="q-text" /><SpeakBtn text={r.q} /></div>
      {r.kind === 'mcq' ? (
        <ol className="opts" dir="ltr">
          {r.opts.map((o, k) => (
            <li key={k} className={'opt' + (pick != null && k === r.ans ? ' right' : '') + (pick === k && k !== r.ans ? ' wrong' : '')} onClick={() => choose(k)}>
              <span className="opt-l">{letters[k]}</span> <Tap text={o} />
            </li>
          ))}
        </ol>
      ) : (
        <div className="tf-btns">
          {r.choices.map((c) => <button key={c} className={'tfb' + (pick != null && c === r.ans ? ' right' : '') + (pick === c && c !== r.ans ? ' wrong' : '')} onClick={() => choose(c)}>{c}</button>)}
        </div>
      )}
      {pick != null && (
        <div className="answer">
          <div className={'verdict ' + (ok ? 'ok' : 'no')}>{ok ? '✔ Correct! This mistake is now fixed.' : '✘ Not yet – the correct answer is highlighted. Try again later.'}</div>
          {r.why && <Tap text={r.why} as="div" className="a-en" />}
        </div>
      )}
    </li>
  )
}

export function MistakesPage() {
  const prog = progStore.use()
  const fixed = fixedStore.use()
  const [M, setM] = useState(null)
  const [show, setShow] = useState('todo')
  useEffect(() => { import('../data/moasser.js').then((m) => setM(m.MOASSER)) }, [])
  const wrong = Object.entries(prog).filter(([, v]) => v === 0).map(([k]) => k)
  const list = wrong.map((id) => ({ id, r: id.startsWith('M:') ? resolveM(id, M) : resolveL(id) })).filter((x) => x.r)
  const todo = list.filter((x) => !fixed[x.id]), done = list.filter((x) => fixed[x.id])
  const shown = show === 'todo' ? todo : done
  return (
    <div className="lesson">
      <h1 className="page-title">🔁 Review My Mistakes</h1>
      <p className="lead">Every question you answered wrong (on your first try) is collected here. Answer it again: when you get it right, it moves to “Fixed”.</p>
      <div className="gchips" dir="ltr">
        <button className={'gchip' + (show === 'todo' ? ' on' : '')} onClick={() => setShow('todo')}>To fix <small>{todo.length}</small></button>
        <button className={'gchip' + (show === 'done' ? ' on' : '')} onClick={() => setShow('done')}>Fixed <small>{done.length}</small></button>
      </div>
      {!list.length && <div className="empty">No mistakes yet 👏 Answer questions in the lessons or in Al-Moasser, and any wrong answer will appear here for review.</div>}
      {list.length > 0 && !shown.length && <div className="empty">{show === 'todo' ? 'All your mistakes are fixed 🎉' : 'Nothing fixed yet – start with “To fix”.'}</div>}
      <ol className="qa-list">{shown.map(({ id, r }) => <RetryCard key={id} id={id} r={r} />)}</ol>
    </div>
  )
}

/* ================= My notebook ================= */
export function NotebookPage() {
  const nb = notebookStore.use()
  const words = Object.values(nb).sort((a, b) => b.t - a.t)
  const [mode, setMode] = useState('list')
  const [card, setCard] = useState(0)
  const [flip, setFlip] = useState(false)
  const [add, setAdd] = useState('')
  const [addAr, setAddAr] = useState('')
  const cur = words.length ? words[card % words.length] : null
  return (
    <div className="lesson notebook">
      <h1 className="page-title">⭐ My Notebook</h1>
      <p className="lead">Words you want to memorise. Save any word with ☆ when you tap it in a text, or from the vocabulary lists — or add your own below.</p>
      <form className="nb-add" dir="ltr" onSubmit={(e) => { e.preventDefault(); if (add.trim()) { toggleWord(add.trim(), addAr.trim()); setAdd(''); setAddAr('') } }}>
        <input value={add} onChange={(e) => setAdd(e.target.value)} placeholder="English word" />
        <input value={addAr} onChange={(e) => setAddAr(e.target.value)} placeholder="المعنى بالعربي" dir="rtl" />
        <button className="btn" type="submit">+ Add</button>
      </form>
      <div className="gchips" dir="ltr">
        <button className={'gchip' + (mode === 'list' ? ' on' : '')} onClick={() => setMode('list')}>List <small>{words.length}</small></button>
        <button className={'gchip' + (mode === 'cards' ? ' on' : '')} onClick={() => { setMode('cards'); setFlip(false) }}>Flashcards</button>
      </div>
      {!words.length && <div className="empty">Your notebook is empty. Tap any English word on the site and press ☆ Save.</div>}
      {mode === 'list' && words.length > 0 && (
        <div className="nb-list" dir="ltr">
          {words.map((w) => (
            <div key={w.w} className="nb-row">
              <SpeakBtn text={w.w} />
              <b>{w.w}</b>
              <span className="nb-ar">{w.ar}</span>
              <button className="mini" onClick={() => toggleWord(w.w)} title="Remove">✕</button>
            </div>
          ))}
        </div>
      )}
      {mode === 'cards' && cur && (
        <div className="nb-cards">
          <div className={'flash' + (flip ? ' flipped' : '')} onClick={() => { setFlip(!flip); if (!flip) speak(cur.w, 'nb:' + cur.w) }}>
            {!flip ? <b dir="ltr">{cur.w}</b> : <span className="nb-ar big">{cur.ar || '—'}</span>}
            <small>{flip ? 'tap to see the word' : 'tap to see the meaning'}</small>
          </div>
          <div className="pn" dir="ltr">
            <button className="btn ghost" onClick={() => { setCard((card - 1 + words.length) % words.length); setFlip(false) }}>← Previous</button>
            <span>{(card % words.length) + 1} / {words.length}</span>
            <button className="btn ghost" onClick={() => { setCard((card + 1) % words.length); setFlip(false) }}>Next →</button>
          </div>
        </div>
      )}
    </div>
  )
}

/* ================= Exam guide (full marks) ================= */
const EXAM = [
  { n: '1', t: 'Vocabulary & Grammar', m: 8, q: 'Q1: choose the TWO correct answers from 5 options (2 sentences = 2 marks). Q2: 12 multiple-choice sentences (4 options) on vocabulary, grammar and writing skills (6 marks).',
    ar: 'السؤال الأول: اختيار إجابتين صحيحتين من 5 بدائل (جملتان = درجتان). السؤال الثاني: 12 جملة اختيار من متعدد (4 بدائل) في المفردات والقواعد ومهارات الكتابة (6 درجات).',
    need: 'Know every unit\'s key words, word families and grammar rules, and practise choosing two correct answers.', needAr: 'احفظ كلمات كل وحدة وعائلات الكلمات وقواعدها، واتدرب على اختيار إجابتين صح.',
    cover: 'yes', links: [['#/practice/two', 'Choose-two practice'], ['#/summary/1', 'Unit summaries & tricks'], ['#/grammar', 'Grammar'], ['#/vocab', 'Word bank'], ['#/moasser/1.1', 'Al-Moasser MCQs']], note: '', noteAr: '' },
  { n: '2', t: 'Reading Comprehension', m: 7, q: 'One UNSEEN passage (220–250 words) that does not use the textbook vocabulary, followed by 7 multiple-choice questions.',
    ar: 'قطعة غير مقروءة (220–250 كلمة) ليست من مفردات الكتاب، يليها 7 أسئلة اختيار من متعدد.',
    need: 'Read many new texts; practise main idea, detail, inference, vocabulary-in-context and best-title questions.', needAr: 'اقرأ نصوصًا جديدة كثيرة، واتدرب على أسئلة الفكرة الرئيسية والتفاصيل والاستنتاج ومعنى الكلمة من السياق وأفضل عنوان.',
    cover: 'yes', links: [['#/practice/read', 'Unseen reading passages (7 questions each)'], ['#/moasser/1.1', 'Al-Moasser: Listening & Reading'], ['#/tips', 'Exam tips']], note: '', noteAr: '' },
  { n: '3', t: 'Translation', m: 4, q: 'Two paragraphs, two sentences each: one from English into Arabic and one from Arabic into English.',
    ar: 'فقرتان، كل فقرة جملتان: واحدة من الإنجليزية إلى العربية وأخرى من العربية إلى الإنجليزية.',
    need: 'Translate meaning, not word by word; keep the right tense; use the unit\'s vocabulary.', needAr: 'ترجم المعنى لا الكلمة، وحافظ على الزمن الصحيح، واستخدم مفردات الوحدة.',
    cover: 'yes', links: [['#/practice/trans', 'Translation practice (both directions)'], ['#/lesson/1.1', 'Every text has an Arabic translation']], note: '', noteAr: '' },
  { n: '4', t: 'The Set Story (The Lost World)', m: 3, q: 'Three critical-thinking questions on the story; you must justify your answers.',
    ar: 'ثلاثة أسئلة تفكير نقدي على القصة المقررة، ويجب تبرير الإجابة.',
    need: 'Know the events and characters, and support every opinion with a reason from the story.', needAr: 'اعرف الأحداث والشخصيات، وادعم كل رأي بسبب من القصة.',
    cover: 'yes', links: [['#/practice/story', 'Critical-thinking questions with model answers'], ['https://lost-world-red.vercel.app/', 'The Lost World study site ↗']], note: '', noteAr: '' },
  { n: '5', t: 'Writing', m: 8, q: 'A: rephrase 3 sentences using the words in brackets (3 marks). B: an essay of up to 180 words (5 marks).',
    ar: 'أ: إعادة صياغة 3 جمل باستخدام الكلمات بين القوسين (3 درجات). ب: موضوع تعبير حتى 180 كلمة (5 درجات).',
    need: 'Master the structures that are often rephrased (conditionals, inversion, passive, concession, reported speech) and plan your essay.', needAr: 'أتقن التراكيب التي تأتي في إعادة الصياغة (الشرطية، القلب، المبني للمجهول، الاستدراك، الكلام المنقول)، وخطط لموضوعك.',
    cover: 'yes', links: [['#/practice/reph', 'Rephrasing practice (auto-checked)'], ['#/practice/essay', 'Essay practice with word counter'], ['#/summary/1', 'Writing guide in each unit summary']], note: 'The essay is self-marked with the 5 official criteria; it is not corrected automatically.', noteAr: 'التعبير يُقيَّم ذاتيًا بالمعايير الخمسة الرسمية، ولا يُصحَّح آليًا.' },
]
const ESSAY = [['Coherence of ideas', 'ترابط الأفكار'], ['Vocabulary choice', 'اختيار المفردات'], ['Grammar', 'القواعد'], ['Punctuation', 'علامات الترقيم'], ['Spelling', 'الإملاء الصحيح']]
const COVER = { yes: ['✅ Covered', 'cov-yes'], part: ['🟡 Partly covered', 'cov-part'], no: ['❌ Not yet', 'cov-no'] }

export function ExamGuidePage() {
  const ar = useArMode()
  return (
    <div className="lesson exam-guide">
      <h1 className="page-title">🏆 Exam Guide – How to Get Full Marks</h1>
      <p className="lead">English exam, 2nd Secondary (Egyptian Baccalaureate), Term 1 2027 — <b>3 hours · 30 marks</b>.</p>
      {ar && <p className="ar-line">امتحان اللغة الإنجليزية – تانية بكالوريا – الترم الأول 2027: الزمن 3 ساعات والدرجة 30.</p>}
      <div className="exam-table" dir="ltr">
        <div className="er eh"><span>Section</span><span>Marks</span></div>
        {EXAM.map((s) => <div key={s.n} className="er"><span>{s.n}. {s.t}</span><b>{s.m}</b></div>)}
        <div className="er et"><span>Total</span><b>30</b></div>
      </div>
      {EXAM.map((s) => (
        <section key={s.n} className="block exam-sec">
          <header className="block-head">
            <h3 dir="ltr" className="en-title">{s.n}. {s.t} <small>({s.m} marks)</small></h3>
            <span className={'cov ' + COVER[s.cover][1]}>{COVER[s.cover][0]}</span>
          </header>
          <p dir="ltr"><b>What comes in the exam:</b> {s.q}</p>
          {ar && <p className="ar-line">{s.ar}</p>}
          <p dir="ltr"><b>For full marks:</b> {s.need}</p>
          {ar && <p className="ar-line">{s.needAr}</p>}
          <div className="exam-links" dir="ltr"><b>On this site:</b> {s.links.map(([h, l]) => <a key={h} href={h} {...(h.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>{l}</a>)}</div>
          {s.note && <p className="note" dir="ltr">⚠️ {s.note}</p>}
          {s.note && ar && <p className="ar-line">{s.noteAr}</p>}
          {s.n === '5' && (
            <div className="essay-crit" dir="ltr">
              <b>Essay marking (5 marks – 1 mark each):</b>
              <ol>{ESSAY.map(([e, a]) => <li key={e}>{e}{ar && <span className="crit-ar"> – {a}</span>}</li>)}</ol>
            </div>
          )}
        </section>
      ))}
      <a className="sum-banner" href="#/practice/mock">🕒 <b>Take a full mock exam</b><span>3 hours · 30 marks · same sections as the real exam</span></a>
      <p className="note">Source: the Ministry of Education exam specifications for 2nd Secondary (Baccalaureate), Term 1 2027, as published in the Egyptian press. Always check your school for any update.</p>
    </div>
  )
}
