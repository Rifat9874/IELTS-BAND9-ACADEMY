import type { DailyTask, Skill, StudyPlan } from './db'
import { addDays, parseDateKey, toDateKey } from './utils'

export interface PlannerInputs {
  stage: number
  targetBand: number
  minutesPerDay: number
  weakSkills: Skill[]
  /** 0 = Sunday … 6 = Saturday */
  studyDays: number[]
  examDate?: string
  startDate: string
  lengthDays: number
}

export interface PlannerCatalog {
  /** Lesson ids in recommended order, with titles, for the learner's stage and above. */
  lessons: Array<{ id: string; title: string; stage: number; minutes: number }>
  readings: Array<{ id: string; title: string }>
  listenings: Array<{ id: string; title: string }>
  writings: Array<{ id: string; title: string }>
  speaking: Array<{ id: string; title: string }>
  completedLessonIds: Set<string>
}

type Kind = DailyTask['kind']

/** Base weights per stage. Beginners build foundations; advanced learners do skills and mocks. */
function weightsFor(stage: number): Record<Kind, number> {
  if (stage <= 1) return { lesson: 5, vocabulary: 3, grammar: 2, listening: 1, reading: 1, writing: 0, speaking: 1, review: 0, mock: 0 }
  if (stage <= 3) return { lesson: 3, vocabulary: 2, grammar: 2, listening: 2, reading: 2, writing: 2, speaking: 2, review: 0, mock: 0 }
  return { lesson: 1, vocabulary: 1, grammar: 1, listening: 3, reading: 3, writing: 3, speaking: 3, review: 0, mock: 0 }
}

const MINUTES: Record<Kind, number> = {
  lesson: 25, vocabulary: 15, grammar: 20, listening: 25, reading: 30, writing: 40, speaking: 15, review: 15, mock: 30,
}

const SKILL_TO_KIND: Record<Skill, Kind> = {
  listening: 'listening', reading: 'reading', writing: 'writing', speaking: 'speaking', grammar: 'grammar', vocabulary: 'vocabulary',
}

/** Build a weighted rotation like [lesson, vocabulary, lesson, reading…] that is deterministic. */
function buildRotation(stage: number, weak: Skill[]): Kind[] {
  const w = weightsFor(stage)
  for (const s of weak) {
    const k = SKILL_TO_KIND[s]
    if (stage <= 1 && k === 'writing') continue // Writing tasks wait until Stage 2
    w[k] = (w[k] ?? 0) + 2
  }
  const rotation: Kind[] = []
  const remaining = { ...w }
  let added = true
  while (added) {
    added = false
    for (const k of Object.keys(remaining) as Kind[]) {
      if ((remaining[k] ?? 0) > 0) {
        rotation.push(k)
        remaining[k]--
        added = true
      }
    }
  }
  return rotation
}

export function generatePlan(inputs: PlannerInputs, catalog: PlannerCatalog): StudyPlan {
  const studyDays = inputs.studyDays.length ? inputs.studyDays : [0, 1, 2, 3, 4, 5, 6]
  const start = parseDateKey(inputs.startDate)
  let length = inputs.lengthDays
  if (inputs.examDate) {
    const exam = parseDateKey(inputs.examDate)
    const untilExam = Math.round((exam.getTime() - start.getTime()) / 86_400_000)
    if (untilExam > 0) length = Math.min(length, untilExam)
  }
  const rotation = buildRotation(inputs.stage, inputs.weakSkills)
  const pendingLessons = catalog.lessons.filter((l) => !catalog.completedLessonIds.has(l.id))
  let lessonIdx = 0
  const counters: Record<string, number> = { reading: 0, listening: 0, writing: 0, speaking: 0 }
  let rotIdx = 0
  let studyDayCount = 0
  const tasks: DailyTask[] = []

  const pick = (list: Array<{ id: string; title: string }>, key: string) => {
    if (!list.length) return undefined
    const item = list[(counters[key] ?? 0) % list.length]
    counters[key] = (counters[key] ?? 0) + 1
    return item
  }

  for (let d = 0; d < length; d++) {
    const date = addDays(start, d)
    if (!studyDays.includes(date.getDay())) continue
    studyDayCount++
    const key = toDateKey(date)
    let budget = inputs.minutesPerDay
    const dayTasks: DailyTask[] = []
    const push = (t: Omit<DailyTask, 'id' | 'date'>) => {
      dayTasks.push({ ...t, id: `${key}-${dayTasks.length}-${t.kind}`, date: key })
      budget -= t.minutes
    }

    // Every 7th study day: review (+ a mini-mock from Stage 2).
    if (studyDayCount % 7 === 0) {
      push({ kind: 'review', href: '/mistakes', minutes: MINUTES.review, labelKey: 'plan.task.review' })
      if (inputs.stage >= 2 && budget >= 20) push({ kind: 'mock', href: '/mock-tests', minutes: Math.min(MINUTES.mock, budget), labelKey: 'plan.task.mock' })
    }

    let guard = 0
    while (budget >= 10 && guard++ < 20) {
      const kind = rotation[rotIdx % rotation.length] as Kind
      rotIdx++
      const minutes = Math.min(MINUTES[kind], budget)
      if (minutes < 10) break
      if (kind === 'lesson') {
        const lesson = pendingLessons[lessonIdx]
        if (lesson) {
          lessonIdx++
          push({ kind, refId: lesson.id, href: `/lessons/${lesson.id}`, minutes: Math.min(lesson.minutes, budget), labelKey: 'plan.task.lesson', refTitle: lesson.title })
        } else {
          push({ kind: 'review', href: '/mistakes', minutes, labelKey: 'plan.task.review' })
        }
      } else if (kind === 'vocabulary') {
        push({ kind, href: '/vocabulary', minutes, labelKey: 'plan.task.vocabulary' })
      } else if (kind === 'grammar') {
        push({ kind, href: '/grammar', minutes, labelKey: 'plan.task.grammar' })
      } else if (kind === 'reading') {
        const r = pick(catalog.readings, 'reading')
        push({ kind, refId: r?.id, href: r ? `/reading/${r.id}` : '/reading', minutes, labelKey: 'plan.task.reading', refTitle: r?.title })
      } else if (kind === 'listening') {
        const r = pick(catalog.listenings, 'listening')
        push({ kind, refId: r?.id, href: r ? `/listening/${r.id}` : '/listening', minutes, labelKey: 'plan.task.listening', refTitle: r?.title })
      } else if (kind === 'writing') {
        const r = pick(catalog.writings, 'writing')
        push({ kind, refId: r?.id, href: r ? `/writing/${r.id}` : '/writing', minutes, labelKey: 'plan.task.writing', refTitle: r?.title })
      } else if (kind === 'speaking') {
        const r = pick(catalog.speaking, 'speaking')
        push({ kind, refId: r?.id, href: '/speaking', minutes, labelKey: 'plan.task.speaking', refTitle: r?.title })
      }
    }
    tasks.push(...dayTasks)
  }

  return {
    id: `plan-${inputs.startDate}-${Date.now().toString(36)}`,
    active: true,
    createdAt: Date.now(),
    lengthDays: length,
    inputs: {
      stage: inputs.stage,
      targetBand: inputs.targetBand,
      minutesPerDay: inputs.minutesPerDay,
      weakSkills: inputs.weakSkills,
      studyDays,
      examDate: inputs.examDate,
      startDate: inputs.startDate,
    },
    tasks,
  }
}
