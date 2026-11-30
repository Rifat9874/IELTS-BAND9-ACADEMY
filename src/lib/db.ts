import Dexie, { type EntityTable } from 'dexie'
import { z } from 'zod'
import type { CardState } from './srs'

export const SKILLS = ['listening', 'reading', 'writing', 'speaking', 'grammar', 'vocabulary'] as const
export type Skill = (typeof SKILLS)[number]

export const LearnerProfileSchema = z.object({
  id: z.literal('me'),
  name: z.string().max(60).optional(),
  targetBand: z.number().min(4).max(9),
  stage: z.number().int().min(0).max(5),
  examDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  minutesPerDay: z.number().int().min(10).max(480),
  weakSkills: z.array(z.enum(SKILLS)),
  studyDays: z.array(z.number().int().min(0).max(6)).min(1),
  diagnosticPercent: z.number().min(0).max(100).optional(),
  createdAt: z.number(),
  updatedAt: z.number(),
})
export type LearnerProfile = z.infer<typeof LearnerProfileSchema>

export type AttemptKind = 'lesson' | 'diagnostic' | 'reading' | 'listening' | 'mock' | 'vocab'

export interface QuizAttempt {
  id?: number
  kind: AttemptKind
  refId: string
  title: string
  mode: 'practice' | 'exam'
  points: number
  total: number
  percent: number
  /** Per-question outcome, used for weak-area analysis. */
  details: Array<{ questionId: string; correct: boolean; score: number }>
  durationSec?: number
  createdAt: number
}

export interface LessonProgress {
  lessonId: string
  completed: boolean
  bestPercent: number
  attempts: number
  completedAt?: number
  lastViewedAt: number
}

export interface MistakeEntry {
  id: string // `${refId}:${questionId}`
  source: AttemptKind
  refId: string
  questionId: string
  prompt: string
  given: string
  expected: string
  explanation: string
  explanationBn?: string
  createdAt: number
  timesWrong: number
  resolved: boolean
}

export interface Bookmark {
  id: string // `${kind}:${refId}`
  kind: 'lesson' | 'reading' | 'listening' | 'writing' | 'vocab' | 'speaking'
  refId: string
  title: string
  href: string
  createdAt: number
}

export interface WritingDraft {
  id: string // writing task id
  text: string
  wordCount: number
  elapsedSec: number
  checklist: string[]
  plan: string
  submitted: boolean
  updatedAt: number
}

export interface DailyTask {
  id: string
  date: string
  kind: 'lesson' | 'vocabulary' | 'reading' | 'listening' | 'writing' | 'speaking' | 'grammar' | 'review' | 'mock'
  refId?: string
  href: string
  minutes: number
  /** i18n key for the title; refTitle gives the content title when relevant. */
  labelKey: string
  refTitle?: string
}

export interface StudyPlan {
  id: string
  active: boolean
  createdAt: number
  lengthDays: number
  inputs: {
    stage: number
    targetBand: number
    minutesPerDay: number
    weakSkills: Skill[]
    studyDays: number[]
    examDate?: string
    startDate: string
  }
  tasks: DailyTask[]
}

export interface TaskDone {
  taskId: string
  doneAt: number
}

export interface ActivityEntry {
  id?: number
  date: string
  kind: 'lesson' | 'quiz' | 'reading' | 'listening' | 'writing' | 'speaking' | 'vocab' | 'task' | 'mock'
  minutes: number
  createdAt: number
}

export interface RecentView {
  id: string // href
  title: string
  viewedAt: number
}

export class AcademyDB extends Dexie {
  profile!: EntityTable<LearnerProfile, 'id'>
  attempts!: EntityTable<QuizAttempt, 'id'>
  lessonProgress!: EntityTable<LessonProgress, 'lessonId'>
  mistakes!: EntityTable<MistakeEntry, 'id'>
  bookmarks!: EntityTable<Bookmark, 'id'>
  drafts!: EntityTable<WritingDraft, 'id'>
  cards!: EntityTable<CardState, 'id'>
  plans!: EntityTable<StudyPlan, 'id'>
  taskDone!: EntityTable<TaskDone, 'taskId'>
  activity!: EntityTable<ActivityEntry, 'id'>
  recent!: EntityTable<RecentView, 'id'>

  constructor(name = 'ielts-band9-academy') {
    super(name)
    this.version(1).stores({
      profile: 'id',
      attempts: '++id, kind, refId, createdAt',
      lessonProgress: 'lessonId, completed, lastViewedAt',
      mistakes: 'id, source, resolved, createdAt',
      bookmarks: 'id, kind, createdAt',
      drafts: 'id, updatedAt',
      cards: 'id, due, status',
      plans: 'id, active, createdAt',
      taskDone: 'taskId',
      activity: '++id, date, kind',
      recent: 'id, viewedAt',
    })
  }
}

export const db = new AcademyDB()

export const TABLE_NAMES = [
  'profile',
  'attempts',
  'lessonProgress',
  'mistakes',
  'bookmarks',
  'drafts',
  'cards',
  'plans',
  'taskDone',
  'activity',
  'recent',
] as const
export type TableName = (typeof TABLE_NAMES)[number]

/** Read the profile defensively: malformed data is ignored instead of crashing the app. */
export async function getProfile(database: AcademyDB = db): Promise<LearnerProfile | undefined> {
  try {
    const raw = await database.profile.get('me')
    if (!raw) return undefined
    const parsed = LearnerProfileSchema.safeParse(raw)
    return parsed.success ? parsed.data : undefined
  } catch {
    return undefined
  }
}
