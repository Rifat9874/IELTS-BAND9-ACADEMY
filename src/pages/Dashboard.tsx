import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowRight, BarChart3, BookOpen, Flame, NotebookPen, Sparkles } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { EmptyState } from '@/components/common/EmptyState'
import { StatTile } from '@/components/common/StatTile'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useI18n } from '@/i18n'
import { courses, getCourse, getLesson, lessonsFromStage, vocabulary } from '@/content'
import { stages } from '@/content/stages'
import { db } from '@/lib/db'
import { computeStreak, lastNDays } from '@/lib/activity'
import { isDue } from '@/lib/srs'
import { toDateKey } from '@/lib/utils'
import { useActivePlan, useLessonProgressMap, useProfile, useTaskDoneSet } from '@/hooks/useLearner'
import { TaskItem } from '@/features/planner/TaskItem'
import { WeeklyChart } from '@/features/dashboard/WeeklyChart'

function avg(values: number[]) {
  return values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : null
}

export function Dashboard() {
  const { t, l, n, prefs } = useI18n()
  const profile = useProfile()
  const progress = useLessonProgressMap()
  const plan = useActivePlan()
  const done = useTaskDoneSet()
  const data = useLiveQuery(async () => {
    const [activity, attempts, cards, mistakes, recent] = await Promise.all([
      db.activity.toArray(),
      db.attempts.orderBy('createdAt').reverse().toArray(),
      db.cards.toArray(),
      db.mistakes.filter((m) => !m.resolved).count(),
      db.recent.orderBy('viewedAt').reverse().limit(4).toArray(),
    ])
    return { activity, attempts, cards, mistakes, recent }
  }, [])

  if (profile === undefined || !progress || !data || plan === undefined || !done) return null

  const stage = profile?.stage ?? 0
  const days = lastNDays(7)
  const weekly = days.map((d) => ({ date: d, minutes: data.activity.filter((a) => a.date === d).reduce((s, a) => s + a.minutes, 0) }))
  const hasActivity = weekly.some((w) => w.minutes > 0)
  const streak = computeStreak([...new Set(data.activity.map((a) => a.date))])
  const todayMin = weekly[weekly.length - 1]?.minutes ?? 0
  const completedLessons = [...progress.values()].filter((p) => p.completed).length
  const next = lessonsFromStage(stage).find((ls) => !progress.get(ls.id)?.completed)
  const skillAcc = (kind: 'listening' | 'reading') => avg(data.attempts.filter((a) => a.kind === kind).map((a) => a.percent))
  const grammar = getCourse('grammar-essentials')
  const grammarDone = grammar?.lessonIds.filter((id) => progress.get(id)?.completed).length ?? 0
  const cardMap = new Map(data.cards.map((c) => [c.id, c]))
  const dueCards = vocabulary.filter((v) => cardMap.has(v.id) && isDue(cardMap.get(v.id))).length
  const todayTasks = plan?.tasks.filter((tk) => tk.date === toDateKey()) ?? []
  const stageInfo = stages[stage]

  return (
    <Container>
      <PageHeader
        title={profile?.name ? t('dash.welcome', { name: profile.name }) : t('dash.welcomeAnon')}
        crumbs={[{ label: t('nav.dashboard') }]}
        docTitle={t('nav.dashboard')}
        actions={profile && <Button asChild variant="outline" size="sm"><Link to="/onboarding">{t('settings.editProfile')}</Link></Button>}
      />

      {!profile && (
        <div className="mb-8 flex flex-col items-start gap-3 rounded-[var(--radius-panel)] bg-primary p-6 text-primary-foreground sm:flex-row sm:items-center">
          <div className="flex-1">
            <h2 className="text-xl font-semibold">{t('dash.setupTitle')}</h2>
            <p className="mt-1 opacity-90">{t('dash.setupBody')}</p>
          </div>
          <Button asChild variant="accent"><Link to="/onboarding">{t('nav.onboarding')}</Link></Button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatTile label={t('dash.target')} value={profile ? n(profile.targetBand.toFixed(1)) : '—'} />
        <StatTile label={t('dash.stage')} value={stageInfo ? n(stage) : '—'} hint={stageInfo ? l(stageInfo.name) : undefined} />
        {prefs.gamification ? (
          <StatTile label={t('dash.streak')} value={<span className="flex items-center gap-1.5"><Flame className="size-5 text-accent" aria-hidden />{t('dash.streakDays', { n: streak })}</span>} hint={t('dash.goal', { a: todayMin, b: prefs.dailyGoal })} />
        ) : (
          <StatTile label={t('dash.vocabDue')} value={n(dueCards)} />
        )}
        <StatTile label={t('dash.lessonsDone')} value={n(completedLessons)} hint={`/ ${n(courses.reduce((s, c) => s + c.lessonIds.length, 0))}`} />
      </div>
      {prefs.gamification && <Progress className="mt-3" tone="accent" value={(todayMin / prefs.dailyGoal) * 100} label={t('dash.goal', { a: todayMin, b: prefs.dailyGoal })} />}

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-8">
          <section>
            <h2 className="mb-3 text-xl font-semibold">{t('dash.next')}</h2>
            {next ? (
              <Link to={`/lessons/${next.id}`} className="group flex items-center gap-4 rounded-[var(--radius-panel)] border-2 border-secondary bg-surface p-5" data-testid="recommended-lesson">
                <Sparkles className="size-6 shrink-0 text-secondary" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold group-hover:underline">{l(next.title)}</span>
                  <span className="block text-sm text-muted-foreground">{t('common.stage', { n: next.stage })} · {next.cefr} · {t('common.minutes', { n: next.minutes })}</span>
                </span>
                <ArrowRight className="size-5" aria-hidden />
              </Link>
            ) : (
              <p className="text-muted-foreground">{t('dash.allLessonsDone')}</p>
            )}
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-semibold">{t('dash.today')}</h2>
              <Button asChild variant="link"><Link to="/study-planner">{t('nav.planner')}</Link></Button>
            </div>
            {!plan ? (
              <EmptyState icon={BookOpen} title={t('dash.noPlan')}><Button asChild size="sm"><Link to="/study-planner">{t('dash.createPlan')}</Link></Button></EmptyState>
            ) : todayTasks.length === 0 ? (
              <p className="text-muted-foreground">{t('dash.noTasksToday')}</p>
            ) : (
              <ul className="flex flex-col gap-2">{todayTasks.map((tk) => <TaskItem key={tk.id} task={tk} done={done.has(tk.id)} />)}</ul>
            )}
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold">{t('dash.weekly')}</h2>
            {hasActivity ? <WeeklyChart data={weekly} /> : <EmptyState icon={BarChart3} title={t('dash.weeklyEmpty')} />}
          </section>
        </div>

        <div className="flex flex-col gap-8">
          <section className="grid grid-cols-2 gap-3">
            <StatTile label={t('dash.listeningAcc')} value={skillAcc('listening') !== null ? `${n(skillAcc('listening')!)}%` : '—'} hint={skillAcc('listening') === null ? t('dash.noAttempts') : undefined} />
            <StatTile label={t('dash.readingAcc')} value={skillAcc('reading') !== null ? `${n(skillAcc('reading')!)}%` : '—'} hint={skillAcc('reading') === null ? t('dash.noAttempts') : undefined} />
            <StatTile label={t('dash.grammarProgress')} value={`${n(grammarDone)}/${n(grammar?.lessonIds.length ?? 0)}`} />
            <StatTile label={t('dash.vocabDue')} value={n(dueCards)} />
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-semibold">{t('dash.recent')}</h2>
              <Button asChild variant="link"><Link to="/practice-history">{t('common.viewAll')}</Link></Button>
            </div>
            {data.attempts.length === 0 ? (
              <EmptyState icon={BarChart3} title={t('dash.recentEmpty')} />
            ) : (
              <ul className="divide-y divide-border rounded-[var(--radius-panel)] border border-border bg-surface">
                {data.attempts.slice(0, 5).map((a) => (
                  <li key={a.id} className="flex items-center justify-between gap-3 px-4 py-3">
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{a.kind === 'lesson' ? l(getLesson(a.refId)?.title) || a.title : a.title}</span>
                      <span className="text-xs text-muted-foreground">{a.kind}</span>
                    </span>
                    <Badge variant={a.percent >= 70 ? 'success' : a.percent >= 40 ? 'warning' : 'danger'}>{n(a.percent)}%</Badge>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <Link to="/mistakes" className="flex items-center gap-3 rounded-[var(--radius-panel)] border border-border bg-surface p-4 hover:border-secondary">
            <NotebookPen className="size-5 text-danger" aria-hidden />
            <span className="flex-1 font-medium">{t('dash.mistakes')}</span>
            <Badge variant={data.mistakes ? 'danger' : 'neutral'}>{n(data.mistakes)}</Badge>
          </Link>

          {data.recent.length > 0 && (
            <section>
              <h2 className="mb-3 text-xl font-semibold">{t('nav.recentlyViewed')}</h2>
              <ul className="flex flex-col gap-1">
                {data.recent.map((r) => {
                  const lesson = r.id.startsWith('/lessons/') ? getLesson(r.id.replace('/lessons/', '')) : undefined
                  return <li key={r.id}><Link to={r.id} className="text-secondary hover:underline">{lesson ? l(lesson.title) : r.title}</Link></li>
                })}
              </ul>
            </section>
          )}
        </div>
      </div>
    </Container>
  )
}
