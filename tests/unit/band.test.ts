import { describe, expect, it } from 'vitest'
import { approximateBandFromRaw, overallBand, roundOverall } from '@/lib/band'

describe('overall band rounding (official rule)', () => {
  it.each([
    [[6.5, 6.5, 5, 7], 6.25, 6.5], // .25 rounds UP to the next half band
    [[6.5, 6.5, 5.5, 6], 6.125, 6], // below .25 rounds down
    [[4, 3.5, 4, 4], 3.875, 4], // .875 rounds up to whole
    [[7, 7, 7, 6], 6.75, 7], // .75 rounds UP to the next whole band
    [[7, 6.5, 6.5, 6.5], 6.625, 6.5], // .625 rounds down to the half band
    [[6, 6.5, 6.5, 6.5], 6.375, 6.5], // .375 rounds up to the half band
    [[9, 9, 9, 9], 9, 9],
    [[0, 0, 0, 0], 0, 0],
  ])('%j → avg %d → overall %d', (bands, avg, overall) => {
    const [l, r, w, s] = bands as [number, number, number, number]
    const res = overallBand(l, r, w, s)
    expect(res.average).toBe(avg)
    expect(res.overall).toBe(overall)
  })
  it('rounds exact boundaries correctly', () => {
    expect(roundOverall(5.25)).toBe(5.5)
    expect(roundOverall(5.75)).toBe(6)
    expect(roundOverall(5.5)).toBe(5.5)
  })
  it('rejects invalid section bands', () => {
    expect(() => overallBand(6.3, 6, 6, 6)).toThrow()
    expect(() => overallBand(10, 6, 6, 6)).toThrow()
  })
})

describe('approximate raw-score conversion', () => {
  it('maps published anchor points', () => {
    expect(approximateBandFromRaw(40, 'reading')).toBe(9)
    expect(approximateBandFromRaw(35, 'reading')).toBe(8)
    expect(approximateBandFromRaw(30, 'reading')).toBe(7)
    expect(approximateBandFromRaw(23, 'reading')).toBe(6)
    expect(approximateBandFromRaw(15, 'reading')).toBe(5)
    expect(approximateBandFromRaw(30, 'listening')).toBe(7)
    expect(approximateBandFromRaw(5, 'listening')).toBeNull()
  })
  it('rejects out-of-range input', () => {
    expect(() => approximateBandFromRaw(41, 'reading')).toThrow()
  })
})
