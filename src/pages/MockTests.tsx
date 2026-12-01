import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { BookOpen, Headphones, Mic, PenLine, Timer } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { TimerDisplay } from '@/components/common/TimerDisplay'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n'
import { getListening, getMock, getReading, getWriting, listeningTests, mockTests, readingTests, speakingTests, writingTests } from '@/content'
import { db } from '@/lib/db'
import { useTimer } from '@/hooks/useTimer'
import { ReadingExerciseView } from '@/features/reading/ReadingExerciseView'
import { ListeningExerciseView } from '@/features/listening/ListeningExerciseView'
import { Studio } from './Writing'
import { NotFound } from './StaticPages'

const ICON = { reading: BookOpen, listening: Headphones, writing: PenLine, speaking: Mic }

const FULL_TESTS = [
  ...listeningTests.map((x) => ({ ...x, skill: 'listening' as const, minutes: 30 })),
  ...readingTests.map((x) => ({ ...x, skill: 'reading' as const, minutes: 60 })),
  ...writingTests.map((x) => ({ ...x, skill: 'writing' as const, minutes: 60 })),
  ...speakingTests.map((x) => ({ ...x, skill: 'speaking' as const, minutes: 14 })),
]

export function MockTests() {
  const { t, l, n } = useI18n()
  const last = useLiveQuery(async () => {
    const all = await db.attempts.where('kind').equals('mock').toArray()
    const m = new Map<string, number>()
    for (const a of all.sort((a, b) => a.createdAt - b.createdAt)) m.set(a.refId, a.percent)
    return m
  }, [])
  return (
    <Container className="max-w-5xl">
      <PageHeader title={t('mock.title')} subtitle={t('mock.subtitle')} crumbs={[{ label: t('nav.mockTests') }]} />
      <Notice className="mb-6">{t('mock.fullNote')}</Notice>
      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-[var(--radius-control)] bg-surface-2 p-4"><strong>{t('common.practiceMode')}.</strong> <span className="text-muted-foreground">{t('common.practiceModeDesc')}</span></div>
        <div className="rounded-[var(--radius-control)] bg-surface-2 p-4"><strong>{t('common.examMode')}.</strong> <span className="text-muted-foreground">{t('common.examModeDesc')}</span></div>
      </div>
      <h2 className="mb-4 text-2xl font-semibold">{t('mock.fullTests')}</h2>
      <ul className="mb-10 grid gap-4 md:grid-cols-2">
        {FULL_TESTS.map((m) => {
          const Icon = ICON[m.skill]
          return (
            <li key={m.id} className="flex flex-col rounded-[var(--radius-panel)] border-2 border-secondary/40 bg-surface p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Icon className="size-5 text-secondary" aria-hidden />
                <Badge variant="primary">{t('tests.fullTests')}</Badge>
                <Badge variant="outline"><Timer className="size-3" aria-hidden /> {t('common.minutes', { n: m.minutes })}</Badge>
              </div>
              <h3 className="mt-3 text-lg font-semibold">{m.title}</h3>
              <p className="mt-1 flex-1 text-muted-foreground">{l(m.description)}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild><Link to={`/${m.skill}/test/${m.id}?mode=exam`}>{t('tests.startExam')}</Link></Button>
                <Button asChild variant="ghost"><Link to={`/${m.skill}/test/${m.id}?mode=practice`}>{t('tests.practice')}</Link></Button>
              </div>
            </li>
          )
        })}
      </ul>
      <h2 className="mb-4 text-2xl font-semibold">{t('mock.miniTests')}</h2>
      <ul className="grid gap-4 md:grid-cols-2">
        {mockTests.map((m) => {
          const Icon = ICON[m.skill]
          return (
            <li key={m.id} className="flex flex-col rounded-[var(--radius-panel)] border border-border bg-surface p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Icon className="size-5 text-secondary" aria-hidden />
                <Badge variant="warning">{t('mock.mini')}</Badge>
                <Badge variant="outline"><Timer className="size-3" aria-hidden /> {t('common.minutes', { n: m.minutes })}</Badge>
                {last?.has(m.id) && <Badge variant="success">{t('mock.lastResult', { p: n(Math.round(last.get(m.id) ?? 0)) })}</Badge>}
              </div>
              <h2 className="mt-3 text-lg font-semibold">{m.title}</h2>
              <p className="mt-1 flex-1 text-muted-foreground">{l(m.description)}</p>
              <Button asChild className="mt-4 self-start"><Link to={`/mock-tests/${m.id}`}>{t('mock.start')}</Link></Button>
            </li>
          )
        })}
      </ul>
    </Container>
  )
}

export function MockRunner() {
  const { id = '' } = useParams()
  const { t, l } = useI18n()
  const mock = getMock(id)
  const [started, setStarted] = useState(false)
  const [signal, setSignal] = useState(0)
  const [finished, setFinished] = useState(false)
  const timer = useTimer({ limitSec: (mock?.minutes ?? 20) * 60, onExpire: () => setSignal((s) => s + 1) })
  if (!mock) return <NotFound message={t('mock.notFound')} />

  if (mock.skill === 'writing') {
    const task = getWriting(mock.ref)
    if (!task) return <NotFound />
    return <Studio task={task} examMode />
  }

  const footer = (
    <>
      <Button asChild variant="outline"><Link to="/mock-tests">{t('nav.mockTests')}</Link></Button>
      <Button asChild variant="ghost"><Link to="/practice-history">{t('nav.history')}</Link></Button>
    </>
  )

  return (
    <Container className="max-w-[90rem]">
      <PageHeader
        title={mock.title}
        subtitle={l(mock.description)}
        crumbs={[{ label: t('nav.mockTests'), href: '/mock-tests' }, { label: mock.title }]}
        actions={started && <TimerDisplay seconds={timer.remaining ?? 0} running={timer.running} />}
      />
      {!started ? (
        <div className="max-w-2xl">
          <Notice className="mb-4">{t('common.examModeDesc')} {t('mock.noBand')}</Notice>
          <Button size="lg" onClick={() => { setStarted(true); timer.start() }} data-testid="mock-start">{t('mock.start')}</Button>
        </div>
      ) : (
        <>
          {timer.expired && !finished && <p className="mb-4 font-medium text-danger" role="alert">{t('timer.up')}</p>}
          {mock.skill === 'reading' && getReading(mock.ref) && (
            <ReadingExerciseView passage={getReading(mock.ref)!} mode="exam" attemptKind="mock" refId={mock.id} title={mock.title} submitSignal={signal} footer={footer} onSubmitted={() => { setFinished(true); timer.pause() }} />
          )}
          {mock.skill === 'listening' && getListening(mock.ref) && (
            <ListeningExerciseView ex={getListening(mock.ref)!} mode="exam" attemptKind="mock" refId={mock.id} title={mock.title} submitSignal={signal} footer={footer} onSubmitted={() => { setFinished(true); timer.pause() }} />
          )}
          {finished && <Notice className="mt-6">{t('mock.noBand')}</Notice>}
        </>
      )}
    </Container>
  )
}
