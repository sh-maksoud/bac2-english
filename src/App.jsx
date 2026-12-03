import { useEffect, useMemo, useState } from 'react'
import { useRoute, go, useStored, registerWords, useArMode, setArMode } from './lib.js'
import { Logo } from './components/Logo.jsx'
import { MoasserPage } from './components/Moasser.jsx'
import { UNITS, REVIEWS, ALL_LESSONS } from './data/index.js'
import { GRAMMAR } from './data/grammar.js'
import { EXAM_TIPS } from './data/tips.js'
import { Blocks } from './components/Blocks.jsx'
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
  else if (parts[0] === 'search') page = <SearchPage q={decodeURIComponent(parts[1] || '')} />
  else page = <Home />

  return (
    <div className="app">
      <header className="top">
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="القائمة">☰</button>
        <a className="brand" href="#/">
          <Logo size={40} />
          <span><b>English</b><small>الثاني الثانوي – البكالوريا</small></span>
        </a>
        <SearchBox />
        <ArSwitch />
        <button className="icon" onClick={() => setDark(!dark)} title="الوضع الليلي">{dark ? '☀️' : '🌙'}</button>
      </header>
      <div className="layout">
        <nav className={'side' + (menu ? ' open' : '')}>
          <NavLinks route={route} />
        </nav>
        {menu && <div className="scrim" onClick={() => setMenu(false)} />}
        <main className="main">{page}</main>
      </div>
      <WordPopup />
      <footer className="foot">اضغط على أي كلمة إنجليزية لعرض معناها بالعربي ونطقها 🔊</footer>
    </div>
  )
}

function ArSwitch() {
  const on = useArMode()
  useEffect(() => { document.documentElement.dataset.ar = on ? 'on' : 'off' }, [on])
  return (
    <button className={'ar-switch' + (on ? ' on' : '')} onClick={() => setArMode(!on)} title="إظهار / إخفاء كل الترجمة العربية">
      <span className="knob" />
      <span className="lbl">{on ? 'العربي: مُفعّل' : 'العربي: مُغلق'}</span>
    </button>
  )
}

function NavLinks({ route }) {
  const [done] = useStored('done', {})
  const link = (to, label, cls = '') => (
    <a href={'#' + to} className={'nl ' + cls + (route === to ? ' cur' : '')}>{label}</a>
  )
  return (
    <>
      {link('/', '🏠 الرئيسية')}
      <div className="nav-h">الوحدات – كتاب الوزارة</div>
      {UNITS.map((u) => (
        <div key={u.id} className="nav-unit">
          <a href={'#/unit/' + u.id} className={'nl unit-l' + (route === '/unit/' + u.id ? ' cur' : '')} style={{ '--uc': u.color }}>
            <span className="udot">{u.id}</span> {u.title}
          </a>
          {route.includes('/unit/' + u.id) || (route.startsWith('/lesson/' + u.id + '.')) ? (
            u.lessons.map((l) => (
              <a key={l.id} href={'#/lesson/' + l.id} className={'nl sub' + (route === '/lesson/' + l.id ? ' cur' : '')}>
                {done[l.id] ? '✔ ' : ''}{l.id} {l.title}
              </a>
            ))
          ) : null}
          {u.id === 2 && link('/review/A', '🧩 Consolidation Review A', 'rev')}
          {u.id === 4 && link('/review/B', '🧩 Consolidation Review B', 'rev')}
        </div>
      ))}
      <div className="nav-h">مراجعة شاملة</div>
      {link('/grammar', '📘 الجرامر بالتفصيل')}
      {link('/vocab', '🔤 بنك الكلمات + بطاقات')}
      {link('/tips', '🎯 تريكات الامتحان')}
      <div className="nav-h">مصادر إضافية</div>
      <a href="#/moasser/1.1" className={'nl' + (route.startsWith('/moasser') ? ' cur' : '')}>📗 كتاب المعاصر (أسئلة وإجابات)</a>
      {link('/story', '📖 القصة: The Lost World')}
    </>
  )
}

function SearchBox() {
  const [q, setQ] = useState('')
  return (
    <form className="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) go('/search/' + encodeURIComponent(q.trim())) }}>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن كلمة أو سؤال..." />
    </form>
  )
}

/* ---------------- pages ---------------- */
function Home() {
  const [done] = useStored('done', {})
  const total = ALL_LESSONS.length
  const n = ALL_LESSONS.filter((l) => done[l.id]).length
  return (
    <div className="home">
      <section className="hero">
        <div>
          <div className="hero-logo"><Logo size={64} /></div>
          <h1>English<span>2nd Year · Egyptian Baccalaureate</span></h1>
          <p>المنهج كامل بالشرح والترجمة، وكل سؤال بحله وترجمته، علشان تذاكر لوحدك من غير ما تحتاج مساعدة.</p>
          <div className="hero-btns">
            <a className="btn" href="#/unit/1">ابدأ من الوحدة الأولى</a>
            <a className="btn ghost" href="#/grammar">الجرامر</a>
          </div>
        </div>
        <div className="progress-ring">
          <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" className="ring-bg" /><circle cx="60" cy="60" r="52" className="ring" style={{ strokeDasharray: 327, strokeDashoffset: 327 - (327 * n) / total }} /></svg>
          <div><b>{n}/{total}</b><small>درس خلّصته</small></div>
        </div>
      </section>

      <div className="how">
        <div><b>👆 اضغط على أي كلمة</b><span>تظهر ترجمتها ونطقها فورًا</span></div>
        <div><b>العربي: مُفعّل / مُغلق</b><span>زر أعلى الصفحة لإظهار أو إخفاء كل الترجمة مرة واحدة، وزر ع جنب كل فقرة</span></div>
        <div><b>🔊</b><span>استمع لأي فقرة أو كلمة (ضغطة للتشغيل وضغطة للإيقاف)</span></div>
        <div><b>✔</b><span>كل سؤال بإجابته النموذجية وترجمتها</span></div>
      </div>

      <h2 className="sec-title">الوحدات</h2>
      <div className="unit-grid">
        {UNITS.map((u) => (
          <a key={u.id} href={'#/unit/' + u.id} className="unit-card" style={{ '--uc': u.color }}>
            <span className="concept">Concept {u.id}: {u.concept}</span>
            <h3>Unit {u.id}<br />{u.title}</h3>
            <p>{u.titleAr}</p>
            <div className="ucount">{u.lessons.filter((l) => done[l.id]).length}/{u.lessons.length} دروس</div>
          </a>
        ))}
        {REVIEWS.map((r) => (
          <a key={r.id} href={'#/review/' + r.id} className="unit-card rev-card">
            <span className="concept">مراجعة تراكمية</span>
            <h3>Consolidation Review {r.id}</h3>
            <p>{r.titleAr}</p>
          </a>
        ))}
      </div>

      <h2 className="sec-title">أقسام إضافية</h2>
      <div className="unit-grid small">
        <a className="unit-card plain" href="#/grammar"><h3>📘 Grammar</h3><p>{GRAMMAR.length} قاعدة بالشرح والأمثلة والتريكات وتدريبات محلولة</p></a>
        <a className="unit-card plain" href="#/vocab"><h3>🔤 بنك الكلمات</h3><p>كل كلمات المنهج بمعانيها ونطقها وبطاقات للحفظ</p></a>
        <a className="unit-card plain" href="#/tips"><h3>🎯 تريكات الامتحان</h3><p>إزاي تجاوب JRE و T/F/NG والكتابة</p></a>
        <a className="unit-card plain" href="#/moasser/1.1"><h3>📗 كتاب المعاصر</h3><p>2,381 سؤال من المعاصر بإجاباتها، مقسّمة حسب الدرس</p></a>
        <a className="unit-card plain" href="#/story"><h3>📖 The Lost World</h3><p>القصة المقررة</p></a>
      </div>
    </div>
  )
}

function UnitPage({ id }) {
  const u = UNITS.find((x) => x.id === id)
  const [done] = useStored('done', {})
  if (!u) return <p>غير موجود</p>
  return (
    <div className="unit-page" style={{ '--uc': u.color }}>
      <div className="unit-hero">
        <span className="concept">Concept {u.id}: {u.concept}</span>
        <h1 dir="ltr"><Tap text={'Unit ' + u.id + ': ' + u.title} /></h1>
        <p className="ar-big">{u.titleAr}</p>
      </div>
      <Blocks blocks={u.overview} />
      <h2 className="sec-title">دروس الوحدة</h2>
      <div className="lesson-list">
        {u.lessons.map((l) => (
          <a key={l.id} href={'#/lesson/' + l.id} className="lesson-card">
            <span className="lid">{l.id}</span>
            <div>
              <b dir="ltr">{l.title}</b>
              <small>{l.titleAr}{l.section ? ' · ' + l.section : ''}</small>
            </div>
            {done[l.id] && <span className="tick">✔</span>}
          </a>
        ))}
      </div>
    </div>
  )
}

function LessonPage({ id }) {
  const idx = ALL_LESSONS.findIndex((l) => l.id === id)
  const l = ALL_LESSONS[idx]
  const [done, setDone] = useStored('done', {})
  if (!l) return <p>غير موجود</p>
  const u = UNITS.find((x) => x.id === l.unit)
  const prev = ALL_LESSONS[idx - 1]
  const next = ALL_LESSONS[idx + 1]
  return (
    <div className="lesson" style={{ '--uc': u.color }}>
      <div className="crumbs"><a href={'#/unit/' + u.id}>Unit {u.id}: {u.title}</a>{l.section && <span> · {l.section}</span>}</div>
      <h1 className="lesson-title" dir="ltr"><span>{l.id}</span> <Tap text={l.title} /></h1>
      <p className="ar-big">{l.titleAr}</p>
      <Blocks blocks={l.blocks} />
      <div className="lesson-end">
        <button className={'btn' + (done[l.id] ? ' ghost' : '')} onClick={() => setDone({ ...done, [l.id]: !done[l.id] })}>
          {done[l.id] ? '✔ تم – إلغاء العلامة' : 'خلّصت الدرس ✔'}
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
      <h1 className="page-title">📘 Grammar – القواعد بالتفصيل</h1>
      <p className="lead">قواعد كتاب الوزارة مقسّمة حسب الوحدة ثم الدرس. كل قاعدة فيها شرح بالعربي وأمثلة وتريكات وتدريبات محلولة.</p>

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
              <span className="gunit-count">{count} قواعد</span>
            </header>
            <div className="gunit-body">
              {groups.map((g, gi) => (
                <div key={gi} className="glesson">
                  <div className="glesson-tag">
                    {g.lesson ? (
                      <a href={'#/lesson/' + g.lesson.id}><span className="lid">{g.lesson.id}</span> {g.lesson.title}</a>
                    ) : (
                      <span className="glesson-extra">Unit review · مراجعة على الوحدة</span>
                    )}
                  </div>
                  <div className="glesson-items">
                    {g.items.map((x) => {
                      const practice = x.blocks.filter((b) => b.type === 'qa').reduce((n, b) => n + b.items.length, 0)
                      return (
                        <a key={x.id} href={'#/grammar/' + x.id} className="grule">
                          <div className="grule-main">
                            <b dir="ltr">{x.title}</b>
                            <span className="grule-ar">{x.titleAr}</span>
                            <p>{x.summary}</p>
                          </div>
                          <div className="grule-meta">
                            <span>✍️ {practice} تدريب محلول</span>
                            <span className="grule-go">ادرس القاعدة ←</span>
                          </div>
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
  if (!g) return <p>غير موجود</p>
  const i = GRAMMAR.indexOf(g)
  return (
    <div className="lesson" style={{ '--uc': (UNITS.find((u) => u.id === g.unit) || {}).color }}>
      <div className="crumbs"><a href="#/grammar">Grammar</a> · <a href={'#/unit/' + g.unit}>Unit {g.unit}</a>{(() => { const l = ALL_LESSONS.find((x) => x.blocks.some((b) => b.type === 'grammar' && b.ref === g.id)) || ALL_LESSONS.find((x) => x.id === GRAMMAR_EXTRA[g.id]); return l ? <> · <a href={'#/lesson/' + l.id}>Lesson {l.id}: {l.title}</a></> : null })()}</div>
      <h1 className="lesson-title" dir="ltr"><Tap text={g.title} /></h1>
      <p className="ar-big">{g.titleAr}</p>
      <Blocks blocks={g.blocks} />
      <div className="lesson-end"><div className="pn">
        {GRAMMAR[i - 1] && <a className="btn ghost" href={'#/grammar/' + GRAMMAR[i - 1].id}>→ {GRAMMAR[i - 1].title}</a>}
        {GRAMMAR[i + 1] && <a className="btn ghost" href={'#/grammar/' + GRAMMAR[i + 1].id}>{GRAMMAR[i + 1].title} ←</a>}
      </div></div>
    </div>
  )
}

function ReviewPage({ id }) {
  const r = REVIEWS.find((x) => x.id === id)
  if (!r) return <p>غير موجود</p>
  return (
    <div className="lesson">
      <h1 className="lesson-title" dir="ltr">Consolidation Review {r.id}</h1>
      <p className="ar-big">{r.titleAr}</p>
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
      <h1 className="page-title">🔤 بنك الكلمات</h1>
      <p className="lead">{all.length} كلمة من كل دروس الكتاب. اضغط 🔊 لسماع النطق.</p>
      <div className="filters">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث بالإنجليزي أو العربي" />
        <select value={unit} onChange={(e) => setUnit(+e.target.value)}>
          <option value={0}>كل الوحدات</option>
          {UNITS.map((u) => <option key={u.id} value={u.id}>Unit {u.id}</option>)}
        </select>
      </div>
      <Blocks blocks={[{ type: 'vocab', title: 'Word Bank', titleAr: list.length + ' كلمة', items: list.length ? list : [{ w: '—', ar: 'لا توجد نتائج' }] }]} />
    </div>
  )
}

function TipsPage() {
  return (
    <div className="lesson">
      <h1 className="page-title">🎯 تريكات الامتحان</h1>
      <Blocks blocks={EXAM_TIPS} />
    </div>
  )
}

function StoryPage() {
  return (
    <div className="lesson">
      <h1 className="page-title">📖 The Lost World – Sir Arthur Conan Doyle</h1>
      <div className="block soon">
        <p>القصة المقررة على الصف الثاني الثانوي البكالوريا هي <b dir="ltr">The Lost World</b>. ليها موقع كامل منفصل فيه الفصول بالترجمة والشرح والأسئلة بإجاباتها.</p>
        <a className="btn" href={STORY_URL} target="_blank" rel="noreferrer">افتح موقع القصة ↗</a>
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
      <h1 className="page-title">نتائج البحث: “{q}”</h1>
      {!results.length && <p className="lead">لا توجد نتائج.</p>}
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
