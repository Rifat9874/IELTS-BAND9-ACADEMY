import { describe, expect, it } from 'vitest'
import {
  CourseSchema, LessonSchema, ListeningSchema, MockTestSchema, QuestionSchema, ReadingSchema, ResourceSchema,
  SpeakingPromptSchema, VocabSchema, WritingTaskSchema, ListeningTestSchema, ReadingTestSchema, WritingTestSchema, SpeakingTestSchema, type Question,
} from '@/content/schema'
import {
  courses, getLesson, getListening, getReading, getWriting, lessons, listeningExercises, mockTests,
  readingPassages, resources, speakingPrompts, vocabulary, writingTasks, allQuestionsOf,
  listeningTests, readingTests, writingTests, speakingTests, getSpeaking,
} from '@/content'
import { diagnosticQuestions } from '@/content/diagnostic'
import { demoQuestions } from '@/content/demo'
import { grammarTopics } from '@/content/grammarTopics'
import { stages } from '@/content/stages'
import { scoreQuestion } from '@/lib/scoring'
import { countWords } from '@/lib/utils'

const allQuestions: Question[] = [
  ...lessons.flatMap((l) => l.exercises),
  ...readingPassages.flatMap((r) => allQuestionsOf(r.groups)),
  ...listeningExercises.flatMap((l) => allQuestionsOf(l.groups)),
  ...diagnosticQuestions,
  ...demoQuestions,
]

/** Build the answer a perfect learner would give, then check the scorer accepts it. */
function perfectAnswer(q: Question) {
  switch (q.type) {
    case 'mcq': return q.answer
    case 'tf': return q.answer
    case 'tfng': case 'ynng': case 'pick': return q.answer
    case 'fill': case 'short': case 'correction': return q.answers[0]
    case 'matching': return q.pairs.map((p) => p.right)
    case 'ordering': return [...q.items]
  }
}

describe('content library', () => {
  it('meets the first-milestone minimums', () => {
    expect(lessons.filter((l) => l.stage === 0).length).toBeGreaterThanOrEqual(8)
    expect(vocabulary.length).toBeGreaterThanOrEqual(40)
    expect(allQuestions.length).toBeGreaterThanOrEqual(30)
    expect(readingPassages.length).toBeGreaterThanOrEqual(2)
    expect(listeningExercises.length).toBeGreaterThanOrEqual(1)
    expect(writingTasks.length).toBeGreaterThanOrEqual(4)
    expect(speakingPrompts.length).toBeGreaterThanOrEqual(8)
  })

  it('validates every item against its schema', () => {
    lessons.forEach((l) => expect(() => LessonSchema.parse(l), l.id).not.toThrow())
    courses.forEach((c) => expect(() => CourseSchema.parse(c)).not.toThrow())
    vocabulary.forEach((v) => expect(() => VocabSchema.parse(v), v.id).not.toThrow())
    readingPassages.forEach((r) => expect(() => ReadingSchema.parse(r)).not.toThrow())
    listeningExercises.forEach((r) => expect(() => ListeningSchema.parse(r)).not.toThrow())
    writingTasks.forEach((w) => expect(() => WritingTaskSchema.parse(w), w.id).not.toThrow())
    speakingPrompts.forEach((s) => expect(() => SpeakingPromptSchema.parse(s)).not.toThrow())
    resources.forEach((r) => expect(() => ResourceSchema.parse(r), r.id).not.toThrow())
    mockTests.forEach((m) => expect(() => MockTestSchema.parse(m)).not.toThrow())
    allQuestions.forEach((q) => expect(() => QuestionSchema.parse(q), q.id).not.toThrow())
  })

  it('has globally unique question ids and content ids', () => {
    const qIds = allQuestions.map((q) => q.id)
    expect(new Set(qIds).size).toBe(qIds.length)
    const ids = [...lessons, ...vocabulary, ...readingPassages, ...listeningExercises, ...writingTasks, ...speakingPrompts].map((x) => x.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has a valid, self-consistent answer key for every auto-scored question', () => {
    for (const q of allQuestions) {
      if (q.type === 'mcq') {
        expect(q.answer, q.id).toBeLessThan(q.options.length)
        expect(new Set(q.options).size, `${q.id} duplicate options`).toBe(q.options.length)
      }
      if ((q.type === 'fill' || q.type === 'short') && q.maxWords) {
        for (const a of q.answers) expect(countWords(a), `${q.id}: "${a}" exceeds word limit`).toBeLessThanOrEqual(q.maxWords)
      }
      if (q.type === 'matching') {
        expect(new Set(q.pairs.map((p) => p.right)).size, `${q.id} ambiguous matching`).toBe(q.pairs.length)
      }
      if (q.type === 'pick') {
        expect(q.options, `${q.id} answer not in options`).toContain(q.answer)
        expect(new Set(q.options).size, `${q.id} duplicate options`).toBe(q.options.length)
      }
      if (q.type === 'ordering') expect(new Set(q.items).size, `${q.id} duplicate items`).toBe(q.items.length)
      expect(q.explanation.en.length, q.id).toBeGreaterThan(5)
      expect(scoreQuestion(q, perfectAnswer(q)).correct, `${q.id} perfect answer rejected`).toBe(true)
    }
  })

  it('resolves every internal reference', () => {
    for (const c of courses) for (const id of c.lessonIds) expect(getLesson(id), `${c.id} → ${id}`).toBeDefined()
    for (const l of lessons) {
      for (const p of l.prerequisites) expect(getLesson(p), `${l.id} prereq ${p}`).toBeDefined()
      if (l.next) expect(getLesson(l.next), `${l.id} next ${l.next}`).toBeDefined()
      expect(courses.some((c) => c.id === l.courseId && c.lessonIds.includes(l.id)), `${l.id} not in course`).toBe(true)
    }
    for (const m of mockTests) {
      const target = m.skill === 'reading' ? getReading(m.ref) : m.skill === 'listening' ? getListening(m.ref) : getWriting(m.ref)
      expect(target, m.id).toBeDefined()
    }
    for (const t of grammarTopics) if (t.lessonId) expect(getLesson(t.lessonId), t.id).toBeDefined()
    for (const s of stages) for (const c of s.courseIds) expect(courses.some((x) => x.id === c), `stage ${s.id} → ${c}`).toBe(true)
  })

  it('provides Bangla for lesson titles, summaries and explanations', () => {
    for (const l of lessons) {
      expect(l.title.bn, l.id).toBeTruthy()
      expect(l.summary.bn, l.id).toBeTruthy()
      l.sections.forEach((s) => expect(s.body.bn, `${l.id} section`).toBeTruthy())
      l.exercises.forEach((q) => expect(q.explanation.bn, q.id).toBeTruthy())
    }
  })

  it('gives every Task 1 visual task a stimulus and every resource an https link', () => {
    for (const w of writingTasks.filter((t) => t.task === 1)) expect(!!w.chart || !!w.steps?.length, w.id).toBe(true)
    for (const r of resources) expect(r.url.startsWith('https://')).toBe(true)
    for (const w of writingTasks) if (w.modelAnswer) expect(countWords(w.modelAnswer), w.id).toBeGreaterThanOrEqual(w.minWords)
  })
})

describe('full-length tests follow the real IELTS format', () => {
  it('validates every test definition', () => {
    listeningTests.forEach((t) => expect(() => ListeningTestSchema.parse(t), t.id).not.toThrow())
    readingTests.forEach((t) => expect(() => ReadingTestSchema.parse(t), t.id).not.toThrow())
    writingTests.forEach((t) => expect(() => WritingTestSchema.parse(t), t.id).not.toThrow())
    speakingTests.forEach((t) => expect(() => SpeakingTestSchema.parse(t), t.id).not.toThrow())
  })

  it('Listening: 4 parts × 10 questions, dialogue/monologue alternating, getting faster', () => {
    for (const t of listeningTests) {
      const parts = t.parts.map((id) => getListening(id))
      parts.forEach((p, i) => {
        expect(p, `${t.id} part ${i + 1}`).toBeDefined()
        expect(p!.part).toBe(i + 1)
        expect(allQuestionsOf(p!.groups).length, `${p!.id} questions`).toBe(10)
        expect(p!.format).toBe(i % 2 === 0 ? 'dialogue' : 'monologue')
        p!.groups.forEach((g) => expect(g.section, `${p!.id} group section`).toBe(i + 1))
      })
      const rates = parts.map((p) => p!.rate ?? 1)
      for (let i = 1; i < rates.length; i++) expect(rates[i]!, `${t.id} speed must increase`).toBeGreaterThan(rates[i - 1]!)
    }
  })

  it('Reading: 3 passages, 13–14 questions each, 40 in total', () => {
    for (const t of readingTests) {
      const counts = t.passages.map((id, i) => {
        const p = getReading(id)
        expect(p, `${t.id} passage ${id}`).toBeDefined()
        p!.groups.forEach((g) => expect(g.section, `${id} group section`).toBe(i + 1))
        return allQuestionsOf(p!.groups).length
      })
      counts.forEach((c) => expect(c).toBeGreaterThanOrEqual(13))
      counts.forEach((c) => expect(c).toBeLessThanOrEqual(14))
      expect(counts.reduce((a, b) => a + b, 0), t.id).toBe(40)
    }
  })

  it('Writing: each test pairs a Task 1 (150 words) with a Task 2 (250 words)', () => {
    for (const t of writingTests) {
      const t1 = getWriting(t.task1)
      const t2 = getWriting(t.task2)
      expect(t1?.task, t.id).toBe(1)
      expect(t2?.task, t.id).toBe(2)
      expect(t1!.minWords + t2!.minWords).toBe(400)
      expect(t1!.minutes + t2!.minutes).toBe(60)
    }
  })

  it('Speaking: Part 1 and Part 3 have 5–7 questions; Part 2 cue cards link to a discussion', () => {
    for (const s of speakingPrompts) {
      if (s.part !== 2) {
        expect(s.questions.length, s.id).toBeGreaterThanOrEqual(5)
        expect(s.questions.length, s.id).toBeLessThanOrEqual(7)
      } else {
        expect(s.cueCard, s.id).toBeDefined()
        expect(s.category, s.id).toBeDefined()
        if (s.followUp) expect(getSpeaking(s.followUp)?.part, `${s.id} → ${s.followUp}`).toBe(3)
      }
      if (s.answers) expect(s.answers.length, `${s.id} answers must match questions`).toBe(s.questions.length)
    }
    const categories = new Set(speakingPrompts.map((s) => s.category).filter(Boolean))
    for (const c of ['person', 'place', 'object', 'event', 'experience']) expect(categories.has(c as never), c).toBe(true)
    for (const t of speakingTests) {
      let p1 = 0
      for (const { id, count } of t.part1) {
        const topic = getSpeaking(id)
        expect(topic?.part, `${t.id} → ${id}`).toBe(1)
        expect(count, `${t.id} → ${id} count`).toBeLessThanOrEqual(topic!.questions.length)
        p1 += count
      }
      expect(p1, `${t.id} Part 1 questions`).toBeGreaterThanOrEqual(5)
      expect(p1, `${t.id} Part 1 questions`).toBeLessThanOrEqual(7)
      expect(getSpeaking(t.part2)?.part, t.id).toBe(2)
      expect(getSpeaking(t.part3)?.part, t.id).toBe(3)
    }
  })
})
