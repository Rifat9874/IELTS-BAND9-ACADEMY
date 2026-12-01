import type { Question } from '@/content/schema'
import { countWords } from './utils'

export type AnswerValue = number | boolean | string | string[] | null | undefined

export interface QuestionResult {
  questionId: string
  /** 0..1 — matching questions can earn partial credit. */
  score: number
  correct: boolean
  answered: boolean
  expected: string
  given: string
}

/** Lower-case, trim, unify quotes, collapse spaces and drop trailing punctuation. */
export function normalizeAnswer(value: string): string {
  return value
    .normalize('NFKC')
    .replace(/[‘’ʼ]/g, "'")
    .replace(/[“”]/g, '"')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.!?,;:]+$/g, '')
    .trim()
}

function matchesAny(given: string, accepted: string[]): boolean {
  const g = normalizeAnswer(given)
  return g.length > 0 && accepted.some((a) => normalizeAnswer(a) === g)
}

export function expectedAnswer(q: Question): string {
  switch (q.type) {
    case 'mcq':
      return q.options[q.answer] ?? ''
    case 'tf':
      return q.answer ? 'True' : 'False'
    case 'tfng':
    case 'ynng':
    case 'pick':
      return q.answer
    case 'fill':
    case 'short':
    case 'correction':
      return q.answers[0] ?? ''
    case 'matching':
      return q.pairs.map((p) => `${p.left} → ${p.right}`).join('; ')
    case 'ordering':
      return q.items.join(' / ')
  }
}

function describeGiven(q: Question, a: AnswerValue): string {
  if (a === null || a === undefined || a === '') return ''
  if (q.type === 'mcq' && typeof a === 'number') return q.options[a] ?? ''
  if (q.type === 'tf' && typeof a === 'boolean') return a ? 'True' : 'False'
  if (q.type === 'matching' && Array.isArray(a)) return q.pairs.map((p, i) => `${p.left} → ${a[i] || '—'}`).join('; ')
  if (q.type === 'ordering' && Array.isArray(a)) return a.join(' / ')
  return String(a)
}

export function isAnswered(q: Question, a: AnswerValue): boolean {
  if (a === null || a === undefined) return false
  if (typeof a === 'string') return a.trim().length > 0
  if (Array.isArray(a)) return q.type === 'ordering' ? a.length > 0 : a.some((v) => v && v.length > 0)
  return true
}

export function scoreQuestion(q: Question, a: AnswerValue): QuestionResult {
  const answered = isAnswered(q, a)
  let score = 0
  if (answered) {
    switch (q.type) {
      case 'mcq':
        score = a === q.answer ? 1 : 0
        break
      case 'tf':
        score = a === q.answer ? 1 : 0
        break
      case 'tfng':
      case 'ynng':
        score = typeof a === 'string' && a.toUpperCase() === q.answer ? 1 : 0
        break
      case 'pick':
        score = a === q.answer ? 1 : 0
        break
      case 'fill':
      case 'short': {
        const text = String(a)
        const tooLong = q.maxWords !== undefined && countWords(text) > q.maxWords
        score = !tooLong && matchesAny(text, q.answers) ? 1 : 0
        break
      }
      case 'correction':
        score = matchesAny(String(a), q.answers) ? 1 : 0
        break
      case 'matching': {
        const arr = Array.isArray(a) ? a : []
        const right = q.pairs.filter((p, i) => arr[i] === p.right).length
        score = right / q.pairs.length
        break
      }
      case 'ordering': {
        const arr = Array.isArray(a) ? a : []
        score = arr.length === q.items.length && arr.every((v, i) => v === q.items[i]) ? 1 : 0
        break
      }
    }
  }
  return {
    questionId: q.id,
    score,
    correct: score === 1,
    answered,
    expected: expectedAnswer(q),
    given: describeGiven(q, a),
  }
}

export interface QuizScore {
  results: QuestionResult[]
  points: number
  total: number
  /** 0..100, rounded to one decimal place. */
  percent: number
  correctCount: number
}

export function scoreQuiz(questions: Question[], answers: Record<string, AnswerValue>): QuizScore {
  const results = questions.map((q) => scoreQuestion(q, answers[q.id]))
  const points = Math.round(results.reduce((s, r) => s + r.score, 0) * 100) / 100
  const total = questions.length
  return {
    results,
    points,
    total,
    percent: total === 0 ? 0 : Math.round((points / total) * 1000) / 10,
    correctCount: results.filter((r) => r.correct).length,
  }
}
