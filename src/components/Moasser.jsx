import { useEffect, useState } from 'react'
import { Tap, SpeakBtn } from './Tap.jsx'
import { lookupOnline, useArMode, useStored, go, recordAnswer, markVisit } from '../lib.js'

const UNIT_NAMES = {
  1: 'Living Well in a Complex World',
  2: 'Leisure Time',
  3: 'Echoes of the Past',
  4: 'The Power of Choice',
  5: 'The Greenhouse Effect',
}
const LESSON_NAMES = {
  '1.1': 'Social Media and Self-Image', '1.2': 'Exploring Modern Lifestyles', '1.3': 'Whose Responsibility Is It?', '1.4': 'Understanding Mental Health', '1.5': 'Summative Assessment',
  '2.1': 'Screen Time and Young People', '2.2': 'Creative Arts as Leisure Activities', '2.3': 'Sport and Physical Activity as Leisure', '2.4': 'Not Exactly a Relaxing Day', '2.5': 'Summative Assessment',
  '3.1': 'Sites of Memory', '3.2': 'The Museum as a Storyteller', '3.3': 'The Viral Past', '3.4': 'Social Media and Historical Events', '3.5': 'Summative Assessment',
  '4.1': 'Food Waste', '4.2': 'Beyond the Brand', '4.3': 'Digital Consumption', '4.4': 'Black Friday and Sales Culture', '4.5': 'Summative Assessment',
  '5.1': 'The Climate Crisis', '5.2': 'Renewable Energy', '5.3': 'Greening Projects in Egypt', '5.4': 'Individual and Collective Actions', '5.5': 'Summative Assessment',
}

const KW = /(Key vocabulary|Important vocabulary|Vocabulary in context|Definitions|Synonyms|Antonyms|Word Family|Collocations|Getting Started|Check your understanding|Special Cases|General Exercises|Exercises? on|Summative)/i
export const cleanH = (h) => { const m = (h || '').match(KW); return m ? h.slice(m.index).replace(/\b0n\b/, 'On') : '' }
const CATS = ['All', 'Vocabulary', 'Grammar', 'Listening & Reading', 'Writing', 'Summative']
function catOf(h) {
  const x = (h || '').toLowerCase()
  if (/listening|reading/.test(x)) return 'Listening & Reading'
  if (/writing/.test(x)) return 'Writing'
  if (/summative/.test(x)) return 'Summative'
  if (/getting started|check your understanding|special cases|present perfect|grammar/.test(x)) return 'Grammar'
  if (/vocab|synonym|antonym|definition|word famil|collocation|scenario/.test(x)) return 'Vocabulary'
  return null
}
function categorize(exs) {
  let prev = 'Vocabulary'
  return exs.map((ex) => { const c = catOf(cleanH(ex.h)) || prev; prev = c; return c })
}
const jump = (id) => { const el = document.getElementById(id); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 130, behavior: 'smooth' }) }

/* translate a whole sentence on demand (Google → MyMemory, cached) */
function OnlineAr({ text }) {
  const g = useArMode()
  const [ar, setAr] = useState(null)
  const [busy, setBusy] = useState(false)
  if (!g && ar == null) return null
  if (ar) return <div className="a-ar forced">{ar}</div>
  return (
    <button className="mini" disabled={busy} onClick={async () => { setBusy(true); const t = await lookupOnline(text); setAr(t || 'Translation not available right now – tap the words to see their meanings.'); setBusy(false) }}>
      {busy ? 'Translating…' : 'Translate'}
    </button>
  )
}

function MItem({ it, showAll, qid }) {
  const [pick, setPick] = useState(null)
  const [open, setOpen] = useState(false)
  const letters = it.L ? it.L.split('') : ['a', 'b', 'c', 'd']
  const hasAns = it.a != null
  const visible = showAll || open || pick != null
  return (
    <li className="qa">
      <div className="qa-q">
        <span className="qn">{it.n}</span>
        <div className="qa-main">
          <div className="q-row"><Tap text={it.q} as="div" className="q-text" /><SpeakBtn text={it.q} /></div>
          <OnlineAr text={it.q} />
          {it.o && (
            <ol className="opts" dir="ltr">
              {it.o.map((o, k) => {
                let cls = 'opt'
                if (hasAns && visible) { if (k === it.a) cls += ' right'; else if (k === pick) cls += ' wrong' }
                else if (!hasAns && k === pick) cls += ' picked'
                return <li key={k} className={cls} onClick={() => { if (pick == null && hasAns) recordAnswer(qid, k === it.a); setPick(k) }}><span className="opt-l">{letters[k]}</span> <Tap text={o} /></li>
              })}
            </ol>
          )}
        </div>
      </div>
      {it.o && hasAns && pick != null && (
        <div className="answer"><div className={pick === it.a ? 'verdict ok' : 'verdict no'}>{pick === it.a ? '✔ Correct!' : '✘ The correct answer is (' + letters[it.a] + ') ' + it.o[it.a]}</div></div>
      )}
      {it.o && hasAns && pick == null && visible && (
        <div className="answer"><div className="verdict ok">Answer: ({letters[it.a]}) {it.o[it.a]}</div></div>
      )}
      {!it.o && it.t && (
        <div className="qa-a">
          <button className={'reveal' + (visible ? ' on' : '')} onClick={() => setOpen(!open)}>{visible ? 'Hide answer' : 'Show answer'}</button>
          {visible && <div className="answer"><div className="q-row"><Tap text={it.t} as="div" className="a-en" /><SpeakBtn text={it.t} /></div><OnlineAr text={it.t} /></div>}
        </div>
      )}
    </li>
  )
}

function MExercise({ ex, idx, cat, lid }) {
  const [all, setAll] = useState(false)
  const [showText, setShowText] = useState(true)
  const [showKey, setShowKey] = useState(false)
  const nAns = ex.items.filter((it) => it.a != null || it.t).length
  return (
    <section className="block mex" id={'mx-' + idx}>
      <header className="block-head">
        <div>
          <div className="mex-meta"><span className="mex-h">{cleanH(ex.h) || cat}</span><span className="mex-p">Page {ex.p}</span></div>
          {ex.i && <h3 className="en-title" dir="ltr"><Tap text={ex.i} /></h3>}
        </div>
        <div className="tools">
          <span className="mex-count">{ex.items.length} questions</span>
          {nAns > 0 && <button className="mini" onClick={() => setAll(!all)}>{all ? 'Hide all answers' : 'Show all answers'}</button>}
        </div>
      </header>
      {ex.x && (
        <div className="mex-text">
          <button className="mini" onClick={() => setShowText(!showText)}>{showText ? 'Hide text' : 'Show text'}</button>
          <SpeakBtn text={ex.x} id={'mx-text-' + idx} label="Listen to the text" />
          {showText && <><Tap text={ex.x} as="p" /><OnlineAr text={ex.x.slice(0, 480)} /></>}
        </div>
      )}
      <ol className="qa-list">{ex.items.map((it, i) => <MItem key={i} it={it} showAll={all} qid={'M:' + lid + ':' + idx + ':' + it.n} />)}</ol>
      {ex.k && (
        <div className="mex-key">
          <button className="mini" onClick={() => setShowKey(!showKey)}>{showKey ? 'Hide answer key' : 'Answer key for this exercise'}</button>
          {showKey && <Tap text={ex.k} as="div" className="a-en" />}
        </div>
      )}
    </section>
  )
}

export function MoasserPage({ id }) {
  const [data, setData] = useState(null)
  const [cat, setCat] = useStored('moaCat', 'All')
  useEffect(() => { if (/^\d\.\d$/.test(id || '')) markVisit('M:' + id) }, [id])
  useEffect(() => { import('../data/moasser.js').then((m) => setData(m.MOASSER)) }, [])
  const lid = id && /^\d\.\d$/.test(id) ? id : '1.1'
  const unit = +lid[0]
  if (!data) return <div className="lesson"><h1 className="page-title">📗 Al-Moasser</h1><p className="lead">Loading questions…</p></div>
  const exs = data[lid] || []
  const cats = categorize(exs)
  const shown = exs.map((ex, i) => ({ ex, i, c: cats[i] })).filter((x) => cat === 'All' || x.c === cat)
  const total = Object.values(data).reduce((n, l) => n + l.reduce((m, e) => m + e.items.length, 0), 0)
  const qn = exs.reduce((n, e) => n + e.items.length, 0)
  return (
    <div className="lesson moasser">
      <h1 className="page-title">📗 Al-Moasser – Questions & Answers</h1>
      <p className="lead">{total.toLocaleString('en-US')} questions from Al-Moasser, organized by unit and lesson, with answers from its answer book. Choose an answer and it is checked instantly; tap any word to see its meaning.</p>
      <div className="gchips">
        {[1, 2, 3, 4, 5].map((u) => (
          <a key={u} href={'#/moasser/' + u + '.1'} className={'gchip' + (u === unit ? ' on' : '')}>Unit {u}</a>
        ))}
      </div>
      <div className="mtabs" dir="ltr">
        {[1, 2, 3, 4, 5].map((l) => {
          const k = unit + '.' + l
          return (
            <a key={k} href={'#/moasser/' + k} className={'mtab' + (k === lid ? ' on' : '')}>
              <b>{l === 5 ? 'Summative' : 'Lesson ' + k}</b><small>{LESSON_NAMES[k]}</small>
            </a>
          )
        })}
      </div>
      <h2 className="sec-title" dir="ltr" style={{ textAlign: 'left' }}>Unit {unit}: {UNIT_NAMES[unit]} — {LESSON_NAMES[lid]} <small className="mex-count">{qn} questions</small></h2>
      <div className="lbar" dir="ltr">
        <select className="lsel" value={lid} onChange={(e) => go('/moasser/' + e.target.value)} aria-label="Choose lesson">
          {[1, 2, 3, 4, 5].map((u) => (
            <optgroup key={u} label={'Unit ' + u + ': ' + UNIT_NAMES[u]}>
              {[1, 2, 3, 4, 5].map((l) => <option key={l} value={u + '.' + l}>{u + '.' + l} – {LESSON_NAMES[u + '.' + l]}</option>)}
            </optgroup>
          ))}
        </select>
        <select className="lsel" value="" onChange={(e) => e.target.value && jump(e.target.value)} aria-label="Jump to exercise">
          <option value="">☰ Exercises ({shown.length})</option>
          {shown.map(({ ex, i, c }) => <option key={i} value={'mx-' + i}>{(cleanH(ex.h) || c) + ' – p.' + ex.p + ' (' + ex.items.length + ' Q)'}</option>)}
        </select>
        <div className="catchips">
          {CATS.map((c) => {
            const n = c === 'All' ? exs.length : cats.filter((x) => x === c).length
            if (!n) return null
            return <button key={c} className={'gchip' + (c === cat ? ' on' : '')} onClick={() => { setCat(c); setTimeout(() => jump('mx-list'), 60) }}>{c} <small>{n}</small></button>
          })}
        </div>
      </div>
      <div id="mx-list" className="mx-list-head" dir="ltr">{cat === 'All' ? 'All exercises' : cat} · {shown.length} exercises · {shown.reduce((n, x) => n + x.ex.items.length, 0)} questions</div>
      {shown.map(({ ex, i, c }) => <MExercise key={lid + i} ex={ex} idx={i} cat={c} lid={lid} />)}
    </div>
  )
}
