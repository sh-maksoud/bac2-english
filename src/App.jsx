import { useEffect, useMemo, useState } from 'react'
import { useAnySpeaking, stopSpeaking, doneStore, progStore, visitStore, markVisit, resetProgress, useRoute, go, useStored, registerWords, useArMode, setArMode, voiceStore, rateStore, tapStore, VOICE_SLOTS, voiceFor, speak } from './lib.js'
import { Logo } from './components/Logo.jsx'
import { MoasserPage } from './components/Moasser.jsx'
import { SummaryPage, MistakesPage, NotebookPage, ExamGuidePage } from './components/Extra.jsx'
import { ExamPracticePage } from './components/ExamPractice.jsx'
import { UNITS, REVIEWS, ALL_LESSONS } from './data/index.js'
import { GRAMMAR } from './data/grammar.js'
import { EXAM_TIPS } from './data/tips.js'
import { Blocks, blockLabel, gradable } from './components/Blocks.jsx'
import { Tap, WordPopup, SpeakBtn } from './components/Tap.jsx'

/* register every vocabulary item into the tap-to-translate dictionary */
ALL_LESSONS.forEach((l) => l.blocks.forEach((b) => { if (b.type === 'vocab') registerWords(b.items.map((v) => [v.w, v.ar])) }))

const STORY_URL = 'https://lost-world-red.vercel.app/'

export default function App() {
  const route = useRoute()
  const [dark, setDark] = useStored('dark', false)
  const [menu, setMenu] = useState(false)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { setMenu(false) }, [route])

  const parts = route.split('/').filter(Boolean)
  let page
  if (parts[0] === 'unit') page = <UnitPage id={+parts[1]} />
  else if (parts[0] === 'lesson') page = <LessonPage id={parts[1]} />
  else if (parts[0] === 'grammar' && parts[1]) page = <GrammarPage id={parts[1]} />
  else if (parts[0] === 'grammar') page = <GrammarIndex />
  else if (parts[0] === 'review') page = <ReviewPage id={parts[1]} />
  else if (parts[0] === 'vocab') page = <VocabBank />
  else if (parts[0] === 'tips') page = <TipsPage />
  else if (parts[0] === 'moasser') page = <MoasserPage id={parts[1]} />
  else if (parts[0] === 'story') page = <StoryPage />
  else if (parts[0] === 'progress') page = <ProgressPage />
  else if (parts[0] === 'summary') page = <SummaryPage unit={+parts[1] || 1} />
  else if (parts[0] === 'mistakes') page = <MistakesPage />
  else if (parts[0] === 'notebook') page = <NotebookPage />
  else if (parts[0] === 'exam') page = <ExamGuidePage />
  else if (parts[0] === 'practice') page = <ExamPracticePage tab={parts[1]} />
  else if (parts[0] === 'search') page = <SearchPage q={decodeURIComponent(parts[1] || '')} />
  else page = <Home />

  return (
    <div className="app">
      <header className="top">
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
        <a className="brand" href="#/">
          <Logo size={40} />
          <span><b>English</b><small>2nd Year · Egyptian Baccalaureate</small></span>
        </a>
        <SearchBox />
        <ArSwitch />
        <Settings />
        <button className="icon" onClick={() => setDark(!dark)} title="Dark mode">{dark ? '☀️' : '🌙'}</button>
      </header>
      <div className="layout">
        <nav className={'side' + (menu ? ' open' : '')}>
          <NavLinks route={route} />
        </nav>
        {menu && <div className="scrim" onClick={() => setMenu(false)} />}
        <main className="main">{page}</main>
      </div>
      <WordPopup />
      <FloatNav />
      <footer className="foot">Tap any English word to see its Arabic meaning and hear it 🔊</footer>
    </div>
  )
}

function Settings() {
  const [open, setOpen] = useState(false)
  const voice = voiceStore.use()
  const rate = rateStore.use()
  const tap = tapStore.use()
  const [, force] = useState(0)
  useEffect(() => {
    if (!window.speechSynthesis) return
    const on = () => force((x) => x + 1)
    window.speechSynthesis.addEventListener('voiceschanged', on)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', on)
  }, [])
  const RATES = [{ v: 0.6, l: 'Slow' }, { v: 0.8, l: 'Normal' }, { v: 1, l: 'Fast' }, { v: 1.2, l: 'Very fast' }]
  return (
    <div className="settings">
      <button className="icon" onClick={() => setOpen(!open)} title="Settings: voice, speed, word translation">⚙️</button>
      {open && (
        <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
          <div className="set-h">🔊 Voice</div>
          <div className="set-row">
            {VOICE_SLOTS.map((s, i) => {
              const v = voiceFor(i)
              return (
                <button key={i} className={'set-chip' + (voice === i ? ' on' : '')} onClick={() => { voiceStore.set(i); speak('Hello! This is voice number ' + (i + 1) + '.', 'test' + i + Math.random()) }}>
                  <b>Voice {i + 1}</b><small>{s.label}</small>{v && <small className="vname">{v.name}</small>}
                </button>
              )
            })}
          </div>
          <div className="set-h">⏱ Speed</div>
          <div className="set-row">
            {RATES.map((r) => (
              <button key={r.v} className={'set-chip small' + (rate === r.v ? ' on' : '')} onClick={() => { rateStore.set(r.v); speak('This is the ' + r.l.toLowerCase() + ' speed.', 'rate' + Math.random(), r.v) }}>{r.l}</button>
            ))}
          </div>
          <div className="set-h">👆 Tap a word to translate</div>
          <div className="set-row">
            <button className={'set-chip small' + (tap ? ' on' : '')} onClick={() => tapStore.set(true)}>On</button>
            <button className={'set-chip small' + (!tap ? ' on' : '')} onClick={() => tapStore.set(false)}>Off</button>
          </div>
          <button className="btn set-close" onClick={() => setOpen(false)}>Done</button>
        </div>
      )}
    </div>
  )
}

function ArSwitch() {
  const on = useArMode()
  useEffect(() => { document.documentElement.dataset.ar = on ? 'on' : 'off' }, [on])
  return (
    <button className={'ar-switch' + (on ? ' on' : '')} onClick={() => setArMode(!on)} title="Show / hide all Arabic translation">
      <span className="knob" />
      <span className="lbl">{on ? 'Arabic: ON' : 'Arabic: OFF'}</span>
    </button>
  )
}

function NavUnit({ u, route, done }) {
  const inUnit = route === '/unit/' + u.id || route.startsWith('/lesson/' + u.id + '.') || route === '/summary/' + u.id ||
    (u.id === 2 && route === '/review/A') || (u.id === 4 && route === '/review/B') ||
    GRAMMAR.some((g) => g.unit === u.id && route === '/grammar/' + g.id)
  const [open, setOpen] = useState(inUnit)
  useEffect(() => { if (inUnit) setOpen(true) }, [inUnit])
  const sub = (to, label, cls = '') => <a key={to} href={'#' + to} className={'nl sub ' + cls + (route === to ? ' cur' : '')}>{label}</a>
  const gram = GRAMMAR.filter((g) => g.unit === u.id)
  return (
    <div className={'nav-unit' + (open ? ' open' : '')} style={{ '--uc': u.color }}>
      <div className="nu-row">
        <a href={'#/unit/' + u.id} className={'nl unit-l' + (route === '/unit/' + u.id ? ' cur' : '')}>
          <span className="udot">{u.id}</span><span className="nu-t">{u.title}</span>
        </a>
        <button className="nu-tog" aria-label={open ? 'Close unit' : 'Open unit'} onClick={() => setOpen(!open)}>{open ? '▾' : '▸'}</button>
      </div>
      {open && (
        <div className="nu-body">
          <div className="nu-h">Lessons</div>
          {u.lessons.map((l) => sub('/lesson/' + l.id, <><span className="nu-id">{l.id}</span> {l.title}{done[l.id] ? ' ✔' : ''}</>))}
          <div className="nu-h">📘 Grammar</div>
          {gram.map((g) => sub('/grammar/' + g.id, g.title, 'g'))}
          <div className="nu-h">Revise</div>
          {sub('/summary/' + u.id, '📝 Summary & Tricks')}
          {u.id === 2 && sub('/review/A', '🧩 Revision Test A (Units 1 & 2)', 'rev')}
          {u.id === 4 && sub('/review/B', '🧩 Revision Test B (Units 3 & 4)', 'rev')}
        </div>
      )}
    </div>
  )
}

function NavLinks({ route }) {
  const done = doneStore.use()
  const link = (to, label, cls = '') => (
    <a href={'#' + to} className={'nl ' + cls + (route === to ? ' cur' : '')}>{label}</a>
  )
  return (
    <>
      {link('/', '🏠 Home')}
      <div className="nav-h">📚 Ministry Book</div>
      {UNITS.map((u) => <NavUnit key={u.id} u={u} route={route} done={done} />)}
      <a href={STORY_URL} target="_blank" rel="noreferrer" className="nl story-l">📖 The Lost World (Story) ↗</a>
      <a href="#/practice/trans" className={'nl story-l' + (route === '/practice/trans' ? ' cur' : '')}>🔁 Translation (Exam Practice)</a>
      <div className="nav-h">🔁 Revision</div>
      {link('/grammar', '📘 All Grammar Rules')}
      {link('/vocab', '🔤 Word Bank & Flashcards')}
      {link('/tips', '🎯 Exam Tips')}
      <div className="nav-h">📗 External Book</div>
      <a href="#/moasser/1.1" className={'nl' + (route.startsWith('/moasser') ? ' cur' : '')}>Al-Moasser – Questions & Answers</a>
      <div className="nav-h">🏆 Exam & My Study</div>
      {link('/exam', '🏆 Exam Guide – Full Marks')}
      <a href="#/practice" className={'nl' + (route.startsWith('/practice') ? ' cur' : '')}>📝 Exam Practice & Mock Exam</a>
      {link('/progress', '📊 My Progress')}
      {link('/mistakes', '🔁 Review My Mistakes')}
      {link('/notebook', '⭐ My Notebook')}
    </>
  )
}

function SearchBox() {
  const [q, setQ] = useState('')
  return (
    <form className="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) go('/search/' + encodeURIComponent(q.trim())) }}>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a word or a question…" />
      <button type="submit" className="search-btn" aria-label="Search">🔍 Search</button>
    </form>
  )
}

/* ---------------- pages ---------------- */
function Home() {
  const done = doneStore.use()
  const total = ALL_LESSONS.length
  const n = ALL_LESSONS.filter((l) => done[l.id]).length
  return (
    <div className="home">
      <section className="hero">
        <div>
          <div className="hero-logo"><Logo size={64} /></div>
          <h1>English<span>2nd Year · Egyptian Baccalaureate</span></h1>
          <p>The complete course with explanations and translation, and every question with its answer — so you can study on your own.</p>
          <div className="hero-btns">
            <a className="btn" href="#/unit/1">Start with Unit 1</a>
            <a className="btn ghost" href="#/grammar">Grammar</a>
            <a className="btn ghost" href="#/exam">🏆 Exam Guide</a>
            <a className="btn ghost" href="#/practice/mock">📝 Mock Exam</a>
          </div>
        </div>
        <div className="progress-ring">
          <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" className="ring-bg" /><circle cx="60" cy="60" r="52" className="ring" style={{ strokeDasharray: 327, strokeDashoffset: 327 - (327 * n) / total }} /></svg>
          <div><b>{n}/{total}</b><small>lessons done</small></div>
          <a className="ring-link" href="#/progress">📊 My progress →</a>
          <a className="ring-link" href="#/mistakes">🔁 My mistakes →</a>
          <a className="ring-link" href="#/notebook">⭐ My notebook →</a>
        </div>
      </section>

      <div className="how">
        <div><b>👆 Tap any word</b><span>See its Arabic meaning and hear it instantly.</span></div>
        <div><b>Arabic: ON / OFF</b><span>Use the button at the top of the page to show or hide all translations at once, or the “Translate the text” button above any text.</span></div>
        <div><b>🔊 Listen</b><span>Listen to any paragraph or word (tap once to play, tap again to stop). Choose from 4 voices and 4 speeds in ⚙️ Settings.</span></div>
        <div><b>✔ Answers</b><span>Every question has a model answer with its translation.</span></div>
      </div>

      <h2 className="sec-title">Units</h2>
      <div className="unit-grid">
        {UNITS.map((u) => (
          <a key={u.id} href={'#/unit/' + u.id} className="unit-card" style={{ '--uc': u.color }}>
            <span className="concept">Concept {u.id}: {u.concept}</span>
            <h3>Unit {u.id}<br />{u.title}</h3>
            <p>{u.titleAr}</p>
            <div className="ucount">{u.lessons.filter((l) => done[l.id]).length}/{u.lessons.length} lessons</div>
          </a>
        ))}
        {REVIEWS.map((r) => (
          <a key={r.id} href={'#/review/' + r.id} className="unit-card rev-card">
            <span className="concept">Cumulative review</span>
            <h3>Consolidation Review {r.id}</h3>
            <p>{r.titleAr}</p>
          </a>
        ))}
      </div>

      <h2 className="sec-title">More Sections</h2>
      <div className="unit-grid small">
        <a className="unit-card plain" href="#/grammar"><h3>📘 Grammar</h3><p>{GRAMMAR.length} rules with explanations, examples, tips and solved exercises</p></a>
        <a className="unit-card plain" href="#/vocab"><h3>🔤 Word Bank</h3><p>All the course words with meanings, pronunciation and flashcards</p></a>
        <a className="unit-card plain" href="#/tips"><h3>🎯 Exam Tips</h3><p>How to answer JRE, T/F/NG and writing questions</p></a>
        <a className="unit-card plain" href="#/moasser/1.1"><h3>📗 Al-Moasser</h3><p>2,320 questions with answers, lesson by lesson</p></a>
        <a className="unit-card plain" href={STORY_URL} target="_blank" rel="noreferrer"><h3>📖 The Lost World</h3><p>The set story</p></a>
      </div>
    </div>
  )
}

function UnitPage({ id }) {
  const u = UNITS.find((x) => x.id === id)
  const done = doneStore.use()
  if (!u) return <p>Not found</p>
  return (
    <div className="unit-page" style={{ '--uc': u.color }}>
      <div className="unit-hero">
        <span className="concept">Concept {u.id}: {u.concept}</span>
        <h1 dir="ltr"><Tap text={'Unit ' + u.id + ': ' + u.title} /></h1>
        <p className="ar-big">{u.titleAr}</p>
      </div>
      <h2 className="sec-title">Lessons</h2>
      <div className="lesson-list">
        {u.lessons.map((l) => (
          <a key={l.id} href={'#/lesson/' + l.id} className="lesson-card">
            <span className="lid">{l.id}</span>
            <div>
              <b dir="ltr">{l.title}</b>
              <small className="lc-ar">{l.titleAr}</small>
              {l.section && <small className="lc-sec" dir="ltr">{l.section}</small>}
            </div>
            {done[l.id] && <span className="tick">✔</span>}
          </a>
        ))}
      </div>
      <h2 className="sec-title">📘 Grammar in this unit</h2>
      <div className="ugram">
        {GRAMMAR.filter((g) => g.unit === u.id).map((g) => (
          <a key={g.id} href={'#/grammar/' + g.id} className="ugram-card">
            <b dir="ltr">{g.title}</b>
            {g.titleAr && <small>{g.titleAr}</small>}
          </a>
        ))}
      </div>
      <a className="sum-banner" href={'#/summary/' + u.id}>📝 <b>Unit {u.id} Summary & Tricks</b><span>Main ideas · grammar in one line · top tricks · difficult points explained</span></a>
      <details className="uover">
        <summary>📋 Unit Overview & Aims <small>(what you will learn in this unit)</small></summary>
        <Blocks blocks={u.overview} />
      </details>
    </div>
  )
}

function FloatNav() {
  const [y, setY] = useState(0)
  const route = useRoute()
  useEffect(() => {
    const on = () => setY(window.scrollY)
    window.addEventListener('scroll', on, { passive: true }); on()
    return () => window.removeEventListener('scroll', on)
  }, [])
  const speaking = useAnySpeaking()
  const atHome = !window.location.hash || window.location.hash === '#/' || window.location.hash === '#'
  return (
    <div className="fnav" dir="ltr">
      {speaking && <button className="fbtn stop" title="Stop reading" aria-label="Stop reading" onClick={stopSpeaking}>⏹ Stop</button>}
      {!atHome && <button className="fbtn" title="Back" aria-label="Back" onClick={() => { if (window.history.length > 1) window.history.back(); else go('/') }}>← Back</button>}
      {y > 300 && <button className="fbtn" title="Top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑ Top</button>}
    </div>
  )
}

export function jumpTo(elId) {
  const el = document.getElementById(elId)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - 128
  window.scrollTo({ top: y, behavior: 'smooth' })
}

function useActiveBlock(n, key) {
  const [cur, setCur] = useState(-1)
  useEffect(() => {
    const on = () => {
      let idx = -1
      for (let i = 0; i < n; i++) {
        const el = document.getElementById('b-' + i)
        if (el && el.getBoundingClientRect().top <= 150) idx = i
        else if (el) break
      }
      setCur(idx)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [key, n])
  return cur
}

function SectionSelect({ blocks, label, k }) {
  const cur = useActiveBlock(blocks.length, k)
  return (
    <select className="lsel cur-sec" value={cur >= 0 ? 'b-' + cur : ''} onChange={(e) => { if (e.target.value) jumpTo(e.target.value) }} aria-label="Jump to section">
      <option value="">☰ {label} ({blocks.length})</option>
      {blocks.map((b, i) => <option key={i} value={'b-' + i}>{i + 1}/{blocks.length} · {blockLabel(b).slice(0, 70)}</option>)}
    </select>
  )
}

function GrammarBar({ g }) {
  return (
    <div className="lbar" dir="ltr">
      <select className="lsel" value={g.id} onChange={(e) => go('/grammar/' + e.target.value)} aria-label="Choose grammar rule">
        {UNITS.map((u) => (
          <optgroup key={u.id} label={'Unit ' + u.id + ': ' + u.title}>
            {GRAMMAR.filter((x) => x.unit === u.id).map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
          </optgroup>
        ))}
      </select>
      <SectionSelect blocks={g.blocks} label="Parts of this rule" k={g.id} />
    </div>
  )
}

function LessonBar({ l }) {
  const cur = useActiveBlock(l.blocks.length, l.id)
  return (
    <div className="lbar" dir="ltr">
      <select className="lsel" value={l.id} onChange={(e) => go('/lesson/' + e.target.value)} aria-label="Choose lesson">
        {UNITS.map((u) => (
          <optgroup key={u.id} label={'Unit ' + u.id + ': ' + u.title}>
            {u.lessons.map((x) => <option key={x.id} value={x.id}>{x.id} – {x.title}</option>)}
          </optgroup>
        ))}
      </select>
      <select className="lsel cur-sec" value={cur >= 0 ? 'b-' + cur : ''} onChange={(e) => { if (e.target.value) jumpTo(e.target.value) }} aria-label="Jump to section">
        <option value="">☰ Sections of this lesson ({l.blocks.length})</option>
        {l.blocks.map((b, i) => <option key={i} value={'b-' + i}>{i + 1}/{l.blocks.length} · {blockLabel(b).slice(0, 70)}</option>)}
      </select>
    </div>
  )
}

function LessonPage({ id }) {
  const idx = ALL_LESSONS.findIndex((l) => l.id === id)
  const l = ALL_LESSONS[idx]
  const done = doneStore.use()
  const setDone = (v) => doneStore.set(v)
  useEffect(() => { if (l) markVisit('L:' + l.id) }, [id])
  if (!l) return <p>Not found</p>
  const u = UNITS.find((x) => x.id === l.unit)
  const prev = ALL_LESSONS[idx - 1]
  const next = ALL_LESSONS[idx + 1]
  return (
    <div className="lesson" style={{ '--uc': u.color }}>
      <div className="crumbs"><a href={'#/unit/' + u.id}>Unit {u.id}: {u.title}</a>{l.section && <span> · {l.section}</span>}</div>
      <h1 className="lesson-title" dir="ltr"><span>{l.id}</span> <Tap text={l.title} /></h1>
      <p className="ar-big">{l.titleAr}</p>
      <LessonBar l={l} />
      <Blocks blocks={l.blocks} lid={l.id} />
      <div className="lesson-end">
        <button className={'btn' + (done[l.id] ? ' ghost' : '')} onClick={() => setDone({ ...done, [l.id]: !done[l.id] })}>
          {done[l.id] ? '✔ Done – undo' : 'Mark lesson as done ✔'}
        </button>
        <div className="pn">
          {prev && <a className="btn ghost" href={'#/lesson/' + prev.id}>→ {prev.id}</a>}
          {next && <a className="btn ghost" href={'#/lesson/' + next.id}>{next.id} ←</a>}
        </div>
      </div>
    </div>
  )
}

const GRAMMAR_EXTRA = { comparatives: '4.2' }

function grammarLessons(u) {
  const groups = []
  u.lessons.forEach((l) => {
    const ids = l.blocks.filter((b) => b.type === 'grammar').map((b) => b.ref)
    Object.entries(GRAMMAR_EXTRA).forEach(([gid, lid]) => { if (lid === l.id && !ids.includes(gid)) ids.push(gid) })
    const items = ids.map((id) => GRAMMAR.find((g) => g.id === id)).filter(Boolean)
    if (items.length) groups.push({ lesson: l, items })
  })
  const used = new Set(groups.flatMap((g) => g.items.map((x) => x.id)))
  const rest = GRAMMAR.filter((g) => g.unit === u.id && !used.has(g.id))
  if (rest.length) groups.push({ lesson: null, items: rest })
  return groups
}

function GrammarIndex() {
  const [unit, setUnit] = useStored('gramUnit', 0)
  const shown = UNITS.filter((u) => !unit || u.id === unit)
  return (
    <div className="gram-index">
      <h1 className="page-title">📘 Grammar</h1>
      <p className="lead">The Ministry book grammar, organized by unit and lesson. Each rule has an explanation, examples, tips and solved exercises.</p>

      <div className="gchips">
        <button className={'gchip' + (!unit ? ' on' : '')} onClick={() => setUnit(0)}>All units <small>{GRAMMAR.length}</small></button>
        {UNITS.map((u) => (
          <button key={u.id} className={'gchip' + (unit === u.id ? ' on' : '')} style={{ '--uc': u.color }} onClick={() => setUnit(u.id)}>
            Unit {u.id} <small>{GRAMMAR.filter((g) => g.unit === u.id).length}</small>
          </button>
        ))}
      </div>

      {shown.map((u) => {
        const groups = grammarLessons(u)
        const count = groups.reduce((n, g) => n + g.items.length, 0)
        return (
          <section key={u.id} className="gunit-box" style={{ '--uc': u.color }}>
            <header className="gunit-head">
              <span className="gunit-num">{u.id}</span>
              <div className="gunit-titles">
                <span className="gunit-concept">Unit {u.id} · Concept: {u.concept}</span>
                <b>{u.title}</b>
                <small>{u.titleAr}</small>
              </div>
              <span className="gunit-count">{count} rules</span>
            </header>
            <div className="gunit-body">
              {groups.map((g, gi) => (
                <div key={gi} className="glesson">
                  <div className="glesson-tag">
                    {g.lesson ? (
                      <a href={'#/lesson/' + g.lesson.id}><span className="lid">{g.lesson.id}</span> {g.lesson.title}</a>
                    ) : (
                      <span className="glesson-extra">Unit review</span>
                    )}
                  </div>
                  <div className="glesson-items">
                    {g.items.map((x) => {
                      const practice = x.blocks.filter((b) => b.type === 'qa').reduce((n, b) => n + b.items.length, 0)
                      return (
                        <a key={x.id} href={'#/grammar/' + x.id} className="grow">
                          <span className="grow-n">{GRAMMAR.indexOf(x) + 1}</span>
                          <span className="grow-main">
                            <b dir="ltr">{x.title}</b>
                            <span className="grow-ar">{x.titleAr}</span>
                            {x.summary && <span className="grow-sum">{x.summary}</span>}
                          </span>
                          <span className="grow-meta"><span>✍️ {practice}</span><span className="grow-go">›</span></span>
                        </a>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

function GrammarPage({ id }) {
  const g = GRAMMAR.find((x) => x.id === id)
  if (!g) return <p>Not found</p>
  const i = GRAMMAR.indexOf(g)
  return (
    <div className="lesson" style={{ '--uc': (UNITS.find((u) => u.id === g.unit) || {}).color }}>
      <div className="crumbs"><a href="#/grammar">Grammar</a> · <a href={'#/unit/' + g.unit}>Unit {g.unit}</a>{(() => { const l = ALL_LESSONS.find((x) => x.blocks.some((b) => b.type === 'grammar' && b.ref === g.id)) || ALL_LESSONS.find((x) => x.id === GRAMMAR_EXTRA[g.id]); return l ? <> · <a href={'#/lesson/' + l.id}>Lesson {l.id}: {l.title}</a></> : null })()}</div>
      <h1 className="lesson-title" dir="ltr"><span>U{g.unit}</span> <Tap text={g.title} /></h1>
      <p className="ar-big">{g.titleAr}</p>
      {g.summary && <div className="gsum gsum-ar" dir="rtl"><b>باختصار:</b> <span>{g.summary}</span></div>}
      <GrammarBar g={g} />
      <Blocks blocks={g.blocks} />
      <div className="lesson-end"><div className="pn" dir="ltr">
        {GRAMMAR[i - 1] ? <a className="btn ghost" href={'#/grammar/' + GRAMMAR[i - 1].id}>← {GRAMMAR[i - 1].title}</a> : <span />}
        {GRAMMAR[i + 1] && <a className="btn ghost" href={'#/grammar/' + GRAMMAR[i + 1].id}>{GRAMMAR[i + 1].title} →</a>}
      </div></div>
    </div>
  )
}

function ReviewPage({ id }) {
  const r = REVIEWS.find((x) => x.id === id)
  if (!r) return <p>Not found</p>
  return (
    <div className="lesson">
      <h1 className="lesson-title" dir="ltr">🧩 Revision Test {r.id} <small>(Consolidation Review)</small></h1>
      <p className="ar-big">{r.titleAr}</p>
      <div className="gsum"><b>What is this?</b> <span>A cumulative revision test from the Ministry book on Units {r.id === 'A' ? '1 & 2' : '3 & 4'}. It mixes reading, vocabulary, grammar and writing from both units, and every question is solved.</span></div>
      <div className="lbar" dir="ltr"><SectionSelect blocks={r.blocks} label="Parts of this test" k={r.id} /></div>
      <Blocks blocks={r.blocks} />
    </div>
  )
}

function VocabBank() {
  const [q, setQ] = useState('')
  const [unit, setUnit] = useState(0)
  const all = useMemo(() => {
    const out = []
    ALL_LESSONS.forEach((l) => l.blocks.forEach((b) => { if (b.type === 'vocab') b.items.forEach((v) => out.push({ ...v, lesson: l.id, unit: l.unit })) }))
    return out
  }, [])
  const list = all.filter((v) => (!unit || v.unit === unit) && (!q || (v.w + ' ' + v.ar).toLowerCase().includes(q.toLowerCase())))
  return (
    <div>
      <h1 className="page-title">🔤 Word Bank</h1>
      <p className="lead">{all.length} words from every lesson. Tap 🔊 to hear the pronunciation.</p>
      <div className="filters">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search in English or Arabic" />
        <select value={unit} onChange={(e) => setUnit(+e.target.value)}>
          <option value={0}>All units</option>
          {UNITS.map((u) => <option key={u.id} value={u.id}>Unit {u.id}</option>)}
        </select>
      </div>
      <Blocks blocks={[{ type: 'vocab', title: 'Word Bank', titleAr: list.length + ' words', items: list.length ? list : [{ w: '—', ar: 'No results' }] }]} />
    </div>
  )
}

function TipsPage() {
  return (
    <div className="lesson">
      <h1 className="page-title">🎯 Exam Tips</h1>
      <Blocks blocks={EXAM_TIPS} />
    </div>
  )
}

function StoryPage() {
  useEffect(() => { window.location.replace(STORY_URL) }, [])
  return (
    <div className="lesson">
      <h1 className="page-title">📖 The Lost World – Sir Arthur Conan Doyle</h1>
      <div className="block soon">
        <p>The set story for the 2nd year Egyptian Baccalaureate is <b>The Lost World</b>. It has its own complete website with every chapter, translation, explanations and questions with answers.</p>
        <a className="btn" href={STORY_URL} target="_blank" rel="noreferrer">Open the story website ↗</a>
      </div>
    </div>
  )
}

function SearchPage({ q }) {
  const ql = q.toLowerCase()
  const results = useMemo(() => {
    if (!ql) return []
    const out = []
    const scan = (where, href, blocks) => {
      blocks.forEach((b) => {
        const texts = []
        if (b.paras) b.paras.forEach((p) => texts.push([p.en, p.ar]))
        if (b.items) b.items.forEach((it) => texts.push([it.q || it.s || it.w || it.en || (typeof it === 'string' ? it : ''), it.qAr || it.sAr || it.ar || '']))
        if (b.groups) b.groups.forEach((g) => g.items.forEach((it) => texts.push([it.q, it.qAr])))
        if (b.en) texts.push([b.en, b.ar])
        if (b.task) texts.push([b.task, b.taskAr])
        texts.forEach(([en, ar]) => {
          if ((en && en.toLowerCase().includes(ql)) || (ar && ar.includes(q))) out.push({ where, href, en, ar })
        })
      })
    }
    ALL_LESSONS.forEach((l) => scan(l.id + ' ' + l.title, '/lesson/' + l.id, l.blocks))
    GRAMMAR.forEach((g) => scan('Grammar: ' + g.title, '/grammar/' + g.id, g.blocks))
    REVIEWS.forEach((r) => scan('Review ' + r.id, '/review/' + r.id, r.blocks))
    return out.slice(0, 80)
  }, [ql, q])
  return (
    <div>
      <h1 className="page-title">Search results: “{q}”</h1>
      {!results.length && <p className="lead">No results.</p>}
      <div className="results">
        {results.map((r, i) => (
          <a key={i} href={'#' + r.href} className="result">
            <small dir="ltr">{r.where}</small>
            {r.en && <div dir="ltr">{r.en.length > 220 ? r.en.slice(0, 220) + '…' : r.en}</div>}
          </a>
        ))}
      </div>
    </div>
  )
}

export { Tap, SpeakBtn }

/* ---------- student progress ---------- */
function pct(a, b) { return b ? Math.round((100 * a) / b) : 0 }
function Bar({ v, tone }) { return <div className={'pbar ' + (tone || '')}><span style={{ width: Math.min(100, v) + '%' }} /></div> }
function toneOf(acc, n) { return n < 3 ? '' : acc >= 80 ? 'good' : acc >= 60 ? 'mid' : 'low' }

function ProgressPage() {
  const done = doneStore.use()
  const prog = progStore.use()
  const visits = visitStore.use()
  const [moa, setMoa] = useState(null)
  const [sure, setSure] = useState(false)
  useEffect(() => { import('./data/moasser.js').then((m) => setMoa(m.MOASSER)) }, [])
  const ent = Object.entries(prog)
  const stat = (prefix) => { const xs = ent.filter(([k]) => k.startsWith(prefix)); return { n: xs.length, ok: xs.filter(([, v]) => v).length } }
  const moaTotal = (lid) => (moa && moa[lid] ? moa[lid].reduce((n, e) => n + e.items.filter((it) => it.o && it.a != null).length, 0) : 0)
  const L = stat('L:'), M = stat('M:')
  const nDone = ALL_LESSONS.filter((l) => done[l.id]).length
  const rows = ALL_LESSONS.map((l) => {
    const a = stat('L:' + l.id + ':'), m = stat('M:' + l.id + ':')
    return { l, a, m, ga: gradable(l), gm: moaTotal(l.id), seen: visits['L:' + l.id] }
  })
  const weak = rows.filter((r) => (r.a.n + r.m.n) >= 5 && pct(r.a.ok + r.m.ok, r.a.n + r.m.n) < 60)
  const last = Object.entries(visits).sort((a, b) => b[1] - a[1])[0]
  const lastHref = last ? (last[0].startsWith('M:') ? '#/moasser/' + last[0].slice(2) : '#/lesson/' + last[0].slice(2)) : null
  const next = ALL_LESSONS.find((l) => !done[l.id])
  return (
    <div className="lesson progress-page">
      <h1 className="page-title">📊 My Progress</h1>
      <p className="lead">Your progress is saved automatically on this device: lessons you mark as done, and every question you answer (your first try counts).</p>
      <div className="pcards">
        <div className="pcard"><small>Lessons done</small><b>{nDone}/{ALL_LESSONS.length}</b><Bar v={pct(nDone, ALL_LESSONS.length)} /></div>
        <div className="pcard"><small>Ministry book questions</small><b>{L.n}</b><span>{L.n ? pct(L.ok, L.n) + '% correct' : 'not started'}</span><Bar v={pct(L.ok, L.n)} tone={toneOf(pct(L.ok, L.n), L.n)} /></div>
        <div className="pcard"><small>Al-Moasser questions</small><b>{M.n}</b><span>{M.n ? pct(M.ok, M.n) + '% correct' : 'not started'}</span><Bar v={pct(M.ok, M.n)} tone={toneOf(pct(M.ok, M.n), M.n)} /></div>
      </div>
      <div className="pnext">
        {lastHref && <a className="btn" href={lastHref}>▶ Continue where you stopped</a>}
        {next && <a className="btn ghost" href={'#/lesson/' + next.id}>Next lesson to finish: {next.id}</a>}
      </div>
      {weak.length > 0 && (
        <div className="weak">
          <h3>⚠️ Lessons to review (less than 60% correct)</h3>
          {weak.map((r) => <a key={r.l.id} href={'#/lesson/' + r.l.id}>{r.l.id} {r.l.title} – {pct(r.a.ok + r.m.ok, r.a.n + r.m.n)}%</a>)}
        </div>
      )}
      {UNITS.map((u) => (
        <section key={u.id} className="punit" style={{ '--uc': u.color }}>
          <h2>Unit {u.id}: {u.title} <small>{u.lessons.filter((l) => done[l.id]).length}/{u.lessons.length} done</small></h2>
          <div className="ptable">
            <div className="prow phead"><span>Lesson</span><span>Ministry book</span><span>Al-Moasser</span></div>
            {rows.filter((r) => r.l.unit === u.id).map(({ l, a, m, ga, gm, seen }) => (
              <div key={l.id} className="prow">
                <span><a href={'#/lesson/' + l.id}>{done[l.id] ? '✔ ' : seen ? '◐ ' : '○ '}{l.id} {l.title}</a></span>
                <span>{a.n ? <>{a.n}/{ga} answered · <b>{pct(a.ok, a.n)}%</b></> : <i>–</i>}<Bar v={pct(a.n, ga)} tone={toneOf(pct(a.ok, a.n), a.n)} /></span>
                <span>{m.n ? <>{m.n}/{gm || '…'} answered · <b>{pct(m.ok, m.n)}%</b></> : <a href={'#/moasser/' + l.id}><i>start</i></a>}<Bar v={pct(m.n, gm)} tone={toneOf(pct(m.ok, m.n), m.n)} /></span>
              </div>
            ))}
          </div>
        </section>
      ))}
      <p className="note">✔ done · ◐ opened · ○ not opened yet. The bar shows how many questions you answered; its colour shows your score (green 80%+, amber 60–79%, red below 60%).</p>
      <button className={'btn ghost reset' + (sure ? ' danger' : '')} onClick={() => { if (sure) { resetProgress(); setSure(false) } else setSure(true) }}>
        {sure ? 'Tap again to delete all progress' : 'Reset my progress'}
      </button>
    </div>
  )
}
