import { z } from 'zod'
import { db, LearnerProfileSchema, TABLE_NAMES, type AcademyDB } from './db'

export const BACKUP_APP_ID = 'ielts-band9-academy'
export const BACKUP_VERSION = 1

const num = z.number()
const str = z.string()

/** Shapes for each table. Unknown extra keys are stripped; missing required keys reject the file. */
const TableSchemas = {
  profile: z.array(LearnerProfileSchema).max(1),
  attempts: z.array(
    z.object({
      id: num.optional(),
      kind: z.enum(['lesson', 'diagnostic', 'reading', 'listening', 'mock', 'vocab']),
      refId: str,
      title: str,
      mode: z.enum(['practice', 'exam']),
      points: num,
      total: num,
      percent: num.min(0).max(100),
      details: z.array(z.object({ questionId: str, correct: z.boolean(), score: num })),
      durationSec: num.optional(),
      createdAt: num,
    }),
  ),
  lessonProgress: z.array(
    z.object({ lessonId: str, completed: z.boolean(), bestPercent: num, attempts: num, completedAt: num.optional(), lastViewedAt: num }),
  ),
  mistakes: z.array(
    z.object({
      id: str, source: str, refId: str, questionId: str, prompt: str, given: str, expected: str,
      explanation: str, explanationBn: str.optional(), createdAt: num, timesWrong: num, resolved: z.boolean(),
    }),
  ),
  bookmarks: z.array(
    z.object({ id: str, kind: z.enum(['lesson', 'reading', 'listening', 'writing', 'vocab', 'speaking']), refId: str, title: str, href: str.startsWith('/'), createdAt: num }),
  ),
  drafts: z.array(
    z.object({ id: str, text: str.max(50_000), wordCount: num, elapsedSec: num, checklist: z.array(str), plan: str.max(20_000), submitted: z.boolean(), updatedAt: num }),
  ),
  cards: z.array(
    z.object({ id: str, box: num.int().min(0).max(10), status: z.enum(['new', 'learning', 'known', 'difficult']), due: num, favorite: z.boolean(), reviews: num, updatedAt: num }),
  ),
  plans: z.array(
    z.object({
      id: str,
      active: z.boolean(),
      createdAt: num,
      lengthDays: num,
      inputs: z.object({
        stage: num, targetBand: num, minutesPerDay: num, weakSkills: z.array(str), studyDays: z.array(num),
        examDate: str.optional(), startDate: str,
      }),
      tasks: z.array(
        z.object({ id: str, date: str, kind: str, refId: str.optional(), href: str.startsWith('/'), minutes: num, labelKey: str, refTitle: str.optional() }),
      ),
    }),
  ),
  taskDone: z.array(z.object({ taskId: str, doneAt: num })),
  activity: z.array(z.object({ id: num.optional(), date: str, kind: str, minutes: num, createdAt: num })),
  recent: z.array(z.object({ id: str.startsWith('/'), title: str, viewedAt: num })),
} satisfies Record<(typeof TABLE_NAMES)[number], z.ZodTypeAny>

export const BackupSchema = z.object({
  app: z.literal(BACKUP_APP_ID),
  version: z.number().int().min(1),
  exportedAt: z.string(),
  data: z.object({
    profile: TableSchemas.profile.default([]),
    attempts: TableSchemas.attempts.default([]),
    lessonProgress: TableSchemas.lessonProgress.default([]),
    mistakes: TableSchemas.mistakes.default([]),
    bookmarks: TableSchemas.bookmarks.default([]),
    drafts: TableSchemas.drafts.default([]),
    cards: TableSchemas.cards.default([]),
    plans: TableSchemas.plans.default([]),
    taskDone: TableSchemas.taskDone.default([]),
    activity: TableSchemas.activity.default([]),
    recent: TableSchemas.recent.default([]),
  }),
})
export type Backup = z.infer<typeof BackupSchema>

export async function exportData(database: AcademyDB = db): Promise<Backup> {
  const data: Record<string, unknown[]> = {}
  for (const name of TABLE_NAMES) data[name] = await database.table(name).toArray()
  return { app: BACKUP_APP_ID, version: BACKUP_VERSION, exportedAt: new Date().toISOString(), data: data as Backup['data'] }
}

/** Upgrade older backup formats here as the schema evolves. */
export function migrateBackup(input: unknown): unknown {
  if (input && typeof input === 'object' && 'version' in input) {
    const v = (input as { version: unknown }).version
    if (typeof v === 'number' && v > BACKUP_VERSION) throw new Error('newer-version')
  }
  return input
}

export type ImportResult = { ok: true; counts: Record<string, number> } | { ok: false; error: string }

export async function importData(jsonText: string, database: AcademyDB = db): Promise<ImportResult> {
  let parsedJson: unknown
  try {
    parsedJson = JSON.parse(jsonText)
  } catch {
    return { ok: false, error: 'invalid-json' }
  }
  let migrated: unknown
  try {
    migrated = migrateBackup(parsedJson)
  } catch {
    return { ok: false, error: 'newer-version' }
  }
  const result = BackupSchema.safeParse(migrated)
  if (!result.success) return { ok: false, error: 'invalid-shape' }
  const backup = result.data
  const counts: Record<string, number> = {}
  await database.transaction('rw', TABLE_NAMES.map((t) => database.table(t)), async () => {
    for (const name of TABLE_NAMES) {
      const rows = backup.data[name] as unknown[]
      await database.table(name).clear()
      if (rows.length) await database.table(name).bulkPut(rows)
      counts[name] = rows.length
    }
  })
  return { ok: true, counts }
}

export async function eraseAllData(database: AcademyDB = db) {
  await database.transaction('rw', TABLE_NAMES.map((t) => database.table(t)), async () => {
    for (const name of TABLE_NAMES) await database.table(name).clear()
  })
}
