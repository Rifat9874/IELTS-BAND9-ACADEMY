import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BarChart3 } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { EmptyState } from '@/components/common/EmptyState'
import { StatTile } from '@/components/common/StatTile'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useI18n } from '@/i18n'
import { courses } from '@/content'
import { db } from '@/lib/db'

export function ProgressPage() {
  const { t, l, n } = useI18n()
  const data = useLiveQuery(async () => {
    const [attempts, activity, progress, cards] = await Promise.all([db.attempts.toArray(), db.activity.toArray(), db.lessonProgress.toArray(), db.cards.toArray()])
    return { attempts, activity, progress, cards }
  }, [])
  if (!data) return null
  const kinds = ['lesson', 'reading', 'listening', 'mock', 'vocab'] as const
  const label: Record<(typeof kinds)[number], string> = { lesson: t('common.lesson'), reading: t('skill.reading'), listening: t('skill.listening'), mock: t('nav.mockTests'), vocab: t('skill.vocabulary') }
  const byKind = kinds
    .map((k) => {
      const list = data.attempts.filter((a) => a.kind === k)
      return { kind: k, name: label[k], accuracy: list.length ? Math.round(list.reduce((s, a) => s + a.percent, 0) / list.length) : null, count: list.length }
    })
    .filter((r) => r.accuracy !== null)
  const weakest = [...byKind].sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0))[0]
  const totalMin = data.activity.reduce((s, a) => s + a.minutes, 0)
  const reviewed = data.cards.filter((c) => c.reviews > 0).length
  const empty = data.attempts.length === 0 && data.activity.length === 0

  return (
    <Container className="max-w-5xl">
      <PageHeader title={t('progress.title')} subtitle={t('progress.subtitle')} crumbs={[{ label: t('nav.progress') }]} actions={<Button asChild variant="outline" size="sm"><Link to="/settings">{t('settings.export')}</Link></Button>} />
      {empty ? (
        <EmptyState icon={BarChart3} title={t('progress.empty')}><Button asChild size="sm"><Link to="/courses">{t('nav.courses')}</Link></Button></EmptyState>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <StatTile label={t('progress.totalMinutes')} value={n(totalMin)} />
            <StatTile label={t('progress.attempts')} value={n(data.attempts.length)} />
            <StatTile label={t('progress.cards')} value={n(reviewed)} />
            <StatTile label={t('progress.weakest')} value={weakest ? <span className="text-lg">{weakest.name}</span> : '—'} hint={weakest ? `${n(weakest.accuracy ?? 0)}%` : undefined} />
          </div>
          {byKind.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-semibold">{t('progress.bySkill')}</h2>
              <div className="mt-4 h-64 rounded-[var(--radius-panel)] border border-border bg-surface p-4" role="img" aria-label={byKind.map((r) => `${r.name}: ${r.accuracy}%`).join(', ')}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byKind} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}>
                    <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                    <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                    <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)' }} />
                    <Bar dataKey="accuracy" fill="var(--ladder-4)" radius={[6, 6, 0, 0]} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          )}
        </>
      )}
      <section className="mt-10">
        <h2 className="text-xl font-semibold">{t('progress.courses')}</h2>
        <ul className="mt-4 flex flex-col gap-4">
          {courses.map((c) => {
            const doneCount = c.lessonIds.filter((id) => data.progress.find((p) => p.lessonId === id)?.completed).length
            return (
              <li key={c.id}>
                <div className="mb-1.5 flex justify-between gap-2">
                  <Link to={`/courses/${c.id}`} className="font-medium hover:underline">{l(c.title)}</Link>
                  <span className="text-sm text-muted-foreground">{t('courses.progress', { a: doneCount, b: c.lessonIds.length })}</span>
                </div>
                <Progress value={(doneCount / c.lessonIds.length) * 100} label={l(c.title)} />
              </li>
            )
          })}
        </ul>
      </section>
    </Container>
  )
}
