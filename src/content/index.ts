import { foundationLessons } from './lessons/foundation'
import { grammarLessons } from './lessons/grammar'
import { strategyLessons } from './lessons/strategy'
import { courses } from './courses'
import { vocabulary } from './vocabulary'
import { readingPassages as basicReading } from './reading'
import { listeningExercises as basicListening } from './listening'
import { writingTasks } from './writing'
import { speakingPrompts } from './speaking'
import { resources } from './resources'
import { mockTests } from './mockTests'
import { listeningTest1Parts, listeningTests, readingTest1Passages, readingTests, speakingTests, writingTests } from './tests'
import type { Lesson, Localized, Question } from './schema'

/** Short drills first, then the parts of the full tests (each part can also be practised on its own). */
const readingPassages = [...basicReading, ...readingTest1Passages]
const listeningExercises = [...basicListening, ...listeningTest1Parts]

export const lessons: Lesson[] = [...foundationLessons, ...grammarLessons, ...strategyLessons]
export { courses, vocabulary, readingPassages, listeningExercises, writingTasks, speakingPrompts, resources, mockTests, listeningTests, readingTests, writingTests, speakingTests }

export const getLesson = (id: string) => lessons.find((l) => l.id === id)
export const getCourse = (id: string) => courses.find((c) => c.id === id)
export const getReading = (id: string) => readingPassages.find((r) => r.id === id)
export const getListening = (id: string) => listeningExercises.find((r) => r.id === id)
export const getWriting = (id: string) => writingTasks.find((r) => r.id === id)
export const getMock = (id: string) => mockTests.find((m) => m.id === id)
export const getSpeaking = (id: string) => speakingPrompts.find((s) => s.id === id)
export const getListeningTest = (id: string) => listeningTests.find((t) => t.id === id)
export const getReadingTest = (id: string) => readingTests.find((t) => t.id === id)
export const getWritingTest = (id: string) => writingTests.find((t) => t.id === id)
export const getSpeakingTest = (id: string) => speakingTests.find((t) => t.id === id)
/** Ids of passages/parts that belong to a full test (listed separately from the short drills). */
export const testPartIds = new Set([...listeningTests.flatMap((t) => t.parts), ...readingTests.flatMap((t) => t.passages)])

export const allQuestionsOf = (groups: Array<{ questions: Question[] }>) => groups.flatMap((g) => g.questions)

/** Lessons in recommended order, starting from a stage. */
export function lessonsFromStage(stage: number): Lesson[] {
  const order = courses.flatMap((c) => c.lessonIds)
  return order
    .map((id) => getLesson(id))
    .filter((l): l is Lesson => !!l && l.stage >= Math.min(stage, 3))
}

export function firstLessonForStage(stage: number): Lesson | undefined {
  return lessonsFromStage(stage)[0]
}

export interface SearchItem {
  id: string
  type: 'lesson' | 'course' | 'vocabulary' | 'reading' | 'listening' | 'writing' | 'speaking' | 'resource' | 'page'
  title: string
  titleBn?: string
  text: string
  href: string
}

const loc = (l: Localized) => `${l.en} ${l.bn ?? ''}`

export function buildSearchIndex(pages: Array<{ title: string; titleBn?: string; href: string; keywords: string }>): SearchItem[] {
  return [
    ...pages.map((p) => ({ id: `page:${p.href}`, type: 'page' as const, title: p.title, titleBn: p.titleBn, text: p.keywords, href: p.href })),
    ...courses.map((c) => ({ id: `course:${c.id}`, type: 'course' as const, title: c.title.en, titleBn: c.title.bn, text: loc(c.description), href: `/courses/${c.id}` })),
    ...lessons.map((l) => ({
      id: `lesson:${l.id}`, type: 'lesson' as const, title: l.title.en, titleBn: l.title.bn,
      text: `${loc(l.summary)} ${l.tags.join(' ')} ${l.sections.map((s) => s.heading.en).join(' ')}`, href: `/lessons/${l.id}`,
    })),
    ...vocabulary.map((v) => ({ id: `vocab:${v.id}`, type: 'vocabulary' as const, title: v.word, titleBn: v.bn, text: `${v.meaning} ${v.topic} ${v.example}`, href: `/vocabulary?word=${encodeURIComponent(v.id)}` })),
    ...readingPassages.map((r) => ({ id: `reading:${r.id}`, type: 'reading' as const, title: r.title, text: loc(r.summary), href: `/reading/${r.id}` })),
    ...listeningExercises.map((r) => ({ id: `listening:${r.id}`, type: 'listening' as const, title: r.title, text: loc(r.context), href: `/listening/${r.id}` })),
    ...writingTasks.map((w) => ({ id: `writing:${w.id}`, type: 'writing' as const, title: `Task ${w.task}: ${w.kind}`, text: w.prompt, href: `/writing/${w.id}` })),
    ...speakingPrompts.map((s) => ({ id: `speaking:${s.id}`, type: 'speaking' as const, title: `Part ${s.part}: ${s.topic}`, text: s.questions.join(' '), href: `/speaking?prompt=${s.id}` })),
    ...resources.map((r) => ({ id: `resource:${r.id}`, type: 'resource' as const, title: r.title, text: `${r.provider} ${loc(r.description)}`, href: `/resources?q=${encodeURIComponent(r.title)}` })),
  ]
}

/** Case-insensitive multi-term search; every term must match. Title matches rank first. */
export function searchIndex(index: SearchItem[], query: string, limit = 20): SearchItem[] {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  const scored: Array<{ item: SearchItem; score: number }> = []
  for (const item of index) {
    const title = `${item.title} ${item.titleBn ?? ''}`.toLowerCase()
    const hay = `${title} ${item.text.toLowerCase()}`
    if (!terms.every((t) => hay.includes(t))) continue
    const score = terms.reduce((s, t) => s + (title.includes(t) ? 3 : 1), 0) + (title.startsWith(terms[0] ?? '') ? 2 : 0)
    scored.push({ item, score })
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.item)
}
