import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Download, Eye, EyeOff, Mic, Square, Trash2 } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { TimerDisplay } from '@/components/common/TimerDisplay'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/form'
import { Segmented } from '@/components/ui/segmented'
import { useI18n } from '@/i18n'
import { speakingPrompts, speakingTests } from '@/content'
import { ExamFormat } from '@/components/common/ExamFormat'
import { TestCard } from '@/features/tests/TestShared'
import type { TranslationKey } from '@/i18n'
import type { SpeakingPrompt } from '@/content/schema'
import { useRecorder } from '@/hooks/useRecorder'
import { useTimer } from '@/hooks/useTimer'
import { logActivity } from '@/lib/activity'
import { cn } from '@/lib/utils'

const PRACTISED_KEY = 'ib9.speaking.practised'
function loadPractised(): string[] {
  try { return JSON.parse(localStorage.getItem(PRACTISED_KEY) ?? '[]') as string[] } catch { return [] }
}

export function Speaking() {
  const { t } = useI18n()
  const [params, setParams] = useSearchParams()
  const initial = speakingPrompts.find((p) => p.id === params.get('prompt')) ?? speakingPrompts[0]
  const [part, setPart] = useState<'1' | '2' | '3'>(String(initial?.part ?? 1) as '1' | '2' | '3')
  const [selectedId, setSelectedId] = useState(initial?.id ?? '')
  const [practised, setPractised] = useState<string[]>(loadPractised)
  const list = speakingPrompts.filter((p) => String(p.part) === part)
  const selected = speakingPrompts.find((p) => p.id === selectedId && String(p.part) === part) ?? list[0]

  const markPractised = async (id: string) => {
    const next = [...new Set([...practised, id])]
    setPractised(next)
    try { localStorage.setItem(PRACTISED_KEY, JSON.stringify(next)) } catch { /* ignore */ }
    await logActivity('speaking', 5)
  }

  return (
    <Container>
      <PageHeader title={t('speak.title')} subtitle={t('speak.subtitle')} crumbs={[{ label: t('nav.speaking') }]} />
      <ExamFormat skill="speaking" className="mb-8" />
      <h2 className="text-2xl font-semibold">{t('tests.fullTests')}</h2>
      <p className="mt-1 mb-4 text-muted-foreground">{t('tests.fullTestsDesc')}</p>
      <ul className="mb-10 grid gap-4 md:grid-cols-2">
        {speakingTests.map((test) => (
          <TestCard key={test.id} skill="speaking" id={test.id} title={test.title} description={test.description} minutes={14} />
        ))}
      </ul>
      <h2 className="text-2xl font-semibold">{t('speak.sampleAnswers')}</h2>
      <Notice className="mt-2 mb-4">{t('speak.originalNote')}</Notice>
      <Segmented
        label={t('speak.title')}
        value={part}
        onChange={(v) => { setPart(v); setSelectedId(speakingPrompts.find((p) => String(p.part) === v)?.id ?? '') }}
        options={(['1', '2', '3'] as const).map((p) => ({ value: p, label: t(`speak.part${p}`) }))}
      />
      <p className="mt-3 text-muted-foreground">{t(`speak.part${part}Desc`)}</p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <nav aria-label={t('speak.title')}>
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {list.map((p) => (
              <li key={p.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => { setSelectedId(p.id); setParams({ prompt: p.id }, { replace: true }) }}
                  aria-current={selected?.id === p.id}
                  className={cn('flex w-full items-center gap-2 rounded-[var(--radius-control)] border px-3 py-2.5 text-left', selected?.id === p.id ? 'border-secondary bg-success-soft font-medium' : 'border-border bg-surface hover:bg-surface-2')}
                >
                  <span className="flex-1">{p.topic}</span>
                  {p.category && <Badge variant="outline">{t(`speak.cat.${p.category}` as TranslationKey)}</Badge>}
                  {practised.includes(p.id) && <CheckCircle2 className="size-4 text-success" aria-label={t('speak.practiced')} />}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        {selected && (
          <PromptPanel
            key={selected.id}
            prompt={selected}
            practised={practised.includes(selected.id)}
            onPractised={() => markPractised(selected.id)}
            onFollowUp={(id) => { setPart('3'); setSelectedId(id); setParams({ prompt: id }, { replace: true }); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          />
        )}
      </div>
    </Container>
  )
}

function PromptPanel({ prompt, practised, onPractised, onFollowUp }: { prompt: SpeakingPrompt; practised: boolean; onPractised: () => void; onFollowUp: (id: string) => void }) {
  const { t, l, lang } = useI18n()
  const rec = useRecorder()
  const [phase, setPhase] = useState<'idle' | 'prep' | 'talk' | 'done'>('idle')
  const [notes, setNotes] = useState('')
  const [showExample, setShowExample] = useState(false)
  const [openAnswers, setOpenAnswers] = useState<number[]>([])
  const [checks, setChecks] = useState<number[]>([])
  const prep = useTimer({ limitSec: 60, onExpire: () => setPhase('talk') })
  const talk = useTimer({ limitSec: 120, onExpire: () => { rec.stop(); setPhase('done') } })

  useEffect(() => {
    if (phase === 'talk' && !talk.running && !talk.expired) {
      talk.start()
      if (rec.state === 'idle') void rec.start()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  const ext = useMemo(() => (rec.mime.includes('mp4') ? 'm4a' : rec.mime.includes('ogg') ? 'ogg' : 'webm'), [rec.mime])
  const recordingUnavailable = rec.state === 'unsupported' || rec.state === 'denied' || rec.state === 'error'

  return (
    <article className="flex flex-col gap-6">
      <section className="rounded-[var(--radius-panel)] border border-border bg-surface p-6" lang="en">
        <div className="mb-3 flex items-center gap-2">
          <Badge variant="outline">Part {prompt.part}</Badge>
          {prompt.category && <Badge variant="primary">{t(`speak.cat.${prompt.category}` as TranslationKey)}</Badge>}
          <h2 className="text-xl font-semibold">{prompt.topic}</h2>
        </div>
        {prompt.cueCard ? (
          <div className="rounded-[var(--radius-control)] border-2 border-dashed border-border p-5">
            <p className="text-lg font-semibold">{prompt.cueCard.title}</p>
            <p className="mt-3 text-sm text-muted-foreground">{t('speak.youShouldSay')}</p>
            <ul className="mt-1 list-disc pl-5">
              {prompt.cueCard.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="mt-2">{prompt.cueCard.closing}</p>
          </div>
        ) : (
          <>
            <p className="mb-3 text-sm text-muted-foreground" lang={lang}>{t(prompt.part === 1 ? 'st.shortAnswer' : 'st.longAnswer')}</p>
            <ol className="flex list-decimal flex-col gap-3 pl-5 text-[1.05rem]">
              {prompt.questions.map((q, i) => {
                const answer = prompt.answers?.[i]
                const open = openAnswers.includes(i)
                return (
                  <li key={q}>
                    <span>{q}</span>
                    {answer && (
                      <>
                        <Button variant="link" size="sm" className="ml-1 h-auto p-0 align-baseline" onClick={() => setOpenAnswers(open ? openAnswers.filter((x) => x !== i) : [...openAnswers, i])} aria-expanded={open}>
                          {open ? <EyeOff /> : <Eye />} <span lang={lang}>{open ? t('st.hideSample') : t('st.showSample')}</span>
                        </Button>
                        {open && <blockquote className="mt-2 border-l-4 border-secondary pl-4 text-[0.98rem] italic">{answer}</blockquote>}
                      </>
                    )}
                  </li>
                )
              })}
            </ol>
          </>
        )}
        {prompt.followUp && (
          <Button variant="outline" size="sm" className="mt-4" onClick={() => onFollowUp(prompt.followUp as string)}>
            <span lang={lang}>{t('speak.followUp')}</span> <ArrowRight />
          </Button>
        )}
      </section>

      {prompt.part === 2 && (
        <section className="flex flex-col gap-3 rounded-[var(--radius-panel)] bg-surface-2 p-5">
          <div className="flex flex-wrap items-center gap-3">
            {phase === 'idle' && <Button onClick={() => { setPhase('prep'); prep.start() }}>{t('speak.prep')}</Button>}
            {phase === 'prep' && (
              <>
                <span className="font-medium">{t('speak.prepLeft', { t: '' })}</span>
                <TimerDisplay seconds={prep.remaining ?? 0} running={prep.running} warnBelow={10} />
                <Button variant="secondary" onClick={() => { prep.pause(); setPhase('talk') }}>{t('speak.startTalk')}</Button>
              </>
            )}
            {phase === 'talk' && (
              <>
                <span className="font-medium">{t('speak.talkLeft', { t: '' })}</span>
                <TimerDisplay seconds={talk.remaining ?? 0} running={talk.running} warnBelow={15} />
                <Button variant="outline" onClick={() => { talk.pause(); rec.stop(); setPhase('done') }}><Square /> {t('speak.stop')}</Button>
              </>
            )}
          </div>
          <label htmlFor={`notes-${prompt.id}`} className="text-sm font-semibold">{t('speak.notes')}</label>
          <Textarea id={`notes-${prompt.id}`} rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
        </section>
      )}

      <section className="rounded-[var(--radius-panel)] border border-border bg-surface p-5">
        {recordingUnavailable ? (
          <Notice tone="warning">{rec.state === 'denied' ? t('speak.micDenied') : t('speak.micUnsupported')}</Notice>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            {rec.state === 'recording' ? (
              <Button variant="danger" onClick={() => { rec.stop(); if (phase === 'talk') { talk.pause(); setPhase('done') } }}><Square /> {t('speak.stop')}</Button>
            ) : (
              <Button onClick={() => void rec.start()} disabled={rec.state === 'requesting'} data-testid="record"><Mic /> {t('speak.record')}</Button>
            )}
            {rec.state === 'recording' && <span className="flex items-center gap-2 text-danger" role="status"><span className="size-2.5 animate-pulse rounded-full bg-danger" aria-hidden />{t('speak.recording')}</span>}
          </div>
        )}
        {rec.url && (
          <div className="mt-4 flex flex-col gap-3">
            <audio controls src={rec.url} className="w-full" />
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm"><a href={rec.url} download={`ielts-speaking-${prompt.id}.${ext}`}><Download /> {t('speak.download')}</a></Button>
              <Button variant="ghost" size="sm" onClick={rec.discard}><Trash2 /> {t('speak.discard')}</Button>
            </div>
          </div>
        )}
        <p className="mt-4 text-xs text-muted-foreground">{t('speak.privacy')} {t('speak.noAssessment')}</p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section>
          <h3 className="font-semibold">{t('speak.checklist')}</h3>
          <div className="mt-2 flex flex-col gap-1.5">
            {([1, 2, 3, 4, 5] as const).map((i) => (
              <label key={i} className="flex cursor-pointer items-start gap-2.5">
                <input type="checkbox" className="mt-1 size-4 accent-[var(--secondary)]" checked={checks.includes(i)} onChange={(e) => setChecks(e.target.checked ? [...checks, i] : checks.filter((x) => x !== i))} />
                <span>{t(`speak.check${i}`)}</span>
              </label>
            ))}
          </div>
          <Button className="mt-4" variant={practised ? 'outline' : 'secondary'} onClick={onPractised} disabled={practised}>
            <CheckCircle2 /> {practised ? t('speak.practiced') : t('speak.markPracticed')}
          </Button>
        </section>
        <section>
          <h3 className="font-semibold">{t('speak.tips')}</h3>
          <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5">
            {prompt.tips.map((tip, i) => <li key={i} lang={lang === 'bn' && tip.bn ? 'bn' : 'en'}>{l(tip)}</li>)}
          </ul>
          {prompt.example && (
            <div className="mt-4">
              <Button variant="outline" size="sm" onClick={() => setShowExample((s) => !s)} aria-expanded={showExample}><Eye /> {t('speak.showExample')}</Button>
              {showExample && <blockquote className="mt-3 border-l-4 border-secondary pl-4 italic" lang="en">{prompt.example}</blockquote>}
            </div>
          )}
        </section>
      </div>
    </article>
  )
}
