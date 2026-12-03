import { useEffect, useState } from 'react'
import { DICT as D1 } from './data/dict.js'
import { DICT2 } from './data/dict2.js'
const DICT = { ...D1, ...DICT2 }

/* ---------- hash routing ---------- */
export function useRoute() {
  const get = () => (window.location.hash.replace(/^#/, '') || '/')
  const [route, setRoute] = useState(get())
  useEffect(() => {
    const on = () => { setRoute(get()); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
export const go = (path) => { window.location.hash = path }

/* ---------- local storage helpers ---------- */
export function load(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v == null ? fallback : JSON.parse(v)
  } catch { return fallback }
}
export function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* ignore */ }
}
export function useStored(key, fallback) {
  const [v, setV] = useState(() => load(key, fallback))
  useEffect(() => { save(key, v) }, [key, v])
  return [v, setV]
}

/* ---------- text to speech (single play/stop toggle) ---------- */
let currentId = null
const listeners = new Set()
function notify() { listeners.forEach((fn) => fn(currentId)) }

/* ---------- generic tiny stores (shared settings) ---------- */
function makeStore(key, initial) {
  let value = load(key, initial)
  const subs = new Set()
  return {
    get: () => value,
    set: (v) => { value = v; save(key, v); subs.forEach((fn) => fn(v)) },
    use() {
      const [v, setV] = useState(value)
      useEffect(() => { subs.add(setV); return () => subs.delete(setV) }, [])
      return v
    },
  }
}
export const voiceStore = makeStore('voiceIdx', 0)
export const rateStore = makeStore('voiceRate', 0.9)
export const tapStore = makeStore('tapOn', true)

/* four English voices: UK female, UK male, US female, US male (best match available on the device) */
export const VOICE_SLOTS = [
  { label: 'British – female', lang: /en-GB/i, hint: /female|libby|sonia|hazel|kate|serena|susan|google uk english female|mia|maisie/i },
  { label: 'British – male', lang: /en-GB/i, hint: /male|ryan|george|thomas|daniel|arthur|oliver|google uk english male/i },
  { label: 'American – female', lang: /en-US/i, hint: /female|aria|jenny|zira|samantha|ava|allison|michelle|google us english/i },
  { label: 'American – male', lang: /en-US/i, hint: /male|guy|david|mark|alex|fred|tom|eric|christopher|andrew/i },
]
export function getVoices() {
  return window.speechSynthesis ? window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang)) : []
}
export function voiceFor(slot) {
  const all = getVoices()
  if (!all.length) return null
  const s = VOICE_SLOTS[slot] || VOICE_SLOTS[0]
  const sameLang = all.filter((v) => s.lang.test(v.lang))
  const isMale = /– male/.test(s.label)
  const byHint = sameLang.find((v) => s.hint.test(v.name) && (isMale ? !/female/i.test(v.name) : true))
  if (byHint) return byHint
  if (sameLang.length) return sameLang[Math.min(isMale ? 1 : 0, sameLang.length - 1)]
  return all[slot % all.length]
}
function pickVoice() { return voiceFor(voiceStore.get()) }

export function speak(text, id = text, rate) {
  if (rate == null) rate = rateStore.get()
  const synth = window.speechSynthesis
  if (!synth) return
  if (currentId === id) { synth.cancel(); currentId = null; notify(); return }
  synth.cancel()
  const u = new SpeechSynthesisUtterance(text)
  const v = pickVoice()
  if (v) u.voice = v
  u.lang = v ? v.lang : 'en-GB'
  u.rate = rate
  u.onend = u.onerror = () => { if (currentId === id) { currentId = null; notify() } }
  currentId = id
  notify()
  synth.speak(u)
}
export function useAnySpeaking() {
  const [cur, setCur] = useState(currentId)
  useEffect(() => { listeners.add(setCur); return () => listeners.delete(setCur) }, [])
  return cur
}
export function stopSpeaking() {
  try { window.speechSynthesis.cancel() } catch (e) {}
  currentId = null; notify()
}
export function useSpeaking(id) {
  const [on, setOn] = useState(currentId === id)
  useEffect(() => {
    const fn = (cur) => setOn(cur === id)
    listeners.add(fn)
    return () => listeners.delete(fn)
  }, [id])
  return on
}

/* ---------- dictionary lookup ---------- */
const extra = {}
export function registerWords(pairs) {
  pairs.forEach(([w, ar]) => {
    const k = w.toLowerCase().trim()
    if (k && ar && !extra[k]) extra[k] = ar
  })
}

function candidates(w) {
  const c = [w]
  const add = (x) => { if (x && x.length > 1 && !c.includes(x)) c.push(x) }
  if (w.endsWith("'s") || w.endsWith('’s')) add(w.slice(0, -2))
  if (w.endsWith('ies')) add(w.slice(0, -3) + 'y')
  if (w.endsWith('es')) add(w.slice(0, -2))
  if (w.endsWith('s')) add(w.slice(0, -1))
  if (w.endsWith('ied')) add(w.slice(0, -3) + 'y')
  if (w.endsWith('ed')) { add(w.slice(0, -2)); add(w.slice(0, -1)); const b = w.slice(0, -2); if (/(.)\1$/.test(b)) add(b.slice(0, -1)) }
  if (w.endsWith('ing')) { const b = w.slice(0, -3); add(b); add(b + 'e'); if (/(.)\1$/.test(b)) add(b.slice(0, -1)) }
  if (w.endsWith('ly')) { add(w.slice(0, -2)); if (w.endsWith('ily')) add(w.slice(0, -3) + 'y'); if (w.endsWith('ally')) add(w.slice(0, -4)) }
  if (w.endsWith('er')) { add(w.slice(0, -2)); add(w.slice(0, -1)) }
  if (w.endsWith('est')) { add(w.slice(0, -3)); add(w.slice(0, -2)) }
  if (w.endsWith('ness')) add(w.slice(0, -4))
  if (w.endsWith('ment')) add(w.slice(0, -4))
  return c
}

export function lookupLocal(raw) {
  const w = raw.toLowerCase().replace(/[’]/g, "'").replace(/^[^a-z]+|[^a-z]+$/g, '')
  for (const k of candidates(w)) {
    if (extra[k]) return { word: k, ar: extra[k] }
    if (DICT[k]) return { word: k, ar: DICT[k] }
  }
  if (w.includes('-')) {
    const parts = w.split('-').filter(Boolean).map((x) => lookupLocal(x))
    if (parts.length && parts.every(Boolean)) return { word: w, ar: parts.map((x) => x.ar.split(' / ')[0]).join(' + ') }
  }
  return null
}

export async function lookupOnline(word) {
  const key = 'tr:' + word.toLowerCase()
  const cached = load(key, null)
  if (cached) return cached
  try {
    const r = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=' + encodeURIComponent(word))
    const j = await r.json()
    const t = j && j[0] && j[0].map((x) => x[0]).join('')
    if (t) { save(key, t); return t }
  } catch { /* try next */ }
  try {
    const r = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(word) + '&langpair=en|ar')
    const j = await r.json()
    const t = j && j.responseData && j.responseData.translatedText
    if (t && !/MYMEMORY|INVALID/i.test(t)) { save(key, t); return t }
  } catch { /* offline */ }
  return null
}

/* ---------- global Arabic translation mode ---------- */
let arMode = load('arMode', true)
const arListeners = new Set()
export function setArMode(v) { arMode = v; save('arMode', v); arListeners.forEach((fn) => fn(v)) }
export function useArMode() {
  const [v, setV] = useState(arMode)
  useEffect(() => { arListeners.add(setV); return () => arListeners.delete(setV) }, [])
  return v
}

/* ---------- student progress (saved on this device) ---------- */
function makeStore2(key, initial) {
  let value = load(key, initial)
  const subs = new Set()
  return {
    get: () => value,
    set: (v) => { value = v; save(key, v); subs.forEach((fn) => fn(v)) },
    use() {
      const [v, setV] = useState(value)
      useEffect(() => { subs.add(setV); return () => subs.delete(setV) }, [])
      return v
    },
  }
}
export const progStore = makeStore2('progress', {})   // question id -> 1 (correct) / 0 (wrong), first attempt only
export const visitStore = makeStore2('visits', {})    // page id -> last visit time
export const doneStore = makeStore2('done', {})       // lesson id -> true
export function recordAnswer(id, ok) {
  if (!id) return
  const v = progStore.get()
  if (id in v) return
  progStore.set({ ...v, [id]: ok ? 1 : 0 })
}
export function markVisit(id) { visitStore.set({ ...visitStore.get(), [id]: Date.now() }) }
export function resetProgress() { progStore.set({}); visitStore.set({}); doneStore.set({}) }

/* ---------- my notebook (words to memorise) & fixed mistakes ---------- */
export const notebookStore = makeStore2('notebook', {}) // word -> { ar, t }
export function toggleWord(word, ar) {
  const w = String(word).trim(); if (!w) return
  const v = { ...notebookStore.get() }
  if (v[w.toLowerCase()]) delete v[w.toLowerCase()]
  else v[w.toLowerCase()] = { w, ar: ar || '', t: Date.now() }
  notebookStore.set(v)
}
export const fixedStore = makeStore2('fixedMistakes', {}) // question id -> true once answered correctly in review
