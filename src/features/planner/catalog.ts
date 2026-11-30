import { lessonsFromStage, listeningExercises, readingPassages, speakingPrompts, writingTasks } from '@/content'
import { db, type StudyPlan } from '@/lib/db'
import { generatePlan, type PlannerCatalog, type PlannerInputs } from '@/lib/planner'

export async function buildCatalog(stage: number): Promise<PlannerCatalog> {
  const done = await db.lessonProgress.filter((p) => p.completed).toArray()
  return {
    lessons: lessonsFromStage(stage).map((l) => ({ id: l.id, title: l.title.en, stage: l.stage, minutes: l.minutes })),
    readings: readingPassages.filter((r) => stage >= 2 || r.level !== 'advanced').map((r) => ({ id: r.id, title: r.title })),
    listenings: listeningExercises.map((r) => ({ id: r.id, title: r.title })),
    writings: writingTasks.filter((w) => stage >= 3 || w.task === 1).map((w) => ({ id: w.id, title: w.prompt.slice(0, 60) + '…' })),
    speaking: speakingPrompts.filter((s) => stage >= 2 || s.part === 1).map((s) => ({ id: s.id, title: `Part ${s.part}: ${s.topic}` })),
    completedLessonIds: new Set(done.map((d) => d.lessonId)),
  }
}

/** Generate a plan, archive any previous active plan (completed tasks are kept separately). */
export async function createAndActivatePlan(inputs: PlannerInputs): Promise<StudyPlan> {
  const plan = generatePlan(inputs, await buildCatalog(inputs.stage))
  await db.transaction('rw', db.plans, async () => {
    const active = await db.plans.filter((p) => p.active).toArray()
    for (const p of active) await db.plans.update(p.id, { active: false })
    await db.plans.put(plan)
  })
  return plan
}
