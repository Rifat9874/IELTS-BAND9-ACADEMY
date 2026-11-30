import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n'
import { diagnosticQuestions, placementStage } from '@/content/diagnostic'
import { stages } from '@/content/stages'
import { firstLessonForStage } from '@/content'
import { QuizRunner } from '@/features/quiz/QuizRunner'
import { recordAttempt } from '@/lib/activity'
import { db } from '@/lib/db'

export function Diagnostic() {
  const { t, l } = useI18n()
  const [started, setStarted] = useState(false)
  const [result, setResult] = useState<{ correct: number; stage: number } | null>(null)
  const stage = result ? stages[result.stage] : undefined
  const lesson = result ? firstLessonForStage(result.stage) : undefined

  return (
    <Container className="max-w-3xl">
      <PageHeader title={t('diag.title')} subtitle={t('diag.intro')} crumbs={[{ label: t('nav.diagnostic') }]} />
      {!started ? (
        <Button size="lg" onClick={() => setStarted(true)} data-testid="diagnostic-start">{t('diag.start')}</Button>
      ) : (
        <>
          {result && stage && (
            <section className="mb-8 rounded-[var(--radius-panel)] border-2 border-secondary bg-surface p-6" aria-live="polite">
              <h2 className="text-xl font-semibold">{t('diag.resultTitle')}</h2>
              <p className="mt-3 font-display text-3xl font-bold">{t('common.stage', { n: stage.id })}: {l(stage.name)}</p>
              <p className="mt-1 text-muted-foreground">{t('diag.correct', { a: result.correct, b: diagnosticQuestions.length })} · {stage.cefr}</p>
              <Notice className="mt-4">{t('diag.note')}</Notice>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild><Link to={`/onboarding?stage=${stage.id}`}>{t('diag.apply')}</Link></Button>
                {lesson && <Button asChild variant="outline"><Link to={`/lessons/${lesson.id}`}>{t('diag.openLesson')}</Link></Button>}
              </div>
            </section>
          )}
          <QuizRunner
            groups={[{ questions: diagnosticQuestions }]}
            allowRetry={false}
            onScored={async (score) => {
              const s = placementStage(score.correctCount)
              setResult({ correct: score.correctCount, stage: s })
              await recordAttempt({ kind: 'diagnostic', refId: 'diagnostic', title: 'Level check', mode: 'practice', questions: diagnosticQuestions, score })
              const p = await db.profile.get('me')
              if (p) await db.profile.update('me', { diagnosticPercent: score.percent, updatedAt: Date.now() })
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </>
      )}
    </Container>
  )
}
