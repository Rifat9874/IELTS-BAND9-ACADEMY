import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Pause, Play, Square, Volume2 } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { ExamFormat } from '@/components/common/ExamFormat'
import { TimerDisplay } from '@/components/common/TimerDisplay'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/form'
import { Progress } from '@/components/ui/progress'
import { Segmented } from '@/components/ui/segmented'
import { useI18n } from '@/i18n'
import { allQuestionsOf, getListening, getListeningTest } from '@/content'
import type { ListeningExercise, ListeningTest } from '@/content/schema'
import { QuizRunner } from '@/features/quiz/QuizRunner'
import { BandEstimate, ModeBadge, ModeChooser, useTestMode, type TestMode } from '@/features/tests/TestShared'
import { useSpeech, type SpeechLine } from '@/hooks/useSpeech'
import { useTimer } from '@/hooks/useTimer'
import { useRecentView } from '@/hooks/useRecentView'
import { recordAttempt } from '@/lib/activity'
import { cn } from '@/lib/utils'
import { NotFound } from '../StaticPages'

const READING_TIME_MS = 30_000
const CHECK_TIME_SEC = 120

export function ListeningTestPage() {
  const { id = '' } = useParams()
  const { t } = useI18n()
  const test = getListeningTest(id)
  const [mode, setMode] = useTestMode()
  useRecentView(`/listening/test/${id}`, test?.title)
  const parts = useMemo(() => (test?.parts ?? []).map((p) => getListening(p)).filter((p): p is ListeningExercise => !!p), [test])
  if (!test || parts.length !== 4) return <NotFound message={t('tests.notFound')} />

  return (
    <Container className="max-w-[90rem]">
      <PageHeader
        title={test.title}
        docTitle={test.title}
        crumbs={[{ label: t('nav.listening'), href: '/listening' }, { label: test.title }]}
        actions={mode && <ModeBadge mode={mode} onSwitch={() => setMode(null)} />}
      />
      {!mode ? (
        <ModeChooser skill="listening" onChoose={setMode}>
          <ExamFormat skill="listening" />
        </ModeChooser>
      ) : (
        <Runner key={mode} test={test} parts={parts} mode={mode} />
      )}
    </Container>
  )
}

function questionRange(parts: ListeningExercise[], index: number): [number, number] {
  const before = parts.slice(0, index).reduce((s, p) => s + allQuestionsOf(p.groups).length, 0)
  return [before + 1, before + allQuestionsOf((parts[index] as ListeningExercise).groups).length]
}

function Runner({ test, parts, mode }: { test: ListeningTest; parts: ListeningExercise[]; mode: TestMode }) {
  const { t, n } = useI18n()
  const speech = useSpeech()
  const exam = mode === 'exam'
  const [active, setActive] = useState(1)
  const [multiplier, setMultiplier] = useState(1)
  const [played, setPlayed] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [showTranscript, setShowTranscript] = useState(false)
  const [signal, setSignal] = useState(0)
  const startedAt = useRef<number | null>(null)
  const check = useTimer({ limitSec: CHECK_TIME_SEC, onExpire: () => setSignal((s) => s + 1) })

  const groups = useMemo(() => parts.flatMap((p) => p.groups.map((g) => ({ ...g, section: p.part }))), [parts])
  const questions = useMemo(() => groups.flatMap((g) => g.questions), [groups])

  // Exam: the whole test as one continuous recording, with reading time before each part.
  const examPlan = useMemo(() => {
    const lines: SpeechLine[] = []
    const partOfLine: number[] = []
    parts.forEach((p, i) => {
      const [a, b] = questionRange(parts, i)
      // Spoken in English regardless of interface language (the real test is in English).
      const intro = `Part ${p.part}. ${p.context.en.split('. ')[0]}. You now have thirty seconds to look at questions ${a} to ${b}.`
      lines.push({ text: intro, voice: 'a', rate: 0.95, pauseAfterMs: READING_TIME_MS })
      partOfLine.push(p.part)
      p.script.forEach((s, j) => {
        lines.push({ text: s.text, voice: s.voice, rate: p.rate ?? 1, pauseAfterMs: j === p.script.length - 1 ? 2000 : 350 })
        partOfLine.push(p.part)
      })
    })
    lines.push({ text: 'That is the end of the listening test. You now have two minutes to check your answers.', voice: 'a', rate: 0.95 })
    partOfLine.push(4)
    return { lines, partOfLine }
  }, [parts])

  const current = parts[active - 1] as ListeningExercise
  const playingPart = exam && speech.lineIndex >= 0 ? (examPlan.partOfLine[speech.lineIndex] ?? active) : active
  const inReadingTime = exam && speech.lineIndex >= 0 && examPlan.lines[speech.lineIndex]?.pauseAfterMs === READING_TIME_MS

  // In exam mode the question view follows the recording.
  useEffect(() => {
    if (exam && speech.status === 'playing' && playingPart !== active) setActive(playingPart)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playingPart, exam, speech.status])

  const startExam = () => {
    setPlayed(true)
    startedAt.current = Date.now()
    speech.play(examPlan.lines, 1, () => check.start())
  }
  const playPart = () => {
    startedAt.current ??= Date.now()
    speech.play(current.script.map((s) => ({ text: s.text, voice: s.voice, rate: current.rate ?? 1 })), multiplier)
  }
  const switchPart = (p: number) => {
    if (!exam && (speech.status === 'playing' || speech.status === 'paused')) speech.stop()
    setActive(p)
  }

  const busy = speech.status === 'playing' || speech.status === 'paused'
  const transcriptVisible = submitted || (!exam && showTranscript) || !speech.supported
  const [qa, qb] = questionRange(parts, active - 1)
  const progressLines = exam ? examPlan.lines.length : current.script.length

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="flex flex-col gap-4 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:self-start lg:overflow-y-auto">
        <div className="rounded-[var(--radius-panel)] border border-border bg-surface p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Volume2 className="size-4" aria-hidden /> {t('listen.synthNote')}
          </div>
          <Notice className="mt-3">{t('lt.speedNote')} {t('lt.paraphraseTip')}</Notice>
          {!speech.supported ? (
            <Notice tone="warning" className="mt-3"><strong>{t('listen.unsupported')}</strong> {t('listen.unsupportedBody')}</Notice>
          ) : exam ? (
            <div className="mt-4 flex flex-col gap-3">
              {!played && <Notice>{t('listen.playsOnce')}</Notice>}
              {!played && <Button onClick={startExam} data-testid="listen-play"><Play /> {t('lt.playAll')}</Button>}
              {speech.status === 'playing' && (
                <p className="font-semibold" role="status">
                  {inReadingTime ? t('lt.readingTime', { a: questionRange(parts, playingPart - 1)[0], b: questionRange(parts, playingPart - 1)[1] }) : t('lt.nowPlaying', { n: playingPart })}
                </p>
              )}
              {played && speech.status === 'ended' && !submitted && (
                <div className="flex flex-wrap items-center gap-3" role="status">
                  <span>{t('lt.checkTime')}</span>
                  <TimerDisplay seconds={check.remaining ?? 0} running={check.running} warnBelow={30} />
                </div>
              )}
            </div>
          ) : (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {speech.status === 'playing' ? (
                <Button onClick={speech.pause} variant="secondary"><Pause /> {t('listen.pause')}</Button>
              ) : speech.status === 'paused' ? (
                <Button onClick={speech.resume} variant="secondary"><Play /> {t('listen.resume')}</Button>
              ) : (
                <Button onClick={playPart} data-testid="listen-play"><Play /> {t('lt.playPart', { n: active })}</Button>
              )}
              {busy && <Button variant="outline" onClick={speech.stop}><Square /> {t('listen.stop')}</Button>}
              <label className="ml-auto flex items-center gap-2 text-sm">
                {t('lt.speedAdjust')}
                <Select value={multiplier} onChange={(e) => setMultiplier(Number(e.target.value))} className="h-9 w-24" disabled={busy}>
                  {[0.8, 0.9, 1, 1.1, 1.2].map((r) => <option key={r} value={r}>{n(r)}×</option>)}
                </Select>
              </label>
              <p className="w-full text-xs text-muted-foreground">{t('lt.partSpeed', { r: n(Number(((current.rate ?? 1) * multiplier).toFixed(2))) })}</p>
            </div>
          )}
          {speech.lineIndex >= 0 && (
            <div className="mt-4">
              <Progress value={((speech.lineIndex + 1) / progressLines) * 100} label={t('listen.line', { a: speech.lineIndex + 1, b: progressLines })} />
            </div>
          )}
        </div>

        <div className="rounded-[var(--radius-panel)] border border-border bg-surface p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-semibold">{t('listen.transcript')} · {t('tests.part', { n: active })}</h2>
            {!exam && speech.supported && !submitted && (
              <Button variant="ghost" size="sm" onClick={() => setShowTranscript((s) => !s)} aria-expanded={showTranscript}>
                {showTranscript ? t('listen.hideTranscript') : t('listen.showTranscript')}
              </Button>
            )}
          </div>
          {transcriptVisible ? (
            <ol className="mt-3 flex flex-col gap-2 text-[0.95rem]" data-testid="transcript" lang="en">
              {current.script.map((s, i) => (
                <li key={i} className={cn('rounded-[8px] px-2 py-1', !exam && speech.lineIndex === i && 'bg-warning-soft')}>
                  <span className="font-semibold">{s.speaker}: </span>{s.text}
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">{exam ? t('listen.transcriptLocked') : ''}</p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Segmented
            label={t('nav.listening')}
            value={String(active)}
            onChange={(v) => switchPart(Number(v))}
            options={parts.map((p) => ({ value: String(p.part), label: t('tests.part', { n: p.part }) }))}
          />
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            {current.format && <Badge variant="outline">{t(`lt.format.${current.format}`)}</Badge>}
            <span>{t('tests.part', { n: active })}: {n(qa)}–{n(qb)}</span>
          </div>
        </div>
        <QuizRunner
          groups={groups}
          section={active}
          onSectionChange={switchPart}
          showNavigator
          showHints={!exam}
          allowRetry={!exam}
          autosaveKey={`listening-test-${test.id}-${mode}`}
          submitSignal={signal}
          savedNote={speech.supported ? t('quiz.savedNote') : undefined}
          renderResult={(score) => <BandEstimate score={score} skill="listening" />}
          onSubmittedChange={(s) => {
            setSubmitted(s)
            if (s) {
              speech.stop()
              check.pause()
            }
          }}
          onScored={async (score) => {
            if (!speech.supported) return
            const durationSec = startedAt.current ? Math.round((Date.now() - startedAt.current) / 1000) : undefined
            await recordAttempt({ kind: 'listening', refId: test.id, title: test.title, mode, questions, score, durationSec })
          }}
          footer={<Button asChild variant="outline"><Link to="/listening">{t('tests.backToList')}</Link></Button>}
        />
      </div>
    </div>
  )
}
