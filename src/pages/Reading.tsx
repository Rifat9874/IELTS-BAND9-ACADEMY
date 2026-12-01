import { Link, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { BookOpen } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { BookmarkButton } from '@/components/common/BookmarkButton'
import { TimerDisplay } from '@/components/common/TimerDisplay'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/i18n'
import { allQuestionsOf, getReading, readingPassages, readingTests } from '@/content'
import { ExamFormat } from '@/components/common/ExamFormat'
import { TestCard } from '@/features/tests/TestShared'
import { ReadingExerciseView } from '@/features/reading/ReadingExerciseView'
import { db } from '@/lib/db'
import { useTimer } from '@/hooks/useTimer'
import { useRecentView } from '@/hooks/useRecentView'
import { NotFound } from './StaticPages'

export function ReadingList() {
  const { t, l, n } = useI18n()
  const best = useLiveQuery(async () => {
    const all = await db.attempts.where('kind').equals('reading').toArray()
    const m = new Map<string, number>()
    for (const a of all) m.set(a.refId, Math.max(m.get(a.refId) ?? 0, a.percent))
    return m
  }, [])
  return (
    <Container className="max-w-5xl">
      <PageHeader title={t('read.title')} subtitle={t('read.subtitle')} crumbs={[{ label: t('nav.reading') }]} />
      <ExamFormat skill="reading" className="mb-8" />
      <h2 className="text-2xl font-semibold">{t('tests.fullTests')}</h2>
      <p className="mt-1 mb-4 text-muted-foreground">{t('tests.fullTestsDesc')}</p>
      <ul className="mb-10 grid gap-4 md:grid-cols-2">
        {readingTests.map((test) => (
          <TestCard key={test.id} skill="reading" id={test.id} title={test.title} description={test.description} minutes={60} best={best?.get(test.id)} />
        ))}
      </ul>
      <h2 className="text-2xl font-semibold">{t('tests.drills')}</h2>
      <p className="mt-1 mb-4 text-muted-foreground">{t('tests.drillsDesc')}</p>
      <ul className="grid gap-4 md:grid-cols-2">
        {readingPassages.map((p) => (
          <li key={p.id}>
            <Link to={`/reading/${p.id}`} className="flex h-full flex-col rounded-[var(--radius-panel)] border border-border bg-surface p-6 hover:border-secondary" data-testid="reading-card">
              <div className="flex flex-wrap items-center gap-2">
                <BookOpen className="size-5 text-secondary" aria-hidden />
                <Badge variant="outline">{p.level}</Badge>
                <Badge variant="outline">{t('common.minutes', { n: p.minutes })}</Badge>
                {best?.has(p.id) && <Badge variant="success">{t('common.accuracy')}: {n(Math.round(best.get(p.id) ?? 0))}%</Badge>}
              </div>
              <h2 className="mt-3 text-xl font-semibold">{p.title}</h2>
              <p className="mt-1 flex-1 text-muted-foreground">{l(p.summary)}</p>
              <p className="mt-3 text-sm text-muted-foreground">{t('common.questions', { n: allQuestionsOf(p.groups).length })}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  )
}

export function ReadingPractice() {
  const { id = '' } = useParams()
  const { t } = useI18n()
  const passage = getReading(id)
  useRecentView(`/reading/${id}`, passage?.title)
  const timer = useTimer({ limitSec: (passage?.minutes ?? 20) * 60 })
  if (!passage) return <NotFound />
  return (
    <Container className="max-w-[90rem]">
      <PageHeader
        title={passage.title}
        docTitle={passage.title}
        crumbs={[{ label: t('nav.reading'), href: '/reading' }, { label: passage.title }]}
        actions={
          <>
            <TimerDisplay seconds={timer.remaining ?? 0} running={timer.running} onStart={timer.start} onPause={timer.pause} onReset={timer.reset} />
            <BookmarkButton kind="reading" refId={passage.id} title={passage.title} href={`/reading/${passage.id}`} />
          </>
        }
      />
      {timer.expired && <p className="mb-4 font-medium text-danger" role="alert">{t('timer.up')}</p>}
      <ReadingExerciseView passage={passage} mode="practice" onSubmitted={timer.pause} />
    </Container>
  )
}
