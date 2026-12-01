import { useState } from 'react'
import { Pause, Play, Square, Volume2 } from 'lucide-react'
import type { ListeningExercise } from '@/content/schema'
import { Button } from '@/components/ui/button'
import { Notice } from '@/components/common/Notice'
import { Progress } from '@/components/ui/progress'
import { Select } from '@/components/ui/form'
import { useI18n } from '@/i18n'
import { useSpeech } from '@/hooks/useSpeech'
import { QuizRunner } from '@/features/quiz/QuizRunner'
import { recordAttempt } from '@/lib/activity'
import { allQuestionsOf } from '@/content'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

export function ListeningExerciseView({ ex, mode, attemptKind = 'listening', refId, title, footer, submitSignal, onSubmitted }: {
  ex: ListeningExercise
  mode: 'practice' | 'exam'
  attemptKind?: 'listening' | 'mock'
  refId?: string
  title?: string
  footer?: ReactNode
  submitSignal?: number
  onSubmitted?: () => void
}) {
  const { t, n } = useI18n()
  const speech = useSpeech()
  const [rate, setRate] = useState(1)
  const [played, setPlayed] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [showTranscript, setShowTranscript] = useState(false)
  const lines = ex.script.map((s) => ({ text: s.text, voice: s.voice, rate: ex.rate ?? 1 }))
  const exam = mode === 'exam'
  const canPlay = speech.supported && !(exam && played) && speech.status !== 'playing' && speech.status !== 'paused'
  const transcriptVisible = submitted || (!exam && showTranscript) || !speech.supported

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="flex flex-col gap-4 lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-[var(--radius-panel)] border border-border bg-surface p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Volume2 className="size-4" aria-hidden /> {t('listen.synthNote')}
          </div>
          {!speech.supported ? (
            <Notice tone="warning" className="mt-4">
              <strong>{t('listen.unsupported')}</strong> {t('listen.unsupportedBody')}
            </Notice>
          ) : (
            <>
              {exam && <Notice className="mt-4">{t('listen.playsOnce')}</Notice>}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {speech.status === 'playing' ? (
                  <Button onClick={speech.pause} variant="secondary" disabled={exam} aria-label={t('listen.pause')}><Pause /> {t('listen.pause')}</Button>
                ) : speech.status === 'paused' ? (
                  <Button onClick={speech.resume} variant="secondary"><Play /> {t('listen.resume')}</Button>
                ) : (
                  <Button
                    onClick={() => {
                      setPlayed(true)
                      speech.play(lines, rate)
                    }}
                    disabled={!canPlay}
                    data-testid="listen-play"
                  >
                    <Play /> {t('listen.play')}
                  </Button>
                )}
                {!exam && (speech.status === 'playing' || speech.status === 'paused') && (
                  <Button variant="outline" onClick={speech.stop}><Square /> {t('listen.stop')}</Button>
                )}
                {!exam && (
                  <label className="ml-auto flex items-center gap-2 text-sm">
                    {t('listen.speed')}
                    <Select value={rate} onChange={(e) => setRate(Number(e.target.value))} className="h-9 w-24" disabled={speech.status === 'playing'}>
                      {[0.8, 0.9, 1, 1.1].map((r) => <option key={r} value={r}>{n(r)}×</option>)}
                    </Select>
                  </label>
                )}
              </div>
              {speech.lineIndex >= 0 && (
                <div className="mt-4">
                  <div className="mb-1 text-sm text-muted-foreground" aria-live="off">{t('listen.line', { a: speech.lineIndex + 1, b: lines.length })}</div>
                  <Progress value={((speech.lineIndex + 1) / lines.length) * 100} label={t('listen.line', { a: speech.lineIndex + 1, b: lines.length })} />
                </div>
              )}
              {exam && played && speech.status === 'ended' && <p className="mt-3 text-sm text-muted-foreground" role="status">{t('listen.playedOnce')}</p>}
            </>
          )}
        </div>

        <div className="rounded-[var(--radius-panel)] border border-border bg-surface p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-semibold">{t('listen.transcript')}</h2>
            {!exam && speech.supported && !submitted && (
              <Button variant="ghost" size="sm" onClick={() => setShowTranscript((s) => !s)} aria-expanded={showTranscript}>
                {showTranscript ? t('listen.hideTranscript') : t('listen.showTranscript')}
              </Button>
            )}
          </div>
          {transcriptVisible ? (
            <ol className="mt-3 flex flex-col gap-2 text-[0.95rem]" data-testid="transcript">
              {ex.script.map((s, i) => (
                <li key={i} className={cn('rounded-[8px] px-2 py-1', speech.lineIndex === i && 'bg-warning-soft')}>
                  <span className="font-semibold">{s.speaker}: </span>{s.text}
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">{exam ? t('listen.transcriptLocked') : ''}</p>
          )}
        </div>
      </div>

      <QuizRunner
        groups={ex.groups}
        showHints={!exam}
        allowRetry={!exam}
        autosaveKey={`${attemptKind}-${refId ?? ex.id}`}
        submitSignal={submitSignal}
        savedNote={speech.supported ? t('quiz.savedNote') : undefined}
        onSubmittedChange={(s) => {
          setSubmitted(s)
          if (s) {
            speech.stop()
            onSubmitted?.()
          }
        }}
        onScored={async (score) => {
          if (!speech.supported) return // reading the transcript is not listening practice
          await recordAttempt({ kind: attemptKind, refId: refId ?? ex.id, title: title ?? ex.title, mode, questions: allQuestionsOf(ex.groups), score })
        }}
        footer={footer}
      />
    </div>
  )
}
