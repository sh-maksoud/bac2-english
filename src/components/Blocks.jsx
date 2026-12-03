import { useState } from 'react'
import { Tap, SpeakBtn } from './Tap.jsx'
import { go, useArMode } from '../lib.js'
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
      {!g && <button className="mini" onClick={() => setLocal(!show)}>{show ? 'إخفاء الترجمة' : 'الترجمة'}</button>}
      {show && <div className="ar-line">{ar}</div>}
    </>
  )
}

function ArAnswer({ ar }) {
  const g = useArMode()
  const [local, setLocal] = useState(false)
  if (!ar) return null
  if (g || local) return <div className="a-ar">{ar}</div>
  return <button className="mini" onClick={() => setLocal(true)}>ترجمة الإجابة</button>
}

const isEnglish = (t) => typeof t === 'string' && /[A-Za-z]{3}/.test(t) && !/[\u0600-\u06FF]/.test(t)
function Note({ text }) {
  if (!text) return null
  return isEnglish(text) ? <div className="note"><Tap text={text} /></div> : <p className="note">{text}</p>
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
  const [allAr, setAllAr] = useState(false)
  const whole = b.paras.map((p) => p.en).join(' ')
  return (
    <Section
      title={b.title}
      titleAr={b.titleAr}
      kind="reading"
      tools={
        <div className="tools">
          <SpeakBtn text={whole} id={'txt:' + b.title} label="استمع للنص" />
          <button className="mini" onClick={() => setAllAr(!allAr)}>{allAr ? 'إخفاء الترجمة' : 'ترجمة النص كله'}</button>
        </div>
      }
    >
      <Note text={b.note} />
      {b.paras.map((p, i) => <Para key={i} p={p} n={b.numbered === false ? null : i + 1} forceAr={allAr} />)}
    </Section>
  )
}

function Para({ p, n, forceAr }) {
  const g = useArMode()
  const [ar, setAr] = useState(null)
  const show = forceAr || (ar == null ? g : ar)
  return (
    <div className="para">
      <div className="para-side">
        {n && <span className="pnum">{p.label || n}</span>}
        <SpeakBtn text={p.en} />
        <button className={'mini' + (show ? ' active' : '')} onClick={() => setAr(!show)}>ع</button>
      </div>
      <div className="para-body">
        <Tap text={p.en} as="p" />
        {show && <p className="ar-para">{p.ar}</p>}
      </div>
    </div>
  )
}

/* ---------- questions with answers ---------- */
const stripNum = (t) => { const x = String(t).replace(/^\d+\.\s*/, ''); return x.trim() ? x : t }
function QAItem({ it, idx, showAll }) {
  const [open, setOpen] = useState(false)
  const [pick, setPick] = useState(null)
  const visible = open || showAll || pick != null
  return (
    <li className="qa">
      <div className="qa-q">
        <span className="qn">{it.n || idx + 1}</span>
        <div className="qa-main">
          {it.tag && <span className={'tag t-' + it.tag}>{it.tag} · {TAG_AR[it.tag] || ''}</span>}
          <Tap text={stripNum(it.q)} as="div" className="q-text" />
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
                  <li key={k} className={cls} onClick={() => setPick(k)}>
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
          {!it.opts && (
            <button className={'reveal' + (visible ? ' on' : '')} onClick={() => setOpen(!open)}>
              {visible ? 'إخفاء الإجابة' : 'إظهار الإجابة'}
            </button>
          )}
          {visible && (
            <div className="answer">
              {it.opts && pick != null && (
                <div className={pick === it.ans ? 'verdict ok' : 'verdict no'}>
                  {pick === it.ans ? '✔ إجابة صحيحة' : '✘ الإجابة الصحيحة: (' + 'abcd'[it.ans] + ')'}
                </div>
              )}
              {it.a && <Tap text={it.a} as="div" className="a-en" />}
              <ArAnswer ar={it.aAr} />
            </div>
          )}
        </div>
      )}
      {it.pending && <div className="pending">⏳ {it.pending}</div>}
    </li>
  )
}

function QABlock({ b }) {
  const [all, setAll] = useState(false)
  return (
    <Section
      title={b.title}
      titleAr={b.titleAr}
      tools={b.items.some((x) => x.a || x.aAr) ? <button className="mini" onClick={() => setAll(!all)}>{all ? 'إخفاء كل الإجابات' : 'إظهار كل الإجابات'}</button> : null}
    >
      <Note text={b.note} />
      {b.example && <div className="example"><Tap text={b.example} /></div>}
      <ol className="qa-list">
        {b.items.map((it, i) => <QAItem key={i} it={it} idx={i} showAll={all} />)}
      </ol>
    </Section>
  )
}

/* ---------- True / False / Not Given ---------- */
function TFItem({ it, i, showAll }) {
  const [pick, setPick] = useState(null)
  const choices = it.choices || ['T', 'F', 'NG']
  const visible = pick != null || showAll
  return (
    <li className="tf">
      <div className="tf-s">
        <span className="qn">{i + 1}</span>
        <div className="qa-main">
          <Tap text={it.s} as="div" className="q-text" />
          <ArToggle ar={it.sAr} />
        </div>
      </div>
      <div className="tf-btns">
        {choices.map((c) => (
          <button
            key={c}
            className={'tfb' + (visible && c === it.a ? ' right' : '') + (pick === c && c !== it.a ? ' wrong' : '')}
            onClick={() => setPick(c)}
          >{c}</button>
        ))}
      </div>
      {visible && (
        <div className="answer">
          <div className={'verdict ' + (pick == null || pick === it.a ? 'ok' : 'no')}>
            الإجابة: <b>{it.a === 'T' ? 'True (صح)' : it.a === 'F' ? 'False (خطأ)' : 'Not Given (غير مذكور)'}</b>
          </div>
          {it.j && <Tap text={it.j} as="div" className="a-en" />}
          <ArAnswer ar={it.jAr} />
        </div>
      )}
    </li>
  )
}

function TFBlock({ b }) {
  const [all, setAll] = useState(false)
  return (
    <Section title={b.title || 'True (T), False (F) or Not Given (NG)'} titleAr={b.titleAr || 'صح أم خطأ أم غير مذكور؟ مع التبرير'} tools={<button className="mini" onClick={() => setAll(!all)}>{all ? 'إخفاء الإجابات' : 'إظهار الإجابات'}</button>}>
      <Note text={b.note} />
      <ol className="qa-list">
        {b.items.map((it, i) => <TFItem key={i} it={it} i={i} showAll={all} />)}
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
          <button className={'mini' + (mode === 'table' ? ' active' : '')} onClick={() => setMode('table')}>جدول</button>
          <button className={'mini' + (mode === 'cards' ? ' active' : '')} onClick={() => { setMode('cards'); setFlip(false) }}>بطاقات</button>
        </div>
      }
    >
      {mode === 'table' ? (
        <div className="vtable">
          {items.map((v, i) => (
            <div className="vrow" key={i}>
              <div className="vw" dir="ltr"><SpeakBtn text={v.w} /> <b><Tap text={v.w} /></b>{v.pos && <i> ({v.pos})</i>}</div>
              <div className="var">{v.ar}</div>
              {v.m && <Tap text={v.m} as="div" className="vm" />}
              {v.ex && <div className="vex"><Tap text={v.ex} /></div>}
            </div>
          ))}
        </div>
      ) : (
        <div className="cards">
          <div className={'flash' + (flip ? ' flipped' : '')} onClick={() => setFlip(!flip)}>
            {!flip ? (
              <div className="flash-front" dir="ltr">{cur.w}<small>اضغط لرؤية المعنى</small></div>
            ) : (
              <div className="flash-back">
                <div className="var big">{cur.ar}</div>
                {cur.m && <div className="vm" dir="ltr">{cur.m}</div>}
              </div>
            )}
          </div>
          <div className="cards-nav">
            <button className="mini" onClick={() => { setCard((card - 1 + items.length) % items.length); setFlip(false) }}>السابق</button>
            <span>{(card % items.length) + 1} / {items.length}</span>
            <SpeakBtn text={cur.w} />
            <button className="mini" onClick={() => { setCard((card + 1) % items.length); setFlip(false) }}>التالي</button>
          </div>
        </div>
      )}
      {b.key && <div className="key"><b>حل تمرين التوصيل (Matching):</b> <span dir="ltr">{b.key}</span></div>}
    </Section>
  )
}

/* ---------- tips / tricks ---------- */
function TipBlock({ b }) {
  return (
    <Section kind="tip" titleAr={b.titleAr || '💡 تريكات وملاحظات مهمة'} title={b.title}>
      <ul className="tips">
        {b.items.map((t, i) => <li key={i}>{typeof t === 'string' ? t : <><Tap text={t.en} /> — <span>{t.ar}</span></>}</li>)}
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
        <button className={'reveal' + (show ? ' on' : '')} onClick={() => setShow(!show)}>{show ? 'إخفاء النموذج' : 'نموذج الإجابة'}</button>
        {show && b.modelAr && <button className="mini" onClick={() => setAr(!ar)}>{ar ? 'إخفاء الترجمة' : 'ترجمة النموذج'}</button>}
        {show && <SpeakBtn text={b.model.replace(/\n/g, ' ')} id={'model:' + b.task} label="استمع" />}
      </div>
      {show && (
        <div className="model">
          {b.model.split('\n').map((l, i) => <Tap key={i} text={l} as="p" />)}
          {b.words && <div className="wc">≈ {b.model.split(/\s+/).filter(Boolean).length} words</div>}
          {ar && b.modelAr && <div className="ar-para">{b.modelAr.split('\n').map((l, i) => <p key={i}>{l}</p>)}</div>}
        </div>
      )}
    </Section>
  )
}

/* ---------- listening (scripts pending) ---------- */
function ListeningBlock({ b }) {
  return (
    <Section title={b.title} titleAr="🎧 الاستماع" kind="listening">
      <p className="note">{b.note || 'أسئلة الاستماع معروضة هنا بترجمتها. نص التسجيل وإجاباته هيتضافوا مع ملف نصوص الاستماع.'}</p>
      {b.groups.map((g, gi) => (
        <div key={gi} className="lgroup">
          <Tap text={g.title} as="h4" />
          {g.titleAr && <div className="block-sub">{g.titleAr}</div>}
          <ol className="qa-list">
            {g.items.map((it, i) => (
              <li className="qa" key={i}>
                <div className="qa-q">
                  <span className="qn">{i + 1}</span>
                  <div className="qa-main">
                    {it.tag && <span className={'tag t-' + it.tag}>{it.tag} · {TAG_AR[it.tag] || ''}</span>}
                    <Tap text={it.q} as="div" className="q-text" />
                    {it.opts && <ol className="opts" type="a" dir="ltr">{it.opts.map((o, k) => <li key={k} className="opt"><span className="opt-l">{'abcd'[k]}</span> <Tap text={o} /></li>)}</ol>}
                    <ArToggle ar={it.qAr} />
                    {it.a && <div className="answer"><Tap text={it.a} as="div" className="a-en" /><ArAnswer ar={it.aAr} /></div>}
                  </div>
                </div>
              </li>
            ))}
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
            {b.rows.map((r, i) => <tr key={i}>{r.map((c, k) => <td key={k}><Tap text={c} /></td>)}</tr>)}
          </tbody>
        </table>
      </div>
      {b.ar && <p className="ar-line">{b.ar}</p>}
    </Section>
  )
}

function IntroBlock({ b }) {
  const g = useArMode()
  return (
    <div className="intro">
      <Tap text={b.en} as="p" />
      {g && b.ar && <p className="ar-para">{b.ar}</p>}
    </div>
  )
}

function GrammarLink({ b }) {
  const g = GRAMMAR.find((x) => x.id === b.ref)
  if (!g) return null
  return (
    <Section kind="glink" titleAr="📘 قاعدة الدرس" title={g.title}>
      <p className="ar-line">{g.summary}</p>
      <button className="reveal" onClick={() => go('/grammar/' + g.id)}>اشرح القاعدة بالتفصيل ←</button>
    </Section>
  )
}

function ListBlock({ b }) {
  return (
    <Section title={b.title} titleAr={b.titleAr}>
      <ul className="biling">
        {b.items.map((x, i) => <li key={i}><Tap text={x.en} as="div" />{x.ar && <div className="ar-line">{x.ar}</div>}</li>)}
      </ul>
    </Section>
  )
}

export function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    switch (b.type) {
      case 'intro': return <IntroBlock key={i} b={b} />
      case 'text': return <TextBlock key={i} b={b} />
      case 'qa': return <QABlock key={i} b={b} />
      case 'tfng': return <TFBlock key={i} b={b} />
      case 'vocab': return <VocabBlock key={i} b={b} />
      case 'tip': return <TipBlock key={i} b={b} />
      case 'writing': return <WritingBlock key={i} b={b} />
      case 'listening': return <ListeningBlock key={i} b={b} />
      case 'table': return <TableBlock key={i} b={b} />
      case 'grammar': return <GrammarLink key={i} b={b} />
      case 'list': return <ListBlock key={i} b={b} />
      default: return null
    }
  })
}
