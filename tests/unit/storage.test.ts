import { beforeEach, describe, expect, it } from 'vitest'
import { AcademyDB, getProfile } from '@/lib/db'
import { eraseAllData, exportData, importData } from '@/lib/backup'
import { computeStreak } from '@/lib/activity'
import { newCard, review, isDue } from '@/lib/srs'

let database: AcademyDB
beforeEach(async () => {
  database = new AcademyDB(`test-${Math.random()}`)
  await database.open()
})

const profile = { id: 'me' as const, targetBand: 7, stage: 2, minutesPerDay: 30, weakSkills: ['reading' as const], studyDays: [1, 2], createdAt: 1, updatedAt: 1 }

describe('backup export / import', () => {
  it('round-trips data through JSON', async () => {
    await database.profile.put(profile)
    await database.lessonProgress.put({ lessonId: 'f-greetings', completed: true, bestPercent: 80, attempts: 2, lastViewedAt: 5 })
    const json = JSON.stringify(await exportData(database))
    await eraseAllData(database)
    expect(await database.lessonProgress.count()).toBe(0)
    const r = await importData(json, database)
    expect(r.ok).toBe(true)
    expect((await database.lessonProgress.get('f-greetings'))?.bestPercent).toBe(80)
    expect((await getProfile(database))?.stage).toBe(2)
  })
  it('rejects invalid JSON, wrong shapes and newer versions without touching data', async () => {
    await database.profile.put(profile)
    expect(await importData('{not json', database)).toEqual({ ok: false, error: 'invalid-json' })
    expect(await importData(JSON.stringify({ app: 'other', version: 1 }), database)).toEqual({ ok: false, error: 'invalid-shape' })
    expect(await importData(JSON.stringify({ app: 'ielts-band9-academy', version: 99, exportedAt: '', data: {} }), database)).toEqual({ ok: false, error: 'newer-version' })
    const bad = { app: 'ielts-band9-academy', version: 1, exportedAt: '', data: { attempts: [{ kind: 'lesson', percent: 500 }] } }
    expect((await importData(JSON.stringify(bad), database)).ok).toBe(false)
    expect(await database.profile.count()).toBe(1)
  })
})

describe('defensive reads', () => {
  it('ignores a malformed stored profile instead of crashing', async () => {
    await database.profile.put({ ...profile, targetBand: 'seven' } as never)
    expect(await getProfile(database)).toBeUndefined()
  })
})

describe('streak', () => {
  const today = new Date(2026, 10, 22)
  it('counts consecutive days ending today or yesterday', () => {
    expect(computeStreak(['2026-11-20', '2026-11-21', '2026-11-22'], today)).toBe(3)
    expect(computeStreak(['2026-11-20', '2026-11-21'], today)).toBe(2)
    expect(computeStreak(['2026-11-19'], today)).toBe(0)
    expect(computeStreak([], today)).toBe(0)
  })
})

describe('spaced repetition', () => {
  it('schedules known cards further out and difficult cards soon', () => {
    const now = 1_000_000
    const k1 = review(newCard('a', now), 'known', now)
    expect(k1.box).toBe(1)
    expect(k1.due).toBe(now + 86_400_000)
    const k2 = review(k1, 'known', now)
    expect(k2.due).toBe(now + 3 * 86_400_000)
    const d = review(k2, 'difficult', now)
    expect(d.box).toBe(0)
    expect(d.due).toBe(now + 600_000)
    expect(isDue(d, now)).toBe(false)
    expect(isDue(undefined, now)).toBe(true)
  })
})
