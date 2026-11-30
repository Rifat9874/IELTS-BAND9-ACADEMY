import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, Circle, Clock } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useI18n } from '@/i18n'
import { courses, getCourse, getLesson } from '@/content'
import { useLessonProgressMap } from '@/hooks/useLearner'
import { NotFound } from './StaticPages'

export function Courses() {
  const { t, l } = useI18n()
  const progress = useLessonProgressMap()
  return (
    <Container>
      <PageHeader title={t('courses.title')} subtitle={t('courses.subtitle')} crumbs={[{ label: t('nav.courses') }]} />
      <div className="grid gap-5 lg:grid-cols-3">
        {courses.map((c) => {
          const done = c.lessonIds.filter((id) => progress?.get(id)?.completed).length
          return (
            <Link key={c.id} to={`/courses/${c.id}`} className="group flex flex-col rounded-[var(--radius-panel)] border border-border bg-surface p-6 hover:border-secondary">
              <Badge variant="outline" className="self-start">{t('common.stage', { n: c.stage })}+</Badge>
              <h2 className="mt-3 text-xl font-semibold group-hover:underline">{l(c.title)}</h2>
              <p className="mt-2 flex-1 text-muted-foreground">{l(c.description)}</p>
              <div className="mt-5">
                <div className="mb-1.5 flex justify-between text-sm text-muted-foreground">
                  <span>{t('courses.lessons', { n: c.lessonIds.length })}</span>
                  <span>{t('courses.progress', { a: done, b: c.lessonIds.length })}</span>
                </div>
                <Progress value={(done / c.lessonIds.length) * 100} label={t('courses.progress', { a: done, b: c.lessonIds.length })} />
              </div>
            </Link>
          )
        })}
      </div>
    </Container>
  )
}

export function CourseDetail() {
  const { courseId = '' } = useParams()
  const { t, l, n } = useI18n()
  const course = getCourse(courseId)
  const progress = useLessonProgressMap()
  if (!course) return <NotFound message={t('courses.notFound')} />
  const lessons = course.lessonIds.map(getLesson).filter((x) => !!x)
  const firstOpen = lessons.find((ls) => !progress?.get(ls.id)?.completed) ?? lessons[0]
  const done = lessons.filter((ls) => progress?.get(ls.id)?.completed).length

  return (
    <Container className="max-w-4xl">
      <PageHeader
        title={l(course.title)}
        subtitle={l(course.description)}
        crumbs={[{ label: t('nav.courses'), href: '/courses' }, { label: l(course.title) }]}
        actions={firstOpen && <Button asChild><Link to={`/lessons/${firstOpen.id}`}>{done ? t('common.continue') : t('courses.startCourse')}</Link></Button>}
      />
      <Progress className="mb-6" value={(done / lessons.length) * 100} label={t('courses.progress', { a: done, b: lessons.length })} />
      <ol className="divide-y divide-border rounded-[var(--radius-panel)] border border-border bg-surface">
        {lessons.map((ls, i) => {
          const p = progress?.get(ls.id)
          return (
            <li key={ls.id}>
              <Link to={`/lessons/${ls.id}`} className="flex items-center gap-4 p-4 hover:bg-surface-2 sm:p-5">
                <span className="w-6 text-center font-display text-lg font-semibold text-muted-foreground tabular-nums">{n(i + 1)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{l(ls.title)}</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{l(ls.summary)}</span>
                  <span className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="outline">{ls.cefr}</Badge>
                    <span className="flex items-center gap-1"><Clock className="size-3" aria-hidden />{t('common.minutes', { n: ls.minutes })}</span>
                    {p && p.attempts > 0 && <span>{t('lesson.completedOn', { p: n(Math.round(p.bestPercent)) })}</span>}
                  </span>
                </span>
                {p?.completed ? <CheckCircle2 className="size-6 text-success" aria-label={t('common.completed')} /> : <Circle className="size-6 text-border" aria-label={t('common.notStarted')} />}
              </Link>
            </li>
          )
        })}
      </ol>
    </Container>
  )
}
