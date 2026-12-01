import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, Eye, EyeOff, Flag } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { ExamFormat } from '@/components/common/ExamFormat'
import { TimerDisplay } from '@/components/common/TimerDisplay'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/form'
import { Segmented } from '@/components/ui/segmented'
import { useI18n } from '@/i18n'
import { getWriting, getWritingTest } from '@/content'
import { writingAssessment } from '@/content/examFormat'
import type { WritingTask, WritingTest } from '@/content/schema'
import { AssessmentCriteria, ModeBadge, ModeChooser, useTestMode, type TestMode } from '@/features/tests/TestShared'
import { EssayStructure } from '@/features/writing/EssayStructure'
import { WritingStimulus } from '@/features/writing/WritingStimulus'
import { useTimer } from '@/hooks/useTimer'
import { useRecentView } from '@/hooks/useRecentView'
import { logActivity } from '@/lib/activity'
import { countWords } from '@/lib/utils'
import { NotFound } from '../StaticPages'

const LIMIT_SEC = 60 * 60

export function WritingTestPage() {
  const { id = '' } = useParams()
  const { t } = useI18n()
  const test = getWritingTest(id)
  const [mode, setMode] = useTestMode()
  useRecentView(`/writing/test/${id}`, test?.title)
  const task1 = test ? getWriting(test.task1) : undefined
  const task2 = test ? getWriting(test.task2) : undefined
  if (!test || !task1 || !task2) return <NotFound message={t('tests.notFound')} />

  return (
    <Container className="max-w-[88rem]">
      {!mode ? (
        <>
          <PageHeader title={test.title} docTitle={test.title} crumbs={[{ label: t('nav.writing'), href: '/writing' }, { label: test.title }]} />
          <ModeChooser skill="writing" onChoose={setMode}>
            <ExamFormat skill="writing" />
          </ModeChooser>
        </>
      ) : (
        <Runner key={mode} test={test} tasks={[task1, task2]} mode={mode} onSwitch={() => setMode(null)} />
      )}
    </Container>
  )
}

interface Saved {
  texts: [string, string]
  elapsed: number
  finished: boolean
}

function load(key: string): Saved | null {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    const s = JSON.parse(raw) as Saved
    return Array.isArray(s.texts) && s.texts.length === 2 ? s : null
  } catch {
    return null
  }
}

function Runner({ test, tasks, mode, onSwitch }: { test: WritingTest; tasks: [WritingTask, WritingTask]; mode: TestMode; onSwitch: () => void }) {
  const { t, l, lang } = useI18n()
  const exam = mode === 'exam'
  const storageKey = `ib9.writing-test.${test.id}.${mode}`
  const [saved] = useState(() => load(storageKey))
  const [texts, setTexts] = useState<[string, string]>(saved?.texts ?? ['', ''])
  const [active, setActive] = useState<0 | 1>(0)
  const [finished, setFinished] = useState(saved?.finished ?? false)
  const [showModel, setShowModel] = useState(false)
  const timer = useTimer({ limitSec: LIMIT_SEC, initialElapsed: Math.min(saved?.elapsed ?? 0, LIMIT_SEC), onExpire: () => { if (exam) void finish() } })
  const loggedRef = useRef(false)

  useEffect(() => {
    if (exam && !finished) timer.start()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const id = window.setTimeout(() => {
      try { localStorage.setItem(storageKey, JSON.stringify({ texts, elapsed: Math.round(timer.elapsed), finished } satisfies Saved)) } catch { /* ignore */ }
    }, 600)
    return () => window.clearTimeout(id)
  }, [texts, finished, storageKey, timer.elapsed])

  async function finish() {
    timer.pause()
    setFinished(true)
    if (!loggedRef.current) {
      loggedRef.current = true
      await logActivity('writing', Math.max(5, timer.elapsed / 60))
    }
  }

  const restart = () => {
    setTexts(['', ''])
    setFinished(false)
    setShowModel(false)
    loggedRef.current = false
    timer.reset()
    try { localStorage.removeItem(storageKey) } catch { /* ignore */ }
  }

  const task = tasks[active]
  const words = countWords(texts[active])
  const locked = finished
  const modelVisible = task.modelAnswer && showModel && (!exam || finished)

  return (
    <>
      <PageHeader
        title={test.title}
        docTitle={test.title}
        crumbs={[{ label: t('nav.writing'), href: '/writing' }, { label: test.title }]}
        actions={<ModeBadge mode={mode} onSwitch={onSwitch} />}
      />
      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-[var(--radius-panel)] border border-border bg-surface p-3 lg:sticky lg:top-16 lg:z-10">
        <TimerDisplay
          seconds={timer.remaining ?? 0}
          running={timer.running}
          warnBelow={300}
          onStart={exam || finished ? undefined : timer.start}
          onPause={exam || finished ? undefined : timer.pause}
          compact
        />
        <Segmented
          label={t('write.title')}
          value={String(active)}
          onChange={(v) => setActive(Number(v) as 0 | 1)}
          options={tasks.map((tk, i) => ({ value: String(i), label: `${t(tk.task === 1 ? 'write.task1' : 'write.task2')} · ${t('write.words', { n: countWords(texts[i] ?? '') })}` }))}
        />
        <span className="ml-auto">
          {finished ? (
            <Badge variant="success" className="h-9 px-3"><CheckCircle2 className="size-4" aria-hidden /> {t('write.done')}</Badge>
          ) : (
            <Button variant="secondary" onClick={() => void finish()} disabled={!texts[0].trim() && !texts[1].trim()} data-testid="finish-writing"><Flag /> {t('wt.finish')}</Button>
          )}
        </span>
      </div>
      {!finished && <Notice className="mb-6">{t('wt.timeSplit')}</Notice>}
      {finished && <Notice className="mb-6">{timer.expired && exam ? `${t('wt.locked')} ` : ''}{t('wt.finished')}</Notice>}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="flex flex-col gap-6">
          <section className="rounded-[var(--radius-panel)] border border-border bg-surface p-5">
            <Badge variant="outline">{t(`write.kind.${task.kind}`)}</Badge>
            <p className="mt-3 text-[1.05rem] font-medium" lang="en">{task.prompt}</p>
            <p className="mt-3 text-sm text-muted-foreground">{t('write.timeLimit', { n: task.minutes })} · {t('write.minWords', { n: task.minWords })}</p>
          </section>
          {task.task === 1 && <WritingStimulus task={task} />}
          {!exam && (
            <>
              <section>
                <h2 className="font-semibold">{t('write.planGuide')}</h2>
                <ol className="mt-2 flex list-decimal flex-col gap-1.5 pl-5 text-[0.95rem]">
                  {task.plan.map((p, i) => <li key={i} lang={lang === 'bn' && p.bn ? 'bn' : 'en'}>{l(p)}</li>)}
                </ol>
              </section>
              <section>
                <h2 className="font-semibold">{t('write.usefulLanguage')}</h2>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {task.usefulLanguage.map((u) => <li key={u}><Badge variant="outline" className="text-sm">{u}</Badge></li>)}
                </ul>
              </section>
            </>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between text-sm" aria-live="polite">
            <span className="font-display text-lg font-semibold tabular-nums" data-testid="word-count">{t('write.words', { n: words })}</span>
            <span className={words >= task.minWords ? 'text-success' : 'text-muted-foreground'}>
              {words >= task.minWords ? t('write.overMin') : t('write.underMin', { n: task.minWords - words })}
            </span>
          </div>
          <label htmlFor={`essay-${active}`} className="sr-only">{t('write.placeholder')}</label>
          <Textarea
            key={active}
            id={`essay-${active}`}
            data-testid="essay"
            rows={18}
            value={texts[active]}
            readOnly={locked}
            onChange={(e) => {
              const next: [string, string] = [...texts]
              next[active] = e.target.value
              setTexts(next)
              if (!timer.running && !timer.expired && !finished) timer.start()
            }}
            placeholder={t('write.placeholder')}
            spellCheck={false}
            lang="en"
            className="min-h-[24rem] text-[1.05rem] leading-[1.8]"
          />
          {task.task === 2 && <EssayStructure text={texts[active]} />}

          <section className="rounded-[var(--radius-panel)] border border-border bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold">{t('write.model')}</h2>
              {task.modelAnswer && (
                <Button variant="outline" size="sm" onClick={() => setShowModel((s) => !s)} aria-expanded={showModel} disabled={exam && !finished}>
                  {showModel ? <EyeOff /> : <Eye />} {showModel ? t('write.modelHide') : t('write.modelReveal')}
                </Button>
              )}
            </div>
            {!task.modelAnswer ? (
              <p className="mt-2 text-sm text-muted-foreground">{t('write.noModel')}</p>
            ) : modelVisible ? (
              <div className="prose-body mt-3" lang="en">
                {task.modelAnswer.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
                <p className="mt-3 text-sm text-muted-foreground">{t('write.words', { n: countWords(task.modelAnswer) })}</p>
              </div>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">{t('write.modelNote')}</p>
            )}
          </section>

          {finished && (
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={restart}>{t('quiz.retry')}</Button>
              <Button asChild variant="ghost"><Link to="/writing">{t('tests.backToList')}</Link></Button>
            </div>
          )}
        </div>
      </div>
      <AssessmentCriteria title={t('wt.criteria')} criteria={writingAssessment} className="mt-8" />
    </>
  )
}
