import { db, type ActivityEntry, type AttemptKind, type MistakeEntry, type QuizAttempt } from './db'
import type { Question } from '@/content/schema'
import type { QuizScore } from './scoring'
import { addDays, toDateKey } from './utils'

export async function logActivity(kind: ActivityEntry['kind'], minutes: number) {
  await db.activity.add({ date: toDateKey(), kind, minutes: Math.max(1, Math.round(minutes)), createdAt: Date.now() })
}

/** Store a scored attempt, update the mistake notebook and the activity log in one transaction. */
export async function recordAttempt(opts: {
  kind: AttemptKind
  refId: string
  title: string
  mode: QuizAttempt['mode']
  questions: Question[]
  score: QuizScore
  durationSec?: number
}) {
  const { kind, refId, title, mode, questions, score, durationSec } = opts
  const now = Date.now()
  return db.transaction('rw', db.attempts, db.mistakes, db.activity, async () => {
    const id = await db.attempts.add({
      kind,
      refId,
      title,
      mode,
      points: score.points,
      total: score.total,
      percent: score.percent,
      details: score.results.map((r) => ({ questionId: r.questionId, correct: r.correct, score: r.score })),
      durationSec,
      createdAt: now,
    })
    for (const r of score.results) {
      const q = questions.find((x) => x.id === r.questionId)
      if (!q) continue
      const key = `${refId}:${r.questionId}`
      const existing = await db.mistakes.get(key)
      if (!r.correct) {
        const entry: MistakeEntry = {
          id: key,
          source: kind,
          refId,
          questionId: r.questionId,
          prompt: q.prompt,
          given: r.given || '—',
          expected: r.expected,
          explanation: q.explanation.en,
          explanationBn: q.explanation.bn,
          createdAt: existing?.createdAt ?? now,
          timesWrong: (existing?.timesWrong ?? 0) + 1,
          resolved: false,
        }
        await db.mistakes.put(entry)
      } else if (existing && !existing.resolved) {
        await db.mistakes.update(key, { resolved: true })
      }
    }
    const minutes = durationSec ? durationSec / 60 : Math.max(2, questions.length)
    await db.activity.add({
      date: toDateKey(),
      kind: kind === 'lesson' || kind === 'diagnostic' || kind === 'vocab' ? 'quiz' : kind,
      minutes: Math.max(1, Math.round(minutes)),
      createdAt: now,
    })
    return id
  })
}

/** Consecutive days (ending today or yesterday) with at least one activity entry. */
export function computeStreak(dates: string[], today = new Date()): number {
  const set = new Set(dates)
  let cursor = today
  if (!set.has(toDateKey(cursor))) {
    cursor = addDays(cursor, -1)
    if (!set.has(toDateKey(cursor))) return 0
  }
  let streak = 0
  while (set.has(toDateKey(cursor))) {
    streak++
    cursor = addDays(cursor, -1)
  }
  return streak
}

export function lastNDays(n: number, today = new Date()): string[] {
  return Array.from({ length: n }, (_, i) => toDateKey(addDays(today, i - (n - 1))))
}
