import { useEffect, useRef, useState } from 'react'
import { lookupLocal, lookupOnline, speak, useSpeaking, tapStore, notebookStore, toggleWord } from '../lib.js'

/* Any English text: every word can be tapped to see its Arabic meaning */
export function Tap({ text, as: Tag = 'span', className = '' }) {
  const on = tapStore.use()
  if (text == null) return null
  if (!on) return <Tag className={'en ' + className} dir="ltr">{String(text)}</Tag>
  const parts = String(text).split(/([A-Za-z][A-Za-z'’-]*[A-Za-z]|[A-Za-z])/g)
  return (
    <Tag className={'en ' + className} dir="ltr">
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <span
            key={i}
            className="w"
            onClick={(e) => {
              e.stopPropagation()
              const r = e.currentTarget.getBoundingClientRect()
              window.dispatchEvent(new CustomEvent('tapword', { detail: { word: p, x: r.left + r.width / 2, y: r.bottom, top: r.top } }))
            }}
          >{p}</span>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </Tag>
  )
}

export function SaveWord({ w, ar, small }) {
  const nb = notebookStore.use()
  const on = !!nb[String(w).toLowerCase()]
  return (
    <button className={'saveword' + (on ? ' on' : '') + (small ? ' small' : '')} title={on ? 'Remove from My Notebook' : 'Save to My Notebook'} onClick={(e) => { e.stopPropagation(); toggleWord(w, ar) }}>
      {on ? '★' : '☆'}{!small && <span>{on ? ' Saved' : ' Save'}</span>}
    </button>
  )
}

export function WordPopup() {
  const [state, setState] = useState(null)
  const ref = useRef(null)

  useEffect(() => {
    const on = async (e) => {
      const { word, x, y, top } = e.detail
      const local = lookupLocal(word)
      setState({ word, x, y, top, ar: local ? local.ar : null, base: local ? local.word : null, loading: !local })
      if (!local) {
        const t = await lookupOnline(word)
        setState((s) => (s && s.word === word ? { ...s, ar: t || 'Translation not available right now', loading: false } : s))
      }
    }
    const close = () => setState(null)
    window.addEventListener('tapword', on)
    window.addEventListener('click', close)
    window.addEventListener('scroll', close, { passive: true })
    window.addEventListener('hashchange', close)
    return () => {
      window.removeEventListener('tapword', on)
      window.removeEventListener('click', close)
      window.removeEventListener('scroll', close)
      window.removeEventListener('hashchange', close)
    }
  }, [])

  if (!state) return null
  const W = 240
  const left = Math.max(8, Math.min(window.innerWidth - W - 8, state.x - W / 2))
  const below = state.y + 130 < window.innerHeight
  const style = below ? { left, top: state.y + 8 } : { left, top: state.top - 8, transform: 'translateY(-100%)' }
  return (
    <div className="popup" style={style} ref={ref} onClick={(e) => e.stopPropagation()}>
      <div className="popup-head">
        <b dir="ltr">{state.word}</b>
        <button className="icon" title="Pronounce" onClick={() => speak(state.word, 'w:' + state.word)}>🔊</button>
      </div>
      {state.base && state.base !== state.word.toLowerCase() && <div className="popup-base" dir="ltr">({state.base})</div>}
      <div className="popup-ar">{state.loading ? 'Translating…' : state.ar}</div>
      {!state.loading && <div className="popup-save"><SaveWord w={state.base || state.word.toLowerCase()} ar={state.ar} /></div>}
    </div>
  )
}

export function SpeakBtn({ text, id, label = '' }) {
  const key = id || text
  const on = useSpeaking(key)
  return (
    <button className={'speak' + (on ? ' on' : '')} title={on ? 'Stop' : 'Listen'} onClick={(e) => { e.stopPropagation(); speak(text, key) }}>
      {on ? '⏹' : '🔊'}{label && <span>{label}</span>}
    </button>
  )
}
