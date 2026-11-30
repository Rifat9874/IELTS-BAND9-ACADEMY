import { describe, expect, it } from 'vitest'
import { normalizeAnswer, scoreQuestion, scoreQuiz } from '@/lib/scoring'
import type { Question } from '@/content/schema'

const ex = { en: 'because' }
describe('normalizeAnswer', () => {
  it('ignores case, extra spaces, curly quotes and trailing punctuation', () => {
    expect(normalizeAnswer('  She  DOESN’T like coffee. ')).toBe("she doesn't like coffee")
  })
})

describe('scoreQuestion', () => {
  it('scores multiple choice by index', () => {
    const q: Question = { id: 'a', type: 'mcq', prompt: 'p', options: ['x', 'y'], answer: 1, explanation: ex }
    expect(scoreQuestion(q, 1).correct).toBe(true)
    expect(scoreQuestion(q, 0).correct).toBe(false)
    expect(scoreQuestion(q, undefined).answered).toBe(false)
  })
  it('accepts any listed variant for gap fills and enforces word limits', () => {
    const q: Question = { id: 'b', type: 'fill', prompt: 'a ___', answers: ['fertiliser', 'fertilizer'], maxWords: 1, explanation: ex }
    expect(scoreQuestion(q, 'Fertilizer').correct).toBe(true)
    expect(scoreQuestion(q, 'chemical fertiliser').correct).toBe(false)
  })
  it('gives partial credit for matching', () => {
    const q: Question = { id: 'c', type: 'matching', prompt: 'm', pairs: [{ left: '1', right: 'a' }, { left: '2', right: 'b' }], explanation: ex }
    const r = scoreQuestion(q, ['a', 'a'])
    expect(r.score).toBe(0.5)
    expect(r.correct).toBe(false)
  })
  it('requires the exact order for ordering tasks', () => {
    const q: Question = { id: 'd', type: 'ordering', prompt: 'o', items: ['I', 'eat', 'rice'], explanation: ex }
    expect(scoreQuestion(q, ['I', 'eat', 'rice']).correct).toBe(true)
    expect(scoreQuestion(q, ['I', 'rice', 'eat']).correct).toBe(false)
  })
  it('handles TFNG case-insensitively', () => {
    const q: Question = { id: 'e', type: 'tfng', prompt: 's', answer: 'NOT GIVEN', explanation: ex }
    expect(scoreQuestion(q, 'not given').correct).toBe(true)
  })
})

describe('scoreQuiz', () => {
  it('totals points and percent deterministically', () => {
    const qs: Question[] = [
      { id: 'q1', type: 'tf', prompt: 'p', answer: true, explanation: ex },
      { id: 'q2', type: 'tf', prompt: 'p', answer: false, explanation: ex },
      { id: 'q3', type: 'tf', prompt: 'p', answer: true, explanation: ex },
    ]
    const s = scoreQuiz(qs, { q1: true, q2: true })
    expect(s.points).toBe(1)
    expect(s.total).toBe(3)
    expect(s.percent).toBe(33.3)
    expect(s.correctCount).toBe(1)
  })
})
