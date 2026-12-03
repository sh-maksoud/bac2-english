import { Mixed, HAS_AR, startsAr } from './Mixed.jsx'
import { useState } from 'react'
import { Tap, SpeakBtn, SaveWord } from './Tap.jsx'
import { go, useArMode, recordAnswer } from '../lib.js'
import { GRAMMAR } from '../data/grammar.js'

const TAG_AR = {
  Identify: 'حدِّد', Explain: 'اشرح', Analyze: 'حلِّل', Evaluate: 'قيِّم', JRE: 'JRE – برِّر وعلِّل بالدليل',
  Discuss: 'ناقش', Practice: 'تدريب', Complete: 'أكمل', Choose: 'اختر', Rewrite: 'أعد الكتابة', Combine: 'اربط', Write: 'اكتب', Find: 'استخرج', Correct: 'صحِّح',
}

function ArToggle({ ar }) {
  const g = useArMode()
  const [local, setLocal] = useState(null)
  if (!ar) return null
  const show = local == null ? g : local
  return (
    <>
      {!g && <button className="mini" onClick={() => setLocal(!show)}>{show ? 'Hide translation' : 'Translate'}</button>}
      {show && <div className={'ar-line' + (local ? ' forced' : '')}>{ar}</div>}
    </>
  )
}

function ArAnswer({ ar }) {
  const g = useArMode()
  const [local, setLocal] = useState(false)
  if (!ar) return null
  if (g || local) return <div className={'a-ar' + (local ? ' forced' : '')}>{ar}</div>
  return <button className="mini" onClick={() => setLocal(true)}>Translate answer</button>
}

const isEnglish = (t) => typeof t === 'string' && /[A-Za-z]{3}/.test(t) && !/[\u0600-\u06FF]/.test(t)
function Note({ text }) {
  if (!text) return null
  return isEnglish(text) ? <div className="note"><Tap text={text} /></div> : <p className="note ar-note"><Mixed text={text} /></p>
}

function Section({ title, titleAr, children, tools, kind = '' }) {
  return (
    <section className={'block ' + kind}>
      {(title || titleAr) && (
        <header className="block-head">
          <div>
            {title && <h3 dir="ltr" className="en-title"><Tap text={title} /></h3>}
            {titleAr && <div className="block-sub">{titleAr}</div>}
          </div>
          {tools}
        </header>
      )}
      {children}
    </section>
  )
}

/* ---------- reading text ---------- */
function TextBlock({ b }) {
  const g = useArMode()
  const [local, setLocal] = useState(null)
  const allAr = local == null ? g : local
  const whole = b.paras.map((p) => p.en).join(' ')
  return (
    <Section
      title={b.title}
      titleAr={b.titleAr}
      kind={b.script ? 'listening' : 'reading'}
      tools={
        <div className="tools">
          <SpeakBtn text={whole} id={'txt:' + b.title} label="Listen" />
          <button className="mini" onClick={() => setLocal(!allAr)}>{allAr ? 'Hide translation' : 'Translate the text'}</button>
        </div>
      }
    >
      <Note text={b.note} />
      {b.audio && <div className="rec"><b>🎧 Original recording</b><audio controls preload="none" src={b.audio} /></div>}
      {b.paras.map((p, i) => <Para key={i} p={p} n={b.numbered === false ? null : i + 1} forceAr={allAr} />)}
    </Section>
  )
}

function Para({ p, n, forceAr }) {
  const show = forceAr
  return (
    <div className="para">
      <div className="para-side">
        {n && <span className="pnum">{p.label || n}</span>}
        <SpeakBtn text={p.en} />
      </div>
      <div className="para-body">
        <Tap text={p.en} as="p" />
        {show && <p className="ar-para forced">{p.ar}</p>}
      </div>
    </div>
  )
}

/* ---------- questions with answers ---------- */
const stripNum = (t) => { const x = String(t).replace(/^\d+\.\s*/, ''); return x.trim() ? x : t }
function QAItem({ it, idx, showAll, pid }) {
  const [open, setOpen] = useState(false)
  const [pick, setPick] = useState(null)
  const visible = open || showAll || pick != null
  return (
    <li className="qa">
      <div className="qa-q">
        <span className="qn">{it.n || idx + 1}</span>
        <div className="qa-main">
          {it.tag && <span className={'tag t-' + it.tag}>{it.tag}<span className="tag-ar"> · {TAG_AR[it.tag] || ''}</span></span>}
          <div className="q-row"><Tap text={stripNum(it.q)} as="div" className="q-text" /><SpeakBtn text={stripNum(it.q)} /></div>
          <ArToggle ar={it.qAr} />
          {it.opts && (
            <ol className="opts" type="a" dir="ltr">
              {it.opts.map((o, k) => {
                let cls = 'opt'
                if (pick != null || showAll || open) {
                  if (k === it.ans) cls += ' right'
                  else if (k === pick) cls += ' wrong'
                }
                return (
                  <li key={k} className={cls} onClick={() => { if (pick == null && it.ans != null && pid) recordAnswer(pid + ':' + idx, k === it.ans); setPick(k) }}>
                    <span className="opt-l">{'abcd'[k]}</span> <Tap text={o} />
                  </li>
                )
              })}
            </ol>
          )}
        </div>
      </div>
      {(it.a || it.aAr) && (
        <div className="qa-a">
          {(!it.opts || it.ans == null) && (
            <button className={'reveal' + (visible ? ' on' : '')} onClick={() => setOpen(!open)}>
              {visible ? 'Hide answer' : 'Show answer'}
            </button>
          )}
          {visible && (
            <div className="answer">
              {it.opts && it.ans != null && pick != null && (
                <div className={pick === it.ans ? 'verdict ok' : 'verdict no'}>
                  {pick === it.ans ? '✔ Correct!' : '✘ The correct answer is (' + 'abcd'[it.ans] + ')'}
                </div>
              )}
              {it.a && <div className="q-row"><Tap text={it.a} as="div" className="a-en" /><SpeakBtn text={it.a} /></div>}
              <ArAnswer ar={it.aAr} />
            </div>
          )}
        </div>
      )}
      {it.pending && <div className="pending">⏳ {it.pending}</div>}
    </li>
  )
}

function QABlock({ b, pid }) {
  const [all, setAll] = useState(false)
  return (
    <Section
      title={b.title}
      titleAr={b.titleAr}
      tools={b.items.some((x) => x.a || x.aAr) ? <button className="mini" onClick={() => setAll(!all)}>{all ? 'Hide all answers' : 'Show all answers'}</button> : null}
    >
      <Note text={b.note} />
      {b.noteAr && <Note text={b.noteAr} />}
      {b.example && <div className="example"><Tap text={b.example} /></div>}
      <ol className="qa-list">
        {b.items.map((it, i) => <QAItem key={i} it={it} idx={i} showAll={all} pid={pid} />)}
      </ol>
    </Section>
  )
}

/* ---------- True / False / Not Given ---------- */
function TFItem({ it, i, showAll, pid }) {
  const [pick, setPick] = useState(null)
  const choices = it.choices || ['T', 'F', 'NG']
  const visible = pick != null || showAll
  return (
    <li className="tf">
      <div className="tf-s">
        <span className="qn">{i + 1}</span>
        <div className="qa-main">
          <div className="q-row"><Tap text={it.s} as="div" className="q-text" /><SpeakBtn text={it.s} /></div>
          <ArToggle ar={it.sAr} />
        </div>
      </div>
      <div className="tf-btns">
        {choices.map((c) => (
          <button
            key={c}
            className={'tfb' + (visible && c === it.a ? ' right' : '') + (pick === c && c !== it.a ? ' wrong' : '')}
            onClick={() => { if (pick == null && pid) recordAnswer(pid + ':' + i, c === it.a); setPick(c) }}
          >{c}</button>
        ))}
      </div>
      {visible && (
        <div className="answer">
          <div className={'verdict ' + (pick == null || pick === it.a ? 'ok' : 'no')}>
            Answer: <b>{it.a === 'T' ? 'True' : it.a === 'F' ? 'False' : 'Not Given'}</b>
          </div>
          {it.j && <Tap text={it.j} as="div" className="a-en" />}
          <ArAnswer ar={it.jAr} />
        </div>
      )}
    </li>
  )
}

function TFBlock({ b, pid }) {
  const [all, setAll] = useState(false)
  return (
    <Section title={b.title || 'True (T), False (F) or Not Given (NG)'} titleAr={b.titleAr || 'صح أم خطأ أم غير مذكور؟ مع التبرير'} tools={<button className="mini" onClick={() => setAll(!all)}>{all ? 'Hide all answers' : 'Show all answers'}</button>}>
      <Note text={b.note} />
      <ol className="qa-list">
        {b.items.map((it, i) => <TFItem key={i} it={it} i={i} showAll={all} pid={pid} />)}
      </ol>
    </Section>
  )
}

/* ---------- vocabulary ---------- */
function VocabBlock({ b }) {
  const [mode, setMode] = useState('table')
  const [card, setCard] = useState(0)
  const [flip, setFlip] = useState(false)
  const items = b.items
  const cur = items[card % items.length]
  return (
    <Section
      title={b.title || 'Vocabulary'}
      titleAr={b.titleAr || 'الكلمات ومعانيها'}
      kind="vocab"
      tools={
        <div className="tools">
          <button className={'mini' + (mode === 'table' ? ' active' : '')} onClick={() => setMode('table')}>Table</button>
          <button className={'mini' + (mode === 'cards' ? ' active' : '')} onClick={() => { setMode('cards'); setFlip(false) }}>Flashcards</button>
        </div>
      }
    >
      {mode === 'table' ? (
        <div className="vtable">
          {items.map((v, i) => (
            <div className="vrow" key={i}>
              <div className="vw" dir="ltr"><SpeakBtn text={v.w} /> <SaveWord w={v.w} ar={v.ar} small /> <b><Tap text={v.w} /></b>{v.pos && <i> ({v.pos})</i>}</div>
              <div className="var">{v.ar}</div>
              {v.m && <Tap text={v.m} as="div" className="vm" />}
              {v.ex && <div className="vex" dir="ltr"><span className="vex-l">e.g.</span> <Tap text={v.ex} /> <SpeakBtn text={v.ex} /></div>}
              {v.exAr && <div className="vex-ar"><Mixed text={v.exAr} /></div>}
            </div>
          ))}
        </div>
      ) : (
        <div className="cards">
          <div className={'flash' + (flip ? ' flipped' : '')} onClick={() => setFlip(!flip)}>
            {!flip ? (
              <div className="flash-front" dir="ltr">{cur.w}<small>Tap to see the meaning</small></div>
            ) : (
              <div className="flash-back">
                <div className="var big">{cur.ar}</div>
                {cur.m && <div className="vm" dir="ltr">{cur.m}</div>}
                {cur.ex && <div className="vex" dir="ltr">{cur.ex}</div>}
                {cur.exAr && <div className="vex-ar"><Mixed text={cur.exAr} /></div>}
              </div>
            )}
          </div>
          <div className="cards-nav">
            <button className="mini" onClick={() => { setCard((card - 1 + items.length) % items.length); setFlip(false) }}>Previous</button>
            <span>{(card % items.length) + 1} / {items.length}</span>
            <SpeakBtn text={cur.w} />
            <button className="mini" onClick={() => { setCard((card + 1) % items.length); setFlip(false) }}>Next</button>
          </div>
        </div>
      )}
      {b.key && <div className="key"><b>Matching answers:</b> <span dir="ltr">{b.key}</span></div>}
    </Section>
  )
}

/* ---------- tips / tricks ---------- */

/* a tip like "rule: ✘ wrong ✔ right" -> rule on one line, examples on their own lines */
function TipText({ text }) {
  const t = String(text)
  if (t.includes('\n')) {
    const [head, ...lines] = t.split('\n')
    return <><Mixed text={head} />{lines.map((l, i) => /^[✘✔]/.test(l)
      ? <span key={i} dir="ltr" className={'tip-ex ' + (l.startsWith('✘') ? 'bad' : 'good')}>{l}</span>
      : <span key={i} className="tip-line"><Mixed text={l} /></span>)}</>
  }
  const parts = t.split(/\s(?=[✘✔]\s)/)
  if (parts.length < 2 || !HAS_AR.test(parts[0])) return <Mixed text={t} />
  return (
    <>
      <Mixed text={parts[0]} />
      {parts.slice(1).map((p, i) => {
        const m = p.match(/^(.*?)\s*([(\[–-]?\s*[^A-Za-z]*[\u0600-\u06FF].*)$/)
        const ex = m ? m[1] : p, note = m ? m[2].replace(/^[(\[–-]\s*/, '').replace(/[)\].]+$/, '') : ''
        return <span key={i} className="tip-exw"><span dir="ltr" className={'tip-ex ' + (p.startsWith('✘') ? 'bad' : 'good')}>{ex}</span>{note && <span className="tip-note"><Mixed text={note} /></span>}</span>
      })}
    </>
  )
}

function TipBlock({ b }) {
  return (
    <Section kind="tip" titleAr={b.titleAr || 'تريكات وملاحظات مهمة'} title={b.title || '💡 Tips & Tricks'}>
      <ul className="tips">
        {b.items.map((t, i) => <li key={i} dir={typeof t === 'string' && startsAr(t) ? 'rtl' : 'ltr'}>{typeof t === 'string' ? <TipText text={t} /> : <><Tap text={t.en} /> — <Mixed text={t.ar} /></>}</li>)}
      </ul>
    </Section>
  )
}

/* ---------- writing ---------- */
function WritingBlock({ b }) {
  const g = useArMode()
  const [show, setShow] = useState(false)
  const [arL, setAr] = useState(null)
  const ar = arL == null ? g : arL
  return (
    <Section title={b.title || 'Writing'} titleAr={b.titleAr || 'الكتابة – مع نموذج إجابة'} kind="writing">
      <div className="task"><Tap text={b.task} as="div" /><ArToggle ar={b.taskAr} /></div>
      {b.plan && (
        <ol className="plan">
          {b.plan.map((p, i) => <li key={i}>{p}</li>)}
        </ol>
      )}
      <div className="tools">
        <button className={'reveal' + (show ? ' on' : '')} onClick={() => setShow(!show)}>{show ? 'Hide model answer' : 'Model answer'}</button>
        {show && b.modelAr && <button className="mini" onClick={() => setAr(!ar)}>{ar ? 'Hide translation' : 'Translate'}</button>}
        {show && <SpeakBtn text={b.model.replace(/\n/g, ' ')} id={'model:' + b.task} label="Listen" />}
      </div>
      {show && (
        <div className="model">
          {b.model.split('\n').map((l, i) => <Tap key={i} text={l} as="p" />)}
          {b.words && <div className="wc">≈ {b.model.split(/\s+/).filter(Boolean).length} words</div>}
          {ar && b.modelAr && <div className={'ar-para' + (arL ? ' forced' : '')}>{b.modelAr.split('\n').map((l, i) => <p key={i}>{l}</p>)}</div>}
        </div>
      )}
    </Section>
  )
}

/* ---------- listening (scripts pending) ---------- */
function ListeningBlock({ b, pid }) {
  const [all, setAll] = useState(false)
  return (
    <Section title={b.title} titleAr="الاستماع" kind="listening"
      tools={<button className="mini" onClick={() => setAll(!all)}>{all ? 'Hide all answers' : 'Show all answers'}</button>}>
      {b.note && <p className="note ar-note">{b.note}</p>}
      {b.groups.map((g, gi) => (
        <div key={gi} className="lgroup">
          <Tap text={g.title} as="h4" />
          {g.titleAr && <div className="block-sub">{g.titleAr}</div>}
          <ol className="qa-list">
            {g.items.map((it, i) => <QAItem key={i} it={it} idx={i} showAll={all} pid={pid && pid + ':' + gi} />)}
          </ol>
        </div>
      ))}
    </Section>
  )
}

/* ---------- table ---------- */
function TableBlock({ b }) {
  return (
    <Section title={b.title} titleAr={b.titleAr}>
      <div className="table-wrap">
        <table dir="ltr">
          {b.head && <thead><tr>{b.head.map((h, i) => <th key={i}><Tap text={h} /></th>)}</tr></thead>}
          <tbody>
            {b.rows.map((r, i) => <tr key={i}>{r.map((c, k) => <td key={k}>{/[\u0600-\u06FF]/.test(c) ? <Mixed text={c} /> : <Tap text={c} />}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
      {b.ar && <p className="ar-line"><Mixed text={b.ar} /></p>}
    </Section>
  )
}

function IntroBlock({ b }) {
  const g = useArMode()
  return (
    <div className="intro">
      <Tap text={b.en} as="p" />
      {g && b.ar && <p className="ar-para"><Mixed text={b.ar} /></p>}
    </div>
  )
}

function GrammarLink({ b }) {
  const g = GRAMMAR.find((x) => x.id === b.ref)
  if (!g) return null
  return (
    <Section kind="glink" title={'📘 Grammar: ' + g.title} titleAr="قاعدة الدرس">
      <p className="ar-line">{g.summary}</p>
      <button className="reveal" onClick={() => go('/grammar/' + g.id)}>Study the rule in detail →</button>
    </Section>
  )
}

function ListBlock({ b }) {
  return (
    <Section title={b.title} titleAr={b.titleAr}>
      <ul className="biling">
        {b.items.map((x, i) => <li key={i}><Tap text={x.en} as="div" />{x.ar && <div className="ar-line"><Mixed text={x.ar} /></div>}</li>)}
      </ul>
    </Section>
  )
}

export function blockLabel(b) {
  if (b.title) return b.title.replace(/^🎧\s*/, '🎧 ')
  return ({ intro: 'Introduction', vocab: 'Vocabulary', tfng: 'True / False', tip: 'Tips', grammar: 'Grammar rule', writing: 'Writing', listening: 'Listening', table: 'Table', list: 'List' })[b.type] || b.type
}
export function Blocks({ blocks, lid }) {
  return blocks.map((b, i) => <div key={i} id={'b-' + i} className="anchor">{renderBlock(b, i, lid ? 'L:' + lid + ':' + i : null)}</div>)
}
function renderBlock(b, i, pid) {
  {
    switch (b.type) {
      case 'intro': return <IntroBlock key={i} b={b} />
      case 'text': return <TextBlock key={i} b={b} />
      case 'qa': return <QABlock key={i} b={b} pid={pid} />
      case 'tfng': return <TFBlock key={i} b={b} pid={pid} />
      case 'vocab': return <VocabBlock key={i} b={b} />
      case 'tip': return <TipBlock key={i} b={b} />
      case 'writing': return <WritingBlock key={i} b={b} />
      case 'listening': return <ListeningBlock key={i} b={b} pid={pid} />
      case 'table': return <TableBlock key={i} b={b} />
      case 'grammar': return <GrammarLink key={i} b={b} />
      case 'list': return <ListBlock key={i} b={b} />
      default: return null
    }
  }
}

/* number of auto-marked questions in a lesson (MCQ with a key + True/False) */
export function gradable(lesson) {
  let n = 0
  lesson.blocks.forEach((b) => {
    if (b.type === 'qa') n += b.items.filter((it) => it.opts && it.ans != null).length
    if (b.type === 'tfng') n += b.items.length
    if (b.type === 'listening') b.groups.forEach((g) => { n += g.items.filter((it) => it.opts && it.ans != null).length })
  })
  return n
}
