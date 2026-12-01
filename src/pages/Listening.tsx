import { Link, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Headphones } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { BookmarkButton } from '@/components/common/BookmarkButton'
import { Notice } from '@/components/common/Notice'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/i18n'
import { allQuestionsOf, getListening, listeningExercises, listeningTests } from '@/content'
import { ExamFormat } from '@/components/common/ExamFormat'
import { TestCard } from '@/features/tests/TestShared'
import { ListeningExerciseView } from '@/features/listening/ListeningExerciseView'
import { db } from '@/lib/db'
import { useRecentView } from '@/hooks/useRecentView'
import { NotFound } from './StaticPages'

export function ListeningList() {
  const { t, l, n } = useI18n()
  const best = useLiveQuery(async () => {
    const all = await db.attempts.where('kind').equals('listening').toArray()
    const m = new Map<string, number>()
    for (const a of all) m.set(a.refId, Math.max(m.get(a.refId) ?? 0, a.percent))
    return m
  }, [])
  return (
    <Container className="max-w-5xl">
      <PageHeader title={t('listen.title')} subtitle={t('listen.subtitle')} crumbs={[{ label: t('nav.listening') }]} />
      <Notice className="mb-6">{t('listen.synthNote')}</Notice>
      <ExamFormat skill="listening" className="mb-8" />
      <h2 className="text-2xl font-semibold">{t('tests.fullTests')}</h2>
      <p className="mt-1 mb-4 text-muted-foreground">{t('tests.fullTestsDesc')}</p>
      <ul className="mb-10 grid gap-4 md:grid-cols-2">
        {listeningTests.map((test) => (
          <TestCard key={test.id} skill="listening" id={test.id} title={test.title} description={test.description} minutes={30} best={best?.get(test.id)} />
        ))}
      </ul>
      <h2 className="text-2xl font-semibold">{t('tests.drills')}</h2>
      <p className="mt-1 mb-4 text-muted-foreground">{t('tests.drillsDesc')}</p>
      <ul className="grid gap-4 md:grid-cols-2">
        {listeningExercises.map((ex) => (
          <li key={ex.id}>
            <Link to={`/listening/${ex.id}`} className="flex h-full flex-col rounded-[var(--radius-panel)] border border-border bg-surface p-6 hover:border-secondary">
              <div className="flex items-center gap-2">
                <Headphones className="size-5 text-secondary" aria-hidden />
                <Badge variant="outline">{t('listen.part', { n: ex.part })}</Badge>
                {ex.format && <Badge variant="outline">{t(`lt.format.${ex.format}`)}</Badge>}
                <Badge variant="outline">{ex.level}</Badge>
                {best?.has(ex.id) && <Badge variant="success">{t('common.accuracy')}: {n(Math.round(best.get(ex.id) ?? 0))}%</Badge>}
              </div>
              <h2 className="mt-3 text-xl font-semibold">{ex.title}</h2>
              <p className="mt-1 flex-1 text-muted-foreground">{l(ex.context)}</p>
              <p className="mt-3 text-sm text-muted-foreground">{t('common.questions', { n: allQuestionsOf(ex.groups).length })}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  )
}

export function ListeningPractice() {
  const { id = '' } = useParams()
  const { t, l } = useI18n()
  const ex = getListening(id)
  useRecentView(`/listening/${id}`, ex?.title)
  if (!ex) return <NotFound />
  return (
    <Container>
      <PageHeader
        title={ex.title}
        subtitle={l(ex.context)}
        docTitle={ex.title}
        crumbs={[{ label: t('nav.listening'), href: '/listening' }, { label: ex.title }]}
        actions={<BookmarkButton kind="listening" refId={ex.id} title={ex.title} href={`/listening/${ex.id}`} />}
      />
      <p className="mb-6 text-sm text-muted-foreground">{t('common.practiceMode')}: {t('common.practiceModeDesc')} <Link to="/mock-tests" className="text-secondary underline">{t('common.examMode')}</Link></p>
      <ListeningExerciseView ex={ex} mode="practice" />
    </Container>
  )
}
