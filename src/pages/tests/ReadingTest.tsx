import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { ExamFormat } from '@/components/common/ExamFormat'
import { TimerDisplay } from '@/components/common/TimerDisplay'
import { Button } from '@/components/ui/button'
import { Segmented } from '@/components/ui/segmented'
import { useI18n } from '@/i18n'
import { getReading, getReadingTest } from '@/content'
import type { ReadingPassage, ReadingTest } from '@/content/schema'
import { QuizRunner } from '@/features/quiz/QuizRunner'
import { PaneTabs, PassagePane } from '@/features/reading/ReadingExerciseView'
import { BandEstimate, ModeBadge, ModeChooser, useTestMode, type TestMode } from '@/features/tests/TestShared'
import { useTimer } from '@/hooks/useTimer'
import { useRecentView } from '@/hooks/useRecentView'
import { recordAttempt } from '@/lib/activity'
import { cn } from '@/lib/utils'
import { NotFound } from '../StaticPages'

const LIMIT_SEC = 60 * 60

export function ReadingTestPage() {
  const { id = '' } = useParams()
  const { t } = useI18n()
  const test = getReadingTest(id)
  const [mode, setMode] = useTestMode()
  useRecentView(`/reading/test/${id}`, test?.title)
  const passages = useMemo(() => (test?.passages ?? []).map((p) => getReading(p)).filter((p): p is ReadingPassage => !!p), [test])
  if (!test || passages.length !== 3) return <NotFound message={t('tests.notFound')} />

  return (
    <Container className="max-w-[90rem]">
      {!mode ? (
        <>
          <PageHeader title={test.title} docTitle={test.title} crumbs={[{ label: t('nav.reading'), href: '/reading' }, { label: test.title }]} />
          <ModeChooser skill="reading" onChoose={setMode}>
            <ExamFormat skill="reading" />
          </ModeChooser>
        </>
      ) : (
        <Runner key={mode} test={test} passages={passages} mode={mode} onSwitch={() => setMode(null)} />
      )}
    </Container>
  )
}

function Runner({ test, passages, mode, onSwitch }: { test: ReadingTest; passages: ReadingPassage[]; mode: TestMode; onSwitch: () => void }) {
  const { t } = useI18n()
  const exam = mode === 'exam'
  const [active, setActive] = useState(1)
  const [pane, setPane] = useState<'passage' | 'questions'>('passage')
  const [signal, setSignal] = useState(0)
  const [finished, setFinished] = useState(false)
  const timer = useTimer({ limitSec: LIMIT_SEC, onExpire: () => { if (exam) setSignal((s) => s + 1) } })
  // Exam mode: the clock starts as soon as the test opens (the learner just pressed "Start exam").
  useEffect(() => {
    if (exam) timer.start()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const groups = useMemo(() => passages.flatMap((p, i) => p.groups.map((g) => ({ ...g, section: i + 1 }))), [passages])
  const questions = useMemo(() => groups.flatMap((g) => g.questions), [groups])
  const passage = passages[active - 1] as ReadingPassage

  return (
    <>
      <PageHeader
        title={test.title}
        docTitle={test.title}
        crumbs={[{ label: t('nav.reading'), href: '/reading' }, { label: test.title }]}
        actions={
          <>
            <TimerDisplay
              seconds={timer.remaining ?? 0}
              running={timer.running}
              warnBelow={300}
              onStart={exam ? undefined : timer.start}
              onPause={exam ? undefined : timer.pause}
              onReset={exam ? undefined : timer.reset}
            />
            <ModeBadge mode={mode} onSwitch={onSwitch} />
          </>
        }
      />
      {timer.expired && !finished && <p className="mb-4 font-medium text-danger" role="alert">{t('timer.up')}</p>}
      <Notice className="mb-4">{t('rt.timeGuide')}</Notice>
      <div className="mb-4">
        <Segmented
          label={t('read.passage')}
          value={String(active)}
          onChange={(v) => setActive(Number(v))}
          options={passages.map((_, i) => ({ value: String(i + 1), label: t('tests.passage', { n: i + 1 }) }))}
        />
      </div>
      <PaneTabs pane={pane} setPane={setPane} />
      <div className="grid gap-8 lg:grid-cols-2">
        <section aria-label={t('read.passage')} className={cn('lg:sticky lg:top-20 lg:block lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto lg:pr-2', pane === 'passage' ? 'block' : 'hidden')}>
          <PassagePane key={passage.id} passage={passage} label={t('tests.passage', { n: active })} />
        </section>
        <section aria-label={t('read.questions')} className={cn('lg:block', pane === 'questions' ? 'block' : 'hidden')}>
          <QuizRunner
            groups={groups}
            section={active}
            onSectionChange={setActive}
            showNavigator
            showHints={!exam}
            allowRetry={!exam}
            autosaveKey={`reading-test-${test.id}-${mode}`}
            submitSignal={signal}
            savedNote={t('quiz.savedNote')}
            renderResult={(score) => <BandEstimate score={score} skill="reading" />}
            onSubmittedChange={(s) => {
              setFinished(s)
              if (s) timer.pause()
            }}
            onScored={async (score) => {
              await recordAttempt({ kind: 'reading', refId: test.id, title: test.title, mode, questions, score, durationSec: Math.round(timer.elapsed) || undefined })
            }}
            footer={<Button asChild variant="outline"><Link to="/reading">{t('tests.backToList')}</Link></Button>}
          />
        </section>
      </div>
    </>
  )
}
