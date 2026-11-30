import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock, Languages, Target, X, Check } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { BookmarkButton } from '@/components/common/BookmarkButton'
import { Notice } from '@/components/common/Notice'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n'
import { getCourse, getLesson } from '@/content'
import { QuizRunner } from '@/features/quiz/QuizRunner'
import { recordAttempt, logActivity } from '@/lib/activity'
import { db } from '@/lib/db'
import { useLessonProgressMap } from '@/hooks/useLearner'
import { useRecentView } from '@/hooks/useRecentView'
import { NotFound } from './StaticPages'

const PASS = 60

export function LessonPage() {
  const { lessonId = '' } = useParams()
  const lesson = getLesson(lessonId)
  const { t, l, n, lang } = useI18n()
  const progressMap = useLessonProgressMap()
  const [showBn, setShowBn] = useState(lang === 'bn')
  useEffect(() => setShowBn(lang === 'bn'), [lang])
  useRecentView(`/lessons/${lessonId}`, lesson?.title.en)

  useEffect(() => {
    if (!lesson) return
    void db.lessonProgress.get(lesson.id).then((p) =>
      db.lessonProgress.put(p ? { ...p, lastViewedAt: Date.now() } : { lessonId: lesson.id, completed: false, bestPercent: 0, attempts: 0, lastViewedAt: Date.now() }),
    )
  }, [lesson])

  if (!lesson) return <NotFound message={t('lesson.notFound')} />
  const course = getCourse(lesson.courseId)
  const progress = progressMap?.get(lesson.id)
  const next = lesson.next ? getLesson(lesson.next) : undefined

  return (
    <Container className="max-w-4xl">
      <PageHeader
        title={l(lesson.title)}
        subtitle={l(lesson.summary)}
        docTitle={lesson.title.en}
        crumbs={[{ label: t('nav.courses'), href: '/courses' }, ...(course ? [{ label: l(course.title), href: `/courses/${course.id}` }] : []), { label: l(lesson.title) }]}
      />
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <Badge variant="outline">{t('common.stage', { n: lesson.stage })}</Badge>
        <Badge variant="outline">{lesson.cefr}</Badge>
        <Badge variant="outline"><Clock className="size-3" aria-hidden /> {t('common.minutes', { n: lesson.minutes })}</Badge>
        {progress?.completed && <Badge variant="success"><CheckCircle2 className="size-3" aria-hidden /> {t('lesson.completedOn', { p: n(Math.round(progress.bestPercent)) })}</Badge>}
        <span className="ml-auto flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowBn((s) => !s)} aria-pressed={showBn} data-testid="toggle-bangla">
            <Languages /> {showBn ? t('lesson.showEn') : t('lesson.showBn')}
          </Button>
          <BookmarkButton kind="lesson" refId={lesson.id} title={lesson.title.en} href={`/lessons/${lesson.id}`} />
        </span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <section className="rounded-[var(--radius-panel)] bg-surface-2 p-5">
          <h2 className="flex items-center gap-2 font-semibold"><Target className="size-4" aria-hidden /> {t('lesson.objectives')}</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {lesson.objectives.map((o, i) => (
              <li key={i} className="flex gap-2">
                <Check className="mt-1 size-4 shrink-0 text-secondary" aria-hidden />
                <span>
                  {o.en}
                  {showBn && o.bn && <span lang="bn" className="block text-sm text-muted-foreground">{o.bn}</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>
        {lesson.prerequisites.length > 0 && (
          <section className="rounded-[var(--radius-panel)] border border-border p-5">
            <h2 className="font-semibold">{t('lesson.prerequisites')}</h2>
            <ul className="mt-3 flex flex-col gap-1.5">
              {lesson.prerequisites.map((id) => {
                const p = getLesson(id)
                return p ? (
                  <li key={id} className="flex items-center gap-2">
                    {progressMap?.get(id)?.completed ? <CheckCircle2 className="size-4 text-success" aria-label={t('common.completed')} /> : <span className="size-4 rounded-full border border-border" aria-hidden />}
                    <Link to={`/lessons/${id}`} className="hover:underline">{l(p.title)}</Link>
                  </li>
                ) : null
              })}
            </ul>
          </section>
        )}
      </div>

      <article className="mt-10 flex flex-col gap-10">
        {lesson.sections.map((s, i) => (
          <section key={i}>
            <h2 className="text-2xl font-semibold">{s.heading.en}</h2>
            {showBn && s.heading.bn && <p lang="bn" className="mt-1 text-lg text-muted-foreground">{s.heading.bn}</p>}
            <div className="prose-body mt-4 text-[1.05rem]">
              {s.body.en.split('\n\n').map((p, j) => <p key={j} className="whitespace-pre-line">{p}</p>)}
            </div>
            {showBn && s.body.bn && (
              <div lang="bn" className="prose-body mt-4 rounded-[var(--radius-control)] border-l-4 border-secondary bg-success-soft/50 p-4 text-[1.02rem]">
                {s.body.bn.split('\n\n').map((p, j) => <p key={j} className="whitespace-pre-line">{p}</p>)}
              </div>
            )}
            {s.examples && s.examples.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-muted-foreground">{t('lesson.examples')}</h3>
                <ul className="mt-2 flex flex-col gap-2">
                  {s.examples.map((ex, j) => (
                    <li key={j} className="rounded-[var(--radius-control)] bg-surface px-4 py-2.5 ring-1 ring-border">
                      <span className="font-medium">{ex.en}</span>
                      {showBn && ex.bn && <span lang="bn" className="block text-sm text-muted-foreground">{ex.bn}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}

        {lesson.mistakes.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold">{t('lesson.mistakes')}</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {lesson.mistakes.map((m, i) => (
                <li key={i} className="grid gap-2 rounded-[var(--radius-control)] border border-border bg-surface p-4 sm:grid-cols-2">
                  <p className="flex gap-2"><X className="mt-1 size-4 shrink-0 text-danger" aria-label={t('lesson.wrong')} /><span className="line-through decoration-danger/60">{m.wrong}</span></p>
                  <p className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-success" aria-label={t('lesson.right')} /><span className="font-medium">{m.right}</span></p>
                  <p className="text-sm text-muted-foreground sm:col-span-2" lang={showBn && m.note.bn ? 'bn' : 'en'}>{showBn && m.note.bn ? m.note.bn : m.note.en}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="practice-h">
          <h2 id="practice-h" className="text-2xl font-semibold">{t('lesson.practice')}</h2>
          <Notice className="mt-3 mb-6">{t('lesson.completeHint')}</Notice>
          <QuizRunner
            key={lesson.id}
            groups={[{ questions: lesson.exercises }]}
            showHints
            savedNote={t('quiz.savedNote')}
            onScored={async (score) => {
              await recordAttempt({ kind: 'lesson', refId: lesson.id, title: lesson.title.en, mode: 'practice', questions: lesson.exercises, score })
              const prev = await db.lessonProgress.get(lesson.id)
              const completed = (prev?.completed ?? false) || score.percent >= PASS
              await db.lessonProgress.put({
                lessonId: lesson.id,
                completed,
                bestPercent: Math.max(prev?.bestPercent ?? 0, score.percent),
                attempts: (prev?.attempts ?? 0) + 1,
                completedAt: prev?.completedAt ?? (completed ? Date.now() : undefined),
                lastViewedAt: Date.now(),
              })
              if (completed && !prev?.completed) await logActivity('lesson', lesson.minutes / 2)
            }}
            footer={
              next ? (
                <Button asChild>
                  <Link to={`/lessons/${next.id}`} data-testid="next-lesson">{t('lesson.next')}: {l(next.title)} <ArrowRight /></Link>
                </Button>
              ) : course ? (
                <Button asChild variant="secondary"><Link to={`/courses/${course.id}`}>{t('lesson.backToCourse')}</Link></Button>
              ) : null
            }
          />
        </section>
      </article>
    </Container>
  )
}
