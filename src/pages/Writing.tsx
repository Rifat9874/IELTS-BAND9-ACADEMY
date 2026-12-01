import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { CheckCircle2, Download, Eye, EyeOff, PenLine, Save } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { BookmarkButton } from '@/components/common/BookmarkButton'
import { Notice } from '@/components/common/Notice'
import { TimerDisplay } from '@/components/common/TimerDisplay'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/form'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useI18n } from '@/i18n'
import { getWriting, writingTasks, writingTests } from '@/content'
import { ExamFormat } from '@/components/common/ExamFormat'
import { TestCard } from '@/features/tests/TestShared'
import { EssayStructure } from '@/features/writing/EssayStructure'
import { writingCriteria } from '@/content/guide'
import type { WritingTask } from '@/content/schema'
import { db, type WritingDraft } from '@/lib/db'
import { logActivity } from '@/lib/activity'
import { countWords } from '@/lib/utils'
import { useTimer } from '@/hooks/useTimer'
import { useRecentView } from '@/hooks/useRecentView'
import { WritingStimulus } from '@/features/writing/WritingStimulus'
import { NotFound } from './StaticPages'

export function WritingList() {
  const { t, n } = useI18n()
  const drafts = useLiveQuery(async () => new Map((await db.drafts.toArray()).map((d) => [d.id, d])), [])
  const list = (task: 1 | 2) => (
    <ul className="grid gap-3 md:grid-cols-2">
      {writingTasks.filter((w) => w.task === task).map((w) => {
        const d = drafts?.get(w.id)
        return (
          <li key={w.id}>
            <Link to={`/writing/${w.id}`} className="flex h-full flex-col rounded-[var(--radius-panel)] border border-border bg-surface p-5 hover:border-secondary" data-testid="writing-card">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{t(`write.kind.${w.kind}`)}</Badge>
                <Badge variant="outline">{t('write.timeLimit', { n: w.minutes })}</Badge>
                {d?.submitted ? <Badge variant="success"><CheckCircle2 className="size-3" aria-hidden /> {t('write.done')}</Badge> : d && d.wordCount > 0 ? <Badge variant="warning">{t('write.words', { n: d.wordCount })}</Badge> : null}
                {w.modelAnswer && <Badge variant="neutral">{t('write.model')}</Badge>}
              </div>
              <p className="mt-3 line-clamp-3 flex-1">{w.prompt}</p>
            </Link>
          </li>
        )
      })}
    </ul>
  )
  return (
    <Container className="max-w-5xl">
      <PageHeader title={t('write.title')} subtitle={t('write.subtitle')} crumbs={[{ label: t('nav.writing') }]} />
      <Notice className="mb-6">{t('write.noScore')}</Notice>
      <ExamFormat skill="writing" className="mb-8" />
      <h2 className="text-2xl font-semibold">{t('tests.fullTests')}</h2>
      <p className="mt-1 mb-4 text-muted-foreground">{t('tests.fullTestsDesc')}</p>
      <ul className="mb-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {writingTests.map((test) => (
          <TestCard key={test.id} skill="writing" id={test.id} title={test.title} description={test.description} minutes={60} />
        ))}
      </ul>
      <h2 className="mb-4 text-2xl font-semibold">{t('tests.drills')}</h2>
      <Tabs defaultValue="2">
        <TabsList>
          <TabsTrigger value="1">{t('write.task1')} ({n(writingTasks.filter((w) => w.task === 1).length)})</TabsTrigger>
          <TabsTrigger value="2" data-testid="tab-task2">{t('write.task2')} ({n(writingTasks.filter((w) => w.task === 2).length)})</TabsTrigger>
        </TabsList>
        <TabsContent value="1" className="mt-6">{list(1)}</TabsContent>
        <TabsContent value="2" className="mt-6">{list(2)}</TabsContent>
      </Tabs>
    </Container>
  )
}

export function WritingStudio() {
  const { id = '' } = useParams()
  const task = getWriting(id)
  const draft = useLiveQuery(async () => (task ? ((await db.drafts.get(task.id)) ?? null) : null), [task?.id])
  useRecentView(`/writing/${id}`, task ? `Writing Task ${task.task}` : undefined)
  if (!task) return <NotFound />
  if (draft === undefined) return null
  return <Studio key={task.id} task={task} initial={draft ?? undefined} />
}

export function Studio({ task, initial, examMode = false }: { task: WritingTask; initial?: WritingDraft; examMode?: boolean }) {
  const { t, l, lang, n } = useI18n()
  const [text, setText] = useState(initial?.text ?? '')
  const [plan, setPlan] = useState(initial?.plan ?? '')
  const [checklist, setChecklist] = useState<string[]>(initial?.checklist ?? [])
  const [submitted, setSubmitted] = useState(initial?.submitted ?? false)
  const [savedAt, setSavedAt] = useState<number | null>(initial?.updatedAt ?? null)
  const [showModel, setShowModel] = useState(false)
  const timer = useTimer({ limitSec: task.minutes * 60, initialElapsed: Math.min(initial?.elapsedSec ?? 0, task.minutes * 60) })
  const words = countWords(text)
  const firstRender = useRef(true)

  const save = async (extra: Partial<WritingDraft> = {}) => {
    const d: WritingDraft = {
      id: task.id, text, plan, checklist, wordCount: words, elapsedSec: Math.round(timer.elapsed), submitted, updatedAt: Date.now(), ...extra,
    }
    await db.drafts.put(d)
    setSavedAt(d.updatedAt)
  }

  // Autosave 800 ms after the last change.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const id = window.setTimeout(() => void save(), 800)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, plan, checklist])

  const exportForTeacher = () => {
    const lines = [
      `IELTS Band 9 Academy — Writing Task ${task.task} (${task.kind})`,
      `Exported: ${new Date().toLocaleString()}`,
      '',
      'TASK',
      task.prompt,
      '',
      `ANSWER (${words} words; minimum ${task.minWords}; time used ${Math.round(timer.elapsed / 60)} min)`,
      text || '(empty)',
      '',
      'MY PLAN',
      plan || '(none)',
      '',
      'SELF-ASSESSMENT (ticked = confident)',
      ...writingCriteria.flatMap((c) => [c.name, ...c.questions.map((q) => `  [${checklist.includes(q.en) ? 'x' : ' '}] ${q.en}`)]),
      '',
      'Note: this file contains no score. Please assess it using the official public IELTS band descriptors.',
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `ielts-writing-${task.id}.txt`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const remaining = Math.max(0, task.minWords - words)
  const timeStr = savedAt ? new Date(savedAt).toLocaleTimeString(lang === 'bn' ? 'bn-BD' : 'en-GB', { hour: '2-digit', minute: '2-digit' }) : ''

  return (
    <Container className="max-w-[88rem]">
      <PageHeader
        title={`${t(task.task === 1 ? 'write.task1' : 'write.task2')}: ${t(`write.kind.${task.kind}`)}`}
        crumbs={examMode ? [{ label: t('nav.mockTests'), href: '/mock-tests' }, { label: t('write.title') }] : [{ label: t('nav.writing'), href: '/writing' }, { label: t(`write.kind.${task.kind}`) }]}
        actions={!examMode && <BookmarkButton kind="writing" refId={task.id} title={`Writing Task ${task.task}: ${task.kind}`} href={`/writing/${task.id}`} />}
      />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="flex flex-col gap-6">
          <section className="rounded-[var(--radius-panel)] border border-border bg-surface p-5">
            <p className="text-[1.05rem] font-medium" lang="en">{task.prompt}</p>
            <p className="mt-3 text-sm text-muted-foreground">{t('write.timeLimit', { n: task.minutes })} · {t('write.minWords', { n: task.minWords })}</p>
          </section>
          {task.task === 1 && <WritingStimulus task={task} />}
          {!examMode && (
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
          <section>
            <label htmlFor="plan" className="font-semibold">{t('write.plan')}</label>
            <Textarea id="plan" rows={4} value={plan} onChange={(e) => setPlan(e.target.value)} placeholder={t('write.planPlaceholder')} className="mt-2" />
          </section>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-panel)] border border-border bg-surface p-3 lg:sticky lg:top-20 lg:z-10">
            <TimerDisplay seconds={timer.remaining ?? 0} running={timer.running} onStart={timer.start} onPause={timer.pause} onReset={examMode ? undefined : timer.reset} compact />
            <div className="text-right text-sm" aria-live="polite">
              <div className="font-display text-lg font-semibold tabular-nums" data-testid="word-count">{t('write.words', { n: words })}</div>
              <div className={remaining ? 'text-muted-foreground' : 'text-success'}>{remaining ? t('write.underMin', { n: remaining }) : t('write.overMin')}</div>
            </div>
          </div>
          {timer.expired && <p className="font-medium text-danger" role="alert">{t('timer.up')}</p>}
          <label htmlFor="essay" className="sr-only">{t('write.placeholder')}</label>
          <Textarea
            id="essay"
            data-testid="essay"
            rows={18}
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              if (!timer.running && !timer.expired && !submitted) timer.start()
            }}
            placeholder={t('write.placeholder')}
            spellCheck={false}
            lang="en"
            className="min-h-[24rem] text-[1.05rem] leading-[1.8]"
          />
          {task.task === 2 && <EssayStructure text={text} />}
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" onClick={() => void save()} data-testid="save-draft"><Save /> {t('common.save')}</Button>
            {savedAt && <span className="text-sm text-muted-foreground" role="status" data-testid="saved-at">{t('write.savedAt', { time: timeStr })}</span>}
            <span className="ml-auto flex flex-wrap gap-2">
              <Button variant="ghost" onClick={exportForTeacher} title={t('write.exportHelp')}><Download /> {t('write.export')}</Button>
              {submitted ? (
                <Badge variant="success" className="h-9 px-3"><CheckCircle2 className="size-4" aria-hidden /> {t('write.done')}</Badge>
              ) : (
                <Button
                  variant="secondary"
                  disabled={words === 0}
                  onClick={async () => {
                    timer.pause()
                    setSubmitted(true)
                    await save({ submitted: true, elapsedSec: Math.round(timer.elapsed) })
                    await logActivity('writing', Math.max(5, timer.elapsed / 60))
                  }}
                >
                  <PenLine /> {t('write.markDone')}
                </Button>
              )}
            </span>
          </div>

          <Notice>{t('write.noScore')}</Notice>

          <section className="rounded-[var(--radius-panel)] border border-border bg-surface p-5">
            <h2 className="font-semibold">{t('write.checklist')}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t('write.checklistHelp')}</p>
            <div className="mt-4 flex flex-col gap-4">
              {writingCriteria.map((c) => (
                <fieldset key={c.name}>
                  <legend className="text-sm font-semibold">{c.name}{lang === 'bn' && <span lang="bn" className="font-normal text-muted-foreground"> · {c.bn}</span>}</legend>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {c.questions.map((q) => (
                      <label key={q.en} className="flex cursor-pointer items-start gap-2.5 text-[0.95rem]">
                        <input type="checkbox" className="mt-1 size-4 accent-[var(--secondary)]" checked={checklist.includes(q.en)} onChange={(e) => setChecklist(e.target.checked ? [...checklist, q.en] : checklist.filter((x) => x !== q.en))} />
                        <span lang={lang === 'bn' && q.bn ? 'bn' : 'en'}>{l(q)}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{n(checklist.length)} / {n(writingCriteria.reduce((s, c) => s + c.questions.length, 0))}</p>
          </section>

          <section className="rounded-[var(--radius-panel)] border border-border bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold">{t('write.model')}</h2>
              {task.modelAnswer && (
                <Button variant="outline" size="sm" onClick={() => setShowModel((s) => !s)} aria-expanded={showModel} disabled={examMode && !submitted}>
                  {showModel ? <EyeOff /> : <Eye />} {showModel ? t('write.modelHide') : t('write.modelReveal')}
                </Button>
              )}
            </div>
            {!task.modelAnswer ? (
              <p className="mt-2 text-sm text-muted-foreground">{t('write.noModel')}</p>
            ) : showModel ? (
              <div className="prose-body mt-3" lang="en">
                {task.modelAnswer.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
                <p className="mt-3 text-sm text-muted-foreground">{t('write.words', { n: countWords(task.modelAnswer) })}</p>
              </div>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">{t('write.modelNote')}</p>
            )}
          </section>
        </div>
      </div>
    </Container>
  )
}
