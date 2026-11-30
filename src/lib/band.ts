/**
 * IELTS overall band rounding, as published by the test partners:
 * the average of the four section bands is rounded to the nearest half band;
 * an average ending in .25 rounds UP to the next half band, .75 rounds UP to the next whole band,
 * and fractions below those points round down.
 */
export function isValidBand(v: number): boolean {
  return Number.isFinite(v) && v >= 0 && v <= 9 && Math.round(v * 2) === v * 2
}

export function roundOverall(average: number): number {
  const whole = Math.floor(average)
  const frac = Math.round((average - whole) * 1000) / 1000
  if (frac < 0.25) return whole
  if (frac < 0.75) return whole + 0.5
  return whole + 1
}

export interface OverallBand {
  average: number
  overall: number
  rule: 'down-to-whole' | 'up-to-half' | 'down-to-half' | 'up-to-whole' | 'exact'
}

export function overallBand(l: number, r: number, w: number, s: number): OverallBand {
  for (const v of [l, r, w, s]) if (!isValidBand(v)) throw new RangeError(`Invalid band: ${v}`)
  const average = (l + r + w + s) / 4
  const overall = roundOverall(average)
  const frac = average - Math.floor(average)
  const rule: OverallBand['rule'] =
    frac === 0 || frac === 0.5 ? 'exact' : frac < 0.25 ? 'down-to-whole' : frac < 0.5 ? 'up-to-half' : frac < 0.75 ? 'down-to-half' : 'up-to-whole'
  return { average, overall, rule }
}

/**
 * Approximate raw-score (out of 40) to band tables, based on conversion guidance published by
 * the IELTS partners. Official conversions vary slightly from test to test, so results are estimates.
 */
const LISTENING: Array<[number, number]> = [
  [39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4],
]
const ACADEMIC_READING: Array<[number, number]> = [
  [39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4],
]

export function approximateBandFromRaw(raw: number, skill: 'listening' | 'reading'): number | null {
  if (!Number.isInteger(raw) || raw < 0 || raw > 40) throw new RangeError('Raw score must be 0–40')
  const table = skill === 'listening' ? LISTENING : ACADEMIC_READING
  for (const [min, band] of table) if (raw >= min) return band
  return null // below the published range: shown as "below 4.0"
}
