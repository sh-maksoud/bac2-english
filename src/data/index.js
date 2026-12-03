import { unit1 } from './units/unit1.js'
import { unit2 } from './units/unit2.js'
import { unit3 } from './units/unit3.js'
import { unit4 } from './units/unit4.js'
import { unit5 } from './units/unit5.js'
import { reviewA, reviewB } from './reviews.js'
import { applyAdditions } from './additions.js'
import { applyScripts } from './scripts.js'

export const UNITS = [unit1, unit2, unit3, unit4, unit5]
UNITS.forEach((u) => u.lessons.forEach((l) => { l.unit = u.id }))
export const ALL_LESSONS = UNITS.flatMap((u) => u.lessons)
applyAdditions(ALL_LESSONS)
applyScripts(ALL_LESSONS)
export const REVIEWS = [reviewA, reviewB]
