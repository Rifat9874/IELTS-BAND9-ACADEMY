import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { RotateCcw, Send } from 'lucide-react'
import type { Localized, Question } from '@/content/schema'
import { scoreQuiz, isAnswered, type AnswerValue, type QuizScore } from '@/lib/scoring'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useI18n } from '@/i18n'
import { cn, seededShuffle } from '@/lib/utils'
import { QuestionView } from './QuestionView'

export interface QuizGroup {
  title?: string
  instruction?: Localized
  questions: Question[]
  /** Multi-part tests: which part/passage this group belongs to (see `section`). */
  section?: number
}

interface Props {
  groups: QuizGroup[]
  /** Called once when answers are submitted. Persist results here. */
  onScored?: (score: QuizScore, answers: Record<string, AnswerValue>) => void | Promise<void>
  /** Persist in-progress answers to localStorage under this key until submitted. */
  autosaveKey?: string
  showHints?: boolean
  showNavigator?: boolean
  allowRetry?: boolean
  /** Increment to force submission (e.g. when an exam timer expires). */
  submitSignal?: number
  onSubmittedChange?: (submitted: boolean) => void
  savedNote?: string
  footer?: ReactNode
  className?: string
  /** When set, only groups with this `section` are shown. Answers in other sections are kept. */
  section?: number
  /** Called when the navigator jumps to a question in another section. */
  onSectionChange?: (section: number) => void
  /** Extra content under the score (e.g. an estimated band). */
  renderResult?: (score: QuizScore) => ReactNode
}

function initialAnswers(questions: Question[], key?: string): Record<string, AnswerValue> {
  const base: Record<string, AnswerValue> = {}
  for (const q of questions) if (q.type === 'ordering') base[q.id] = seededShuffle(q.items, q.id)
  if (key) {
    try {
      const raw = localStorage.getItem(`ib9.answers.${key}`)
      if (raw) {
        const saved = JSON.parse(raw) as Record<string, AnswerValue>
        for (const q of questions) if (q.id in saved) base[q.id] = saved[q.id]
      }
    } catch {
      /* ignore malformed autosave */
    }
  }
  return base
}

export function QuizRunner({ groups, onScored, autosaveKey, showHints, showNavigator, allowRetry = true, submitSignal, onSubmittedChange, savedNote, footer, className, section, onSectionChange, renderResult }: Props) {
  const { t, n } = useI18n()
  const questions = useMemo(() => groups.flatMap((g) => g.questions), [groups])
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>(() => initialAnswers(questions, autosaveKey))
  const [score, setScore] = useState<QuizScore | null>(null)
  const [saving, setSaving] = useState(false)
  const resultRef = useRef<HTMLDivElement>(null)

  const answeredCount = questions.filter((q) => isAnswered(q, answers[q.id])).length
  const unanswered = questions.length - answeredCount

  useEffect(() => {
    if (!autosaveKey || score) return
    try {
      localStorage.setItem(`ib9.answers.${autosaveKey}`, JSON.stringify(answers))
    } catch {
      /* storage full or unavailable */
    }
  }, [answers, autosaveKey, score])

  const submit = useCallback(async () => {
    if (score || saving) return
    const s = scoreQuiz(questions, answers)
    setSaving(true)
    try {
      await onScored?.(s, answers)
    } finally {
      setSaving(false)
    }
    setScore(s)
    onSubmittedChange?.(true)
    if (autosaveKey) {
      try { localStorage.removeItem(`ib9.answers.${autosaveKey}`) } catch { /* ignore */ }
    }
    window.setTimeout(() => resultRef.current?.focus(), 50)
  }, [answers, autosaveKey, onScored, onSubmittedChange, questions, saving, score])

  const lastSignal = useRef(submitSignal ?? 0)
  useEffect(() => {
    if (submitSignal !== undefined && submitSignal !== lastSignal.current) {
      lastSignal.current = submitSignal
      void submit()
    }
  }, [submitSignal, submit])

  const retry = () => {
    setAnswers(initialAnswers(questions))
    setScore(null)
    onSubmittedChange?.(false)
    window.setTimeout(() => document.getElementById(`question-${questions[0]?.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30)
  }

  const resultsById = useMemo(() => new Map(score?.results.map((r) => [r.questionId, r]) ?? []), [score])
  const sectionOf = useMemo(() => {
    const m = new Map<string, number | undefined>()
    for (const g of groups) for (const q of g.questions) m.set(q.id, g.section)
    return m
  }, [groups])
  let counter = 0

  return (
    <div className={cn('flex flex-col gap-8', className)}>
      {showNavigator && (
        <nav aria-label={t('read.navigator')} className="flex flex-wrap gap-1.5">
          {questions.map((q, i) => {
            const r = resultsById.get(q.id)
            const answered = isAnswered(q, answers[q.id])
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  const target = sectionOf.get(q.id)
                  const switching = section !== undefined && target !== undefined && target !== section
                  if (switching) onSectionChange?.(target)
                  window.setTimeout(() => {
                    const el = document.getElementById(`question-${q.id}`)
                    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    el?.querySelector<HTMLElement>('input, select, textarea, button')?.focus({ preventScroll: true })
                  }, switching ? 60 : 0)
                }}
                className={cn(
                  'size-9 rounded-[8px] border text-sm font-medium tabular-nums',
                  r ? (r.correct ? 'border-success bg-success-soft text-success' : 'border-danger bg-danger-soft text-danger') : answered ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-surface',
                )}
                aria-label={`${t('quiz.questionN', { n: i + 1 })}${r ? `: ${r.correct ? t('common.correct') : t('common.incorrect')}` : answered ? '' : `: ${t('common.noAnswer')}`}`}
              >
                {n(i + 1)}
              </button>
            )
          })}
        </nav>
      )}

      {groups.map((g, gi) => (
        <section key={gi} className={cn('flex flex-col gap-6', section !== undefined && g.section !== undefined && g.section !== section && 'hidden')}>
          {(g.title || g.instruction) && (
            <header className="border-b border-border pb-2">
              {g.title && <h3 className="text-lg font-semibold">{g.title}</h3>}
              {g.instruction && <InstructionText value={g.instruction} />}
            </header>
          )}
          {g.questions.map((q) => {
            counter++
            return (
              <QuestionView
                key={q.id}
                q={q}
                number={counter}
                value={answers[q.id]}
                onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
                result={resultsById.get(q.id)}
                showHints={showHints}
              />
            )
          })}
        </section>
      ))}

      <div className="sticky bottom-3 z-10">
        {!score ? (
          <div className="flex flex-wrap items-center gap-3 rounded-[var(--radius-panel)] border border-border bg-surface/95 p-3 shadow-lg backdrop-blur">
            <div className="min-w-40 flex-1">
              <div className="mb-1 text-sm text-muted-foreground">{t('common.answered', { a: answeredCount, b: questions.length })}</div>
              <Progress value={(answeredCount / Math.max(1, questions.length)) * 100} label={t('common.answered', { a: answeredCount, b: questions.length })} />
            </div>
            {unanswered > 0 && answeredCount > 0 && <span className="text-sm text-muted-foreground">{t('quiz.unanswered', { n: unanswered })}</span>}
            <Button onClick={() => void submit()} disabled={saving} data-testid="quiz-submit">
              <Send /> {t('quiz.check')}
            </Button>
          </div>
        ) : null}
      </div>

      {score && (
        <div ref={resultRef} tabIndex={-1} className="rounded-[var(--radius-panel)] border border-border bg-surface p-5 focus:outline-none" role="status" aria-live="polite" data-testid="quiz-result">
          <p className="font-display text-2xl font-semibold">
            {t('quiz.result', { points: score.points, total: score.total, percent: score.percent })}
          </p>
          <p className="mt-1 text-muted-foreground">{score.percent >= 85 ? t('quiz.excellent') : score.percent >= 60 ? t('quiz.good') : t('quiz.keepGoing')}</p>
          {renderResult?.(score)}
          {savedNote && <p className="mt-2 text-sm text-muted-foreground">{savedNote}</p>}
          <div className="mt-4 flex flex-wrap gap-2">
            {allowRetry && (
              <Button variant="outline" onClick={retry}>
                <RotateCcw /> {t('quiz.retry')}
              </Button>
            )}
            {footer}
          </div>
        </div>
      )}
    </div>
  )
}

function InstructionText({ value }: { value: Localized }) {
  const { l, lang } = useI18n()
  return (
    <p className="mt-1 text-sm text-muted-foreground" lang={lang === 'bn' && value.bn ? 'bn' : 'en'}>
      {l(value)}
    </p>
  )
}
