import { describe, expect, it } from 'vitest'
import { generatePlan, type PlannerCatalog, type PlannerInputs } from '@/lib/planner'
import { parseDateKey } from '@/lib/utils'

const catalog = (): PlannerCatalog => ({
  lessons: Array.from({ length: 10 }, (_, i) => ({ id: `l${i}`, title: `Lesson ${i}`, stage: 0, minutes: 20 })),
  readings: [{ id: 'r1', title: 'R1' }],
  listenings: [{ id: 'li1', title: 'L1' }],
  writings: [{ id: 'w1', title: 'W1' }],
  speaking: [{ id: 's1', title: 'S1' }],
  completedLessonIds: new Set(['l0']),
})
const base: PlannerInputs = { stage: 0, targetBand: 6.5, minutesPerDay: 45, weakSkills: [], studyDays: [0, 1, 2, 3, 4, 5, 6], startDate: '2026-11-22', lengthDays: 7 }

describe('generatePlan', () => {
  it('only schedules tasks on chosen study days', () => {
    const plan = generatePlan({ ...base, studyDays: [1, 3] }, catalog())
    expect(plan.tasks.length).toBeGreaterThan(0)
    for (const t of plan.tasks) expect([1, 3]).toContain(parseDateKey(t.date).getDay())
  })
  it('never exceeds the daily time budget', () => {
    const plan = generatePlan(base, catalog())
    const byDay = new Map<string, number>()
    for (const t of plan.tasks) byDay.set(t.date, (byDay.get(t.date) ?? 0) + t.minutes)
    for (const m of byDay.values()) expect(m).toBeLessThanOrEqual(45)
  })
  it('skips completed lessons and keeps lesson order', () => {
    const lessonIds = generatePlan(base, catalog()).tasks.filter((t) => t.kind === 'lesson').map((t) => t.refId)
    expect(lessonIds[0]).toBe('l1')
    expect(lessonIds).not.toContain('l0')
  })
  it('gives weak skills more time and keeps beginners away from writing', () => {
    const normal = generatePlan({ ...base, stage: 3, lengthDays: 30 }, catalog()).tasks.filter((t) => t.kind === 'listening').length
    const weak = generatePlan({ ...base, stage: 3, lengthDays: 30, weakSkills: ['listening'] }, catalog()).tasks.filter((t) => t.kind === 'listening').length
    expect(weak).toBeGreaterThan(normal)
    expect(generatePlan({ ...base, weakSkills: ['writing'], lengthDays: 30 }, catalog()).tasks.some((t) => t.kind === 'writing')).toBe(false)
  })
  it('ends before the exam date', () => {
    const plan = generatePlan({ ...base, lengthDays: 90, examDate: '2026-12-02' }, catalog())
    expect(plan.lengthDays).toBe(10)
    for (const t of plan.tasks) expect(t.date < '2026-12-02').toBe(true)
  })
  it('is deterministic for the same inputs and produces unique task ids', () => {
    const a = generatePlan(base, catalog()).tasks
    const b = generatePlan(base, catalog()).tasks
    expect(a.map((t) => t.id)).toEqual(b.map((t) => t.id))
    expect(new Set(a.map((t) => t.id)).size).toBe(a.length)
  })
})
