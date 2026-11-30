import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Heart, RotateCw, Search, Volume2 } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { EmptyState } from '@/components/common/EmptyState'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input, Label, Select } from '@/components/ui/form'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useI18n } from '@/i18n'
import { vocabulary } from '@/content'
import { VOCAB_TOPICS } from '@/content/vocabulary'
import type { Question, VocabEntry } from '@/content/schema'
import { db } from '@/lib/db'
import { isDue, newCard, review, type CardState } from '@/lib/srs'
import { recordAttempt, logActivity } from '@/lib/activity'
import { useSpeech } from '@/hooks/useSpeech'
import { QuizRunner } from '@/features/quiz/QuizRunner'
import { cn, seededShuffle, toDateKey } from '@/lib/utils'

const LEVELS = ['beginner', 'intermediate', 'advanced', 'academic'] as const
const TOPIC_BN: Record<string, string> = {
  everyday: 'দৈনন্দিন', education: 'শিক্ষা', environment: 'পরিবেশ', technology: 'প্রযুক্তি', health: 'স্বাস্থ্য', science: 'বিজ্ঞান',
  business: 'ব্যবসা', employment: 'কর্মসংস্থান', society: 'সমাজ', government: 'সরকার', culture: 'সংস্কৃতি', transportation: 'পরিবহন',
  travel: 'ভ্রমণ', economics: 'অর্থনীতি',
}

export function Vocabulary() {
  const { t, lang } = useI18n()
  const [params] = useSearchParams()
  const focusWord = params.get('word')
  const [topic, setTopic] = useState('all')
  const [level, setLevel] = useState('all')
  const [q, setQ] = useState(() => (focusWord ? (vocabulary.find((v) => v.id === focusWord)?.word ?? '') : ''))
  const [favOnly, setFavOnly] = useState(false)
  const cards = useLiveQuery(async () => new Map((await db.cards.toArray()).map((c) => [c.id, c])), [])
  const topicLabel = (tp: string) => (lang === 'bn' ? (TOPIC_BN[tp] ?? tp) : tp.charAt(0).toUpperCase() + tp.slice(1))

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    return vocabulary.filter(
      (v) =>
        (topic === 'all' || v.topic === topic) &&
        (level === 'all' || v.level === level) &&
        (!favOnly || cards?.get(v.id)?.favorite) &&
        (!term || v.word.toLowerCase().includes(term) || v.bn.includes(term) || v.meaning.toLowerCase().includes(term)),
    )
  }, [topic, level, q, favOnly, cards])

  return (
    <Container>
      <PageHeader title={t('vocab.title')} subtitle={t('vocab.subtitle')} crumbs={[{ label: t('nav.vocabulary') }]} />
      <div className="mb-6 grid gap-3 rounded-[var(--radius-panel)] border border-border bg-surface p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]">
        <div className="relative">
          <Label htmlFor="vq" className="sr-only">{t('vocab.searchWords')}</Label>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input id="vq" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('vocab.searchWords')} className="pl-9" />
        </div>
        <Select aria-label={t('vocab.topic')} value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="all">{t('vocab.topic')}: {t('common.all')}</option>
          {VOCAB_TOPICS.map((tp) => <option key={tp} value={tp}>{topicLabel(tp)}</option>)}
        </Select>
        <Select aria-label={t('vocab.level')} value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="all">{t('vocab.level')}: {t('common.all')}</option>
          {LEVELS.map((lv) => <option key={lv} value={lv}>{t(`vocab.level.${lv}`)}</option>)}
        </Select>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={favOnly} onChange={(e) => setFavOnly(e.target.checked)} className="size-4 accent-[var(--secondary)]" />
          {t('vocab.onlyFavorites')}
        </label>
      </div>

      <Tabs defaultValue="browse">
        <TabsList>
          <TabsTrigger value="browse">{t('vocab.browse')} ({filtered.length})</TabsTrigger>
          <TabsTrigger value="cards">{t('vocab.flashcards')}</TabsTrigger>
          <TabsTrigger value="quiz">{t('vocab.quiz')}</TabsTrigger>
        </TabsList>
        <TabsContent value="browse" className="mt-6">
          <WordList words={filtered} cards={cards} focusId={focusWord} topicLabel={topicLabel} />
        </TabsContent>
        <TabsContent value="cards" className="mt-6">
          <Flashcards words={filtered} cards={cards} />
        </TabsContent>
        <TabsContent value="quiz" className="mt-6">
          <VocabQuiz words={filtered} />
        </TabsContent>
      </Tabs>
    </Container>
  )
}

async function toggleFavorite(id: string, current?: CardState) {
  const c = current ?? newCard(id)
  await db.cards.put({ ...c, favorite: !c.favorite, updatedAt: Date.now() })
}

function WordList({ words, cards, focusId, topicLabel }: { words: VocabEntry[]; cards?: Map<string, CardState>; focusId: string | null; topicLabel: (t: string) => string }) {
  const { t } = useI18n()
  const speech = useSpeech()
  if (!words.length) return <EmptyState icon={Search} title={t('res.none')} />
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {words.map((v) => {
        const c = cards?.get(v.id)
        return (
          <li key={v.id} id={v.id} className={cn('rounded-[var(--radius-panel)] border bg-surface p-5', focusId === v.id ? 'border-accent ring-2 ring-accent/40' : 'border-border')}>
            <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-semibold">{v.word} <span className="text-sm font-normal text-muted-foreground italic">{v.pos}</span></h3>
                <p lang="bn" className="text-lg">{v.bn}</p>
              </div>
              {speech.supported && (
                <Button variant="ghost" size="icon" onClick={() => speech.speakWord(v.word)} aria-label={`${t('vocab.listen')}: ${v.word}`}><Volume2 /></Button>
              )}
              <Button variant="ghost" size="icon" onClick={() => toggleFavorite(v.id, c)} aria-pressed={!!c?.favorite} aria-label={`${t('vocab.favorite')}: ${v.word}`}>
                <Heart className={c?.favorite ? 'fill-danger text-danger' : ''} />
              </Button>
            </div>
            <p className="mt-2 text-muted-foreground">{v.meaning}</p>
            <p className="mt-2 border-l-2 border-secondary pl-3 italic">{v.example}</p>
            <dl className="mt-3 grid gap-1 text-sm">
              {v.collocations && <div><dt className="inline font-medium">{t('vocab.collocations')}: </dt><dd className="inline text-muted-foreground">{v.collocations.join(', ')}</dd></div>}
              {v.synonyms && <div><dt className="inline font-medium">{t('vocab.synonyms')}: </dt><dd className="inline text-muted-foreground">{v.synonyms.join(', ')}</dd></div>}
              {v.forms && <div><dt className="inline font-medium">{t('vocab.forms')}: </dt><dd className="inline text-muted-foreground">{v.forms.join(', ')}</dd></div>}
            </dl>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Badge variant="outline">{topicLabel(v.topic)}</Badge>
              <Badge variant="outline">{t(`vocab.level.${v.level}`)}</Badge>
              {c && c.status !== 'new' && <Badge variant={c.status === 'known' ? 'success' : c.status === 'difficult' ? 'danger' : 'warning'}>{t(`vocab.status.${c.status}`)}</Badge>}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Flashcards({ words, cards }: { words: VocabEntry[]; cards?: Map<string, CardState> }) {
  const { t } = useI18n()
  const speech = useSpeech()
  const [flipped, setFlipped] = useState(false)
  const reviews = useRef(0)
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 30_000)
    return () => window.clearInterval(id)
  }, [])
  const due = words.filter((w) => isDue(cards?.get(w.id), now)).sort((a, b) => (cards?.get(a.id)?.due ?? 0) - (cards?.get(b.id)?.due ?? 0))
  const current = due[0]

  const grade = async (g: 'known' | 'learning' | 'difficult') => {
    if (!current) return
    const state = cards?.get(current.id) ?? newCard(current.id)
    const updated = review(state, g)
    await db.cards.put(updated)
    setNow(updated.updatedAt)
    setFlipped(false)
    reviews.current++
    if (reviews.current % 4 === 0) await logActivity('vocab', 2)
  }

  if (!cards) return null
  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-3 flex items-center justify-between text-sm text-muted-foreground">
        <span aria-live="polite">{t('vocab.due', { n: due.length })}</span>
      </div>
      {!current ? (
        <EmptyState icon={RotateCw} title={t('vocab.allDone')} />
      ) : (
        <div>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="flex min-h-64 w-full flex-col items-center justify-center rounded-[22px] border border-border bg-surface p-8 text-center shadow-sm transition-colors hover:bg-surface-2"
            aria-label={flipped ? t('vocab.flipBack') : t('vocab.flip')}
            data-testid="flashcard"
          >
            {!flipped ? (
              <>
                <span className="font-display text-4xl font-bold">{current.word}</span>
                <span className="mt-2 text-muted-foreground italic">{current.pos}</span>
                <span className="mt-6 text-sm text-muted-foreground">{t('vocab.flip')}</span>
              </>
            ) : (
              <>
                <span lang="bn" className="text-2xl font-semibold">{current.bn}</span>
                <span className="mt-2 text-muted-foreground">{current.meaning}</span>
                <span className="mt-4 italic">{current.example}</span>
              </>
            )}
          </button>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {speech.supported && <Button variant="ghost" onClick={() => speech.speakWord(current.word)}><Volume2 /> {t('vocab.listen')}</Button>}
            <Button variant="ghost" onClick={() => toggleFavorite(current.id, cards.get(current.id))} aria-pressed={!!cards.get(current.id)?.favorite}>
              <Heart className={cards.get(current.id)?.favorite ? 'fill-danger text-danger' : ''} /> {t('vocab.favorite')}
            </Button>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <Button variant="outline" className="border-danger/50" onClick={() => grade('difficult')}>{t('vocab.difficult')}</Button>
            <Button variant="outline" onClick={() => grade('learning')}>{t('vocab.learning')}</Button>
            <Button variant="secondary" onClick={() => grade('known')}>{t('vocab.known')}</Button>
          </div>
        </div>
      )}
      <Notice className="mt-6">{t('vocab.srsNote')}</Notice>
    </div>
  )
}

function VocabQuiz({ words }: { words: VocabEntry[] }) {
  const { t } = useI18n()
  const [run, setRun] = useState(0)
  const questions = useMemo<Question[]>(() => {
    if (words.length < 4 || run === 0) return []
    const seed = `${toDateKey()}-${run}`
    return seededShuffle(words, seed).slice(0, 10).map((w, i) => {
      const distractors = seededShuffle(vocabulary.filter((v) => v.id !== w.id && v.meaning !== w.meaning), `${seed}-${w.id}`).slice(0, 3).map((v) => v.meaning)
      const options = seededShuffle([w.meaning, ...distractors], `${seed}-o-${i}`)
      return {
        id: `vq-${w.id}`,
        type: 'mcq',
        prompt: `“${w.word}” (${w.pos}) means…`,
        options,
        answer: options.indexOf(w.meaning),
        explanation: { en: `${w.word}: ${w.meaning}. Example: ${w.example}`, bn: `${w.word}: ${w.bn}। উদাহরণ: ${w.example}` },
      } satisfies Question
    })
  }, [words, run])

  if (words.length < 4) return <Notice>{t('vocab.quizNeedMore')}</Notice>
  if (!questions.length)
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-muted-foreground">{t('vocab.quizIntro')}</p>
        <Button onClick={() => setRun(1)}>{t('vocab.quizStart')}</Button>
      </div>
    )
  return (
    <div className="max-w-3xl">
      <QuizRunner
        key={run}
        groups={[{ questions }]}
        allowRetry={false}
        savedNote={t('quiz.savedNote')}
        onScored={(score) => recordAttempt({ kind: 'vocab', refId: 'vocab-quiz', title: 'Vocabulary quiz', mode: 'practice', questions, score }).then(() => undefined)}
        footer={<Button variant="outline" onClick={() => setRun((r) => r + 1)}><RotateCw /> {t('quiz.retry')}</Button>}
      />
    </div>
  )
}
