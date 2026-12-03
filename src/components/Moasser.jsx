import { useEffect, useState } from 'react'
import { Tap } from './Tap.jsx'
import { lookupOnline, useArMode } from '../lib.js'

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

/* translate a whole sentence on demand (Google → MyMemory, cached) */
function OnlineAr({ text }) {
  const g = useArMode()
  const [ar, setAr] = useState(null)
  const [busy, setBusy] = useState(false)
  if (!g && ar == null) return null
  if (ar) return <div className="a-ar forced">{ar}</div>
  return (
    <button className="mini" disabled={busy} onClick={async () => { setBusy(true); const t = await lookupOnline(text); setAr(t || 'الترجمة غير متاحة الآن – اضغط على الكلمات لمعرفة معناها'); setBusy(false) }}>
      {busy ? '...جاري الترجمة' : 'ترجمة السؤال'}
    </button>
  )
}

function MItem({ it, showAll }) {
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
          <Tap text={it.q} as="div" className="q-text" />
          <OnlineAr text={it.q} />
          {it.o && (
            <ol className="opts" dir="ltr">
              {it.o.map((o, k) => {
                let cls = 'opt'
                if (hasAns && visible) { if (k === it.a) cls += ' right'; else if (k === pick) cls += ' wrong' }
                else if (!hasAns && k === pick) cls += ' picked'
                return <li key={k} className={cls} onClick={() => setPick(k)}><span className="opt-l">{letters[k]}</span> <Tap text={o} /></li>
              })}
            </ol>
          )}
        </div>
      </div>
      {it.o && hasAns && pick != null && (
        <div className="answer"><div className={pick === it.a ? 'verdict ok' : 'verdict no'}>{pick === it.a ? '✔ إجابة صحيحة' : '✘ الإجابة الصحيحة: (' + letters[it.a] + ') ' + it.o[it.a]}</div></div>
      )}
      {it.o && hasAns && pick == null && visible && (
        <div className="answer"><div className="verdict ok">الإجابة: ({letters[it.a]}) {it.o[it.a]}</div></div>
      )}
      {!it.o && it.t && (
        <div className="qa-a">
          <button className={'reveal' + (visible ? ' on' : '')} onClick={() => setOpen(!open)}>{visible ? 'إخفاء الإجابة' : 'إظهار الإجابة'}</button>
          {visible && <div className="answer"><Tap text={it.t} as="div" className="a-en" /><OnlineAr text={it.t} /></div>}
        </div>
      )}
    </li>
  )
}

function MExercise({ ex }) {
  const [all, setAll] = useState(false)
  const [showText, setShowText] = useState(true)
  const [showKey, setShowKey] = useState(false)
  const nAns = ex.items.filter((it) => it.a != null || it.t).length
  return (
    <section className="block mex">
      <header className="block-head">
        <div>
          <div className="mex-meta">{ex.h && <span className="mex-h">{ex.h}</span>}<span className="mex-p">صفحة {ex.p}</span></div>
          {ex.i && <h3 className="en-title" dir="ltr"><Tap text={ex.i} /></h3>}
        </div>
        <div className="tools">
          <span className="mex-count">{ex.items.length} سؤال</span>
          {nAns > 0 && <button className="mini" onClick={() => setAll(!all)}>{all ? 'إخفاء الإجابات' : 'إظهار كل الإجابات'}</button>}
        </div>
      </header>
      {ex.x && (
        <div className="mex-text">
          <button className="mini" onClick={() => setShowText(!showText)}>{showText ? 'إخفاء النص' : 'إظهار النص'}</button>
          {showText && <><Tap text={ex.x} as="p" /><OnlineAr text={ex.x.slice(0, 480)} /></>}
        </div>
      )}
      <ol className="qa-list">{ex.items.map((it, i) => <MItem key={i} it={it} showAll={all} />)}</ol>
      {ex.k && (
        <div className="mex-key">
          <button className="mini" onClick={() => setShowKey(!showKey)}>{showKey ? 'إخفاء مفتاح الإجابة' : 'مفتاح إجابة التمرين كما في كتاب الإجابات'}</button>
          {showKey && <Tap text={ex.k} as="div" className="a-en" />}
        </div>
      )}
    </section>
  )
}

export function MoasserPage({ id }) {
  const [data, setData] = useState(null)
  useEffect(() => { import('../data/moasser.js').then((m) => setData(m.MOASSER)) }, [])
  const lid = id && /^\d\.\d$/.test(id) ? id : '1.1'
  const unit = +lid[0]
  if (!data) return <div className="lesson"><h1 className="page-title">📗 المعاصر</h1><p className="lead">...جاري تحميل أسئلة المعاصر</p></div>
  const exs = data[lid] || []
  const total = Object.values(data).reduce((n, l) => n + l.reduce((m, e) => m + e.items.length, 0), 0)
  const qn = exs.reduce((n, e) => n + e.items.length, 0)
  return (
    <div className="lesson moasser">
      <h1 className="page-title">📗 كتاب المعاصر – الأسئلة والإجابات</h1>
      <p className="lead">{total.toLocaleString('ar-EG')} سؤال من كتاب المعاصر مقسّمة حسب الوحدة والدرس، والإجابات من كتاب إجابات المعاصر. اختار الإجابة وهيتصحح لك فورًا، واضغط على أي كلمة لمعرفة معناها.</p>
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
      <h2 className="sec-title" dir="ltr" style={{ textAlign: 'left' }}>Unit {unit}: {UNIT_NAMES[unit]} — {LESSON_NAMES[lid]} <small className="mex-count">{qn} سؤال</small></h2>
      {exs.map((ex, i) => <MExercise key={lid + i} ex={ex} />)}
    </div>
  )
}
