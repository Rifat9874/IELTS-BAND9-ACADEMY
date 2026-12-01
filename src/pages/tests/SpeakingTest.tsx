import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Download, Eye, EyeOff, Mic, RotateCcw, Square, Volume2 } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { ExamFormat } from '@/components/common/ExamFormat'
import { TimerDisplay } from '@/components/common/TimerDisplay'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/form'
import { Progress } from '@/components/ui/progress'
import { useI18n, type TranslationKey } from '@/i18n'
import { getSpeaking, getSpeakingTest } from '@/content'
import { speakingAssessment } from '@/content/examFormat'
import type { SpeakingPrompt, SpeakingTest } from '@/content/schema'
import { AssessmentCriteria, ModeBadge, ModeChooser, useTestMode, type TestMode } from '@/features/tests/TestShared'
import { useRecorder } from '@/hooks/useRecorder'
import { useSpeech } from '@/hooks/useSpeech'
import { useTimer } from '@/hooks/useTimer'
import { useRecentView } from '@/hooks/useRecentView'
import { logActivity } from '@/lib/activity'
import { NotFound } from '../StaticPages'

type Step =
  | { kind: 'q'; part: 1 | 3; question: string; answer?: string; intro?: string; index: number; count: number }
  | { kind: 'cue'; prompt: SpeakingPrompt }
  | { kind: 'done' }

/** Suggested answer length per question, in seconds. */
const ANSWER_SEC = { 1: 30, 3: 60 } as const

export function SpeakingTestPage() {
  const { id = '' } = useParams()
  const { t } = useI18n()
  const test = getSpeakingTest(id)
  const [mode, setMode] = useTestMode()
  useRecentView(`/speaking/test/${id}`, test?.title)
  if (!test || !getSpeaking(test.part2)?.cueCard || !getSpeaking(test.part3)) return <NotFound message={t('tests.notFound')} />
  return (
    <Container className="max-w-4xl">
      <PageHeader
        title={test.title}
        docTitle={test.title}
        crumbs={[{ label: t('nav.speaking'), href: '/speaking' }, { label: test.title }]}
        actions={mode && <ModeBadge mode={mode} onSwitch={() => setMode(null)} />}
      />
      {!mode ? (
        <ModeChooser skill="speaking" onChoose={setMode}>
          <ExamFormat skill="speaking" />
        </ModeChooser>
      ) : (
        <Runner key={mode} test={test} mode={mode} />
      )}
    </Container>
  )
}

function buildSteps(test: SpeakingTest, part1Intro: string, part3Intro: (topic: string) => string): Step[] {
  const p1 = test.part1.flatMap(({ id, count }) => {
    const topic = getSpeaking(id) as SpeakingPrompt
    return topic.questions.slice(0, count).map((q, i) => ({ question: q, answer: topic.answers?.[i] }))
  })
  const cue = getSpeaking(test.part2) as SpeakingPrompt
  const p3 = getSpeaking(test.part3) as SpeakingPrompt
  const cueTopic = (cue.cueCard?.title ?? cue.topic).replace(/^Describe\s+/i, '').replace(/\.$/, '')
  return [
    ...p1.map((q, i): Step => ({ kind: 'q', part: 1, ...q, intro: i === 0 ? part1Intro : undefined, index: i, count: p1.length })),
    { kind: 'cue', prompt: cue },
    ...p3.questions.map((q, i): Step => ({ kind: 'q', part: 3, question: q, answer: p3.answers?.[i], intro: i === 0 ? part3Intro(cueTopic) : undefined, index: i, count: p3.questions.length })),
    { kind: 'done' },
  ]
}

function Runner({ test, mode }: { test: SpeakingTest; mode: TestMode }) {
  const { t } = useI18n()
  const exam = mode === 'exam'
  const rec = useRecorder()
  const speech = useSpeech()
  const [started, setStarted] = useState(false)
  const [recordWhole, setRecordWhole] = useState(rec.state !== 'unsupported')
  const [stepIndex, setStepIndex] = useState(0)
  const startedAt = useRef(0)
  // Examiner lines are spoken in English (the real test is in English), so they are built here, not translated.
  const steps = useMemo(
    () => buildSteps(test, "Good afternoon. In this first part, I'd like to ask you some questions about yourself.", (topic) => `We've been talking about ${topic}. Now I'd like to ask you some more general questions related to this.`),
    [test],
  )
  const step = steps[stepIndex] as Step

  // Steps can advance from a click or from an exam timer; `from` makes sure one step only advances once.
  const next = (from: number) => {
    speech.stop()
    setStepIndex((i) => (i === from ? Math.min(i + 1, steps.length - 1) : i))
  }

  useEffect(() => {
    if (step.kind !== 'done' || !started) return
    rec.stop()
    speech.play([{ text: 'Thank you. That is the end of the speaking test.', voice: 'a' }])
    void logActivity('speaking', Math.max(5, (Date.now() - startedAt.current) / 60000))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step.kind, started])

  if (!started) {
    return (
      <div className="flex flex-col gap-4">
        <Notice>{t('st.intro')}</Notice>
        {!speech.supported && <Notice tone="warning">{t('listen.unsupported')}</Notice>}
        {rec.state !== 'unsupported' && (
          <label className="flex cursor-pointer items-center gap-2.5">
            <input type="checkbox" className="size-4 accent-[var(--secondary)]" checked={recordWhole} onChange={(e) => setRecordWhole(e.target.checked)} />
            <span>{t('st.recordWhole')}</span>
          </label>
        )}
        <Button
          size="lg"
          className="self-start"
          data-testid="speaking-begin"
          onClick={() => {
            startedAt.current = Date.now()
            setStarted(true)
            if (recordWhole) void rec.start()
          }}
        >
          <Mic /> {t('st.begin')}
        </Button>
        <AssessmentCriteria title={t('st.criteria')} criteria={speakingAssessment} />
      </div>
    )
  }

  const progress = (stepIndex / (steps.length - 1)) * 100
  const partLabel = step.kind === 'cue' ? 'speak.part2' : step.kind === 'q' ? `speak.part${step.part}` : null

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {partLabel && <Badge variant="primary">{t(partLabel as TranslationKey)}</Badge>}
          {rec.state === 'recording' && (
            <span className="flex items-center gap-2 text-sm text-danger" role="status"><span className="size-2.5 animate-pulse rounded-full bg-danger" aria-hidden />{t('speak.recording')}</span>
          )}
        </div>
        <Progress value={progress} label={`${Math.round(progress)}%`} />
      </div>

      {step.kind === 'q' && <QuestionStep key={stepIndex} step={step} exam={exam} speech={speech} onNext={() => next(stepIndex)} isLastOfPart={steps[stepIndex + 1]?.kind !== 'q'} nextKind={steps[stepIndex + 1]?.kind} />}
      {step.kind === 'cue' && <CueStep key={stepIndex} prompt={step.prompt} exam={exam} speech={speech} onNext={() => next(stepIndex)} />}
      {step.kind === 'done' && (
        <section className="flex flex-col gap-4">
          <div className="rounded-[var(--radius-panel)] border border-border bg-surface p-6">
            <h2 className="text-2xl font-semibold">{t('st.done')}</h2>
            <p className="mt-2 text-muted-foreground">{t('st.doneBody')}</p>
            {rec.url && (
              <div className="mt-4 flex flex-col gap-3">
                <h3 className="font-semibold">{t('st.yourRecording')}</h3>
                <audio controls src={rec.url} className="w-full" />
                <div className="flex flex-wrap gap-2">
                  <Button asChild variant="outline" size="sm">
                    <a href={rec.url} download={`ielts-${test.id}.${rec.mime.includes('mp4') ? 'm4a' : rec.mime.includes('ogg') ? 'ogg' : 'webm'}`}><Download /> {t('speak.download')}</a>
                  </Button>
                </div>
              </div>
            )}
            <p className="mt-4 text-xs text-muted-foreground">{t('speak.privacy')} {t('speak.noAssessment')}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => { rec.discard(); setStepIndex(0); setStarted(false) }}><RotateCcw /> {t('quiz.retry')}</Button>
              <Button asChild variant="ghost"><Link to="/speaking">{t('tests.backToList')}</Link></Button>
            </div>
          </div>
          <AssessmentCriteria title={t('st.criteria')} criteria={speakingAssessment} />
        </section>
      )}
    </div>
  )
}

type Speech = ReturnType<typeof useSpeech>

function QuestionStep({ step, exam, speech, onNext, isLastOfPart, nextKind }: {
  step: Extract<Step, { kind: 'q' }>; exam: boolean; speech: Speech; onNext: () => void; isLastOfPart: boolean; nextKind?: Step['kind']
}) {
  const { t, n } = useI18n()
  const [showSample, setShowSample] = useState(false)
  const limit = ANSWER_SEC[step.part]
  // Exam mode: like a real examiner, move on when the answer time is over.
  const timer = useTimer({ limitSec: limit, onExpire: () => { if (exam) window.setTimeout(onNext, 800) } })

  const ask = (withIntro: boolean) => {
    const lines = [...(withIntro && step.intro ? [{ text: step.intro, voice: 'a' as const }] : []), { text: step.question, voice: 'a' as const }]
    speech.play(lines, 0.95, () => timer.start())
  }

  useEffect(() => {
    if (speech.supported) ask(true)
    else timer.start()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const nextLabel = !isLastOfPart ? t('st.next') : nextKind === 'cue' ? t('st.toPart2') : t('st.finish')

  return (
    <section className="flex flex-col gap-4">
      <div className="rounded-[var(--radius-panel)] border border-border bg-surface p-6">
        <p className="text-sm text-muted-foreground">{t('st.questionN', { a: step.index + 1, b: step.count })}</p>
        <p className="mt-2 text-2xl font-semibold" lang="en" data-testid="speaking-question">{step.question}</p>
        <p className="mt-3 text-sm text-muted-foreground">{t(step.part === 1 ? 'st.shortAnswer' : 'st.longAnswer')}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted-foreground">{t('st.answerTime')} ({n(limit)}s)</span>
          <TimerDisplay seconds={timer.remaining ?? 0} running={timer.running} warnBelow={10} />
          {speech.supported && <Button variant="ghost" size="sm" onClick={() => { timer.reset(); ask(false) }}><Volume2 /> {t('st.repeat')}</Button>}
          <Button className="ml-auto" onClick={onNext} data-testid="speaking-next">{nextLabel} <ArrowRight /></Button>
        </div>
      </div>
      {!exam && step.answer && (
        <div>
          <Button variant="outline" size="sm" onClick={() => setShowSample((s) => !s)} aria-expanded={showSample}>
            {showSample ? <EyeOff /> : <Eye />} {showSample ? t('st.hideSample') : t('st.showSample')}
          </Button>
          {showSample && <blockquote className="mt-3 border-l-4 border-secondary pl-4 italic" lang="en">{step.answer}</blockquote>}
        </div>
      )}
    </section>
  )
}

function CueStep({ prompt, exam, speech, onNext }: { prompt: SpeakingPrompt; exam: boolean; speech: Speech; onNext: () => void }) {
  const { t, l, lang } = useI18n()
  const [phase, setPhase] = useState<'intro' | 'prep' | 'talk' | 'done'>('intro')
  const [notes, setNotes] = useState('')
  const [showSample, setShowSample] = useState(false)
  const prep = useTimer({ limitSec: 60, onExpire: () => startTalk() })
  const talk = useTimer({
    limitSec: 120,
    onExpire: () => {
      setPhase('done')
      speech.play([{ text: 'Thank you.', voice: 'a' }])
      if (exam) window.setTimeout(onNext, 2500)
    },
  })

  function startTalk() {
    prep.pause()
    setPhase('talk')
    speech.play([{ text: 'All right. Remember, you have one to two minutes for this. Please start speaking now.', voice: 'a' }], 0.95, () => talk.start())
  }

  useEffect(() => {
    const begin = () => { setPhase('prep'); prep.start() }
    if (speech.supported) {
      speech.play([{ text: "Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. You have one minute to think about what you are going to say. You can make some notes if you wish.", voice: 'a' }], 0.95, begin)
    } else begin()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const card = prompt.cueCard
  return (
    <section className="flex flex-col gap-4">
      <div className="rounded-[var(--radius-panel)] border-2 border-dashed border-secondary/60 bg-surface p-6" lang="en">
        {prompt.category && <Badge variant="outline" className="mb-2">{t(`speak.cat.${prompt.category}` as TranslationKey)}</Badge>}
        <p className="text-xl font-semibold" data-testid="cue-card">{card?.title}</p>
        <p className="mt-3 text-sm text-muted-foreground">{t('speak.youShouldSay')}</p>
        <ul className="mt-1 list-disc pl-5">{card?.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="mt-2">{card?.closing}</p>
      </div>
      <div className="flex flex-col gap-3 rounded-[var(--radius-panel)] bg-surface-2 p-5">
        <div className="flex flex-wrap items-center gap-3">
          {phase === 'prep' && (
            <>
              <span className="font-medium">{t('speak.prepLeft', { t: '' })}</span>
              <TimerDisplay seconds={prep.remaining ?? 0} running={prep.running} warnBelow={10} />
              <Button variant="secondary" onClick={startTalk}>{t('speak.startTalk')}</Button>
            </>
          )}
          {phase === 'talk' && (
            <>
              <span className="font-medium">{t('speak.talkLeft', { t: '' })}</span>
              <TimerDisplay seconds={talk.remaining ?? 0} running={talk.running} warnBelow={15} />
              <Button variant="outline" onClick={() => { talk.pause(); setPhase('done') }}><Square /> {t('speak.stop')}</Button>
            </>
          )}
          {phase === 'done' && <Button onClick={onNext} data-testid="speaking-next">{t('st.toPart3')} <ArrowRight /></Button>}
        </div>
        <label htmlFor="cue-notes" className="text-sm font-semibold">{t('speak.notes')}</label>
        <Textarea id="cue-notes" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} lang="en" />
      </div>
      {!exam && (
        <div className="flex flex-col gap-3">
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm">
            {prompt.tips.map((tip, i) => <li key={i} lang={lang === 'bn' && tip.bn ? 'bn' : 'en'}>{l(tip)}</li>)}
          </ul>
          {prompt.example && (
            <div>
              <Button variant="outline" size="sm" onClick={() => setShowSample((s) => !s)} aria-expanded={showSample}>
                {showSample ? <EyeOff /> : <Eye />} {showSample ? t('st.hideSample') : t('st.showSample')}
              </Button>
              {showSample && <blockquote className="mt-3 border-l-4 border-secondary pl-4 italic" lang="en">{prompt.example}</blockquote>}
            </div>
          )}
        </div>
      )}
    </section>
  )
}
