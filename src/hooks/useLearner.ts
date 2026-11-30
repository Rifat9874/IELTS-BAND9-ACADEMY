import { useLiveQuery } from 'dexie-react-hooks'
import { db, getProfile, type LessonProgress } from '@/lib/db'

export function useProfile() {
  // undefined = loading, null = no profile
  const p = useLiveQuery(async () => (await getProfile()) ?? null, [])
  return p
}

export function useLessonProgressMap(): Map<string, LessonProgress> | undefined {
  return useLiveQuery(async () => new Map((await db.lessonProgress.toArray()).map((p) => [p.lessonId, p])), [])
}

export function useActivePlan() {
  return useLiveQuery(async () => (await db.plans.filter((p) => p.active).first()) ?? null, [])
}

export function useTaskDoneSet() {
  return useLiveQuery(async () => new Set((await db.taskDone.toArray()).map((t) => t.taskId)), [])
}
