import { unit1 } from './units/unit1.js'
import { unit2 } from './units/unit2.js'
import { unit3 } from './units/unit3.js'
import { unit4 } from './units/unit4.js'
import { unit5 } from './units/unit5.js'
import { reviewA, reviewB } from './reviews.js'
import { applyAdditions } from './additions.js'
import { applyScripts } from './scripts.js'
import { EXAMPLES, EX_AR } from './examples.js'

export const UNITS = [unit1, unit2, unit3, unit4, unit5]
UNITS.forEach((u) => u.lessons.forEach((l) => { l.unit = u.id }))
export const ALL_LESSONS = UNITS.flatMap((u) => u.lessons)
applyAdditions(ALL_LESSONS)
applyScripts(ALL_LESSONS)
ALL_LESSONS.forEach((l) => l.blocks.forEach((b) => {
  if (b.type !== 'vocab') return
  b.items.forEach((v) => {
    const k = String(v.w).toLowerCase()
    if (v.ex && !v.exAr && EX_AR[k]) v.exAr = EX_AR[k]
    const e = EXAMPLES[k]
    if (!e) return
    if (!v.ex) { v.ex = e[0]; v.exAr = e[1] }
  })
}))
export const REVIEWS = [reviewA, reviewB]
