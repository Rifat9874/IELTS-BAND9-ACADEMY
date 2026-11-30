import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n'
import { faqs } from '@/content/guide'
import { lessons, listeningExercises, readingPassages, speakingPrompts, vocabulary, writingTasks, allQuestionsOf } from '@/content'
import { diagnosticQuestions } from '@/content/diagnostic'

export function About() {
  const { t } = useI18n()
  const q = lessons.reduce((s, l) => s + l.exercises.length, 0) + readingPassages.reduce((s, r) => s + allQuestionsOf(r.groups).length, 0) + listeningExercises.reduce((s, r) => s + allQuestionsOf(r.groups).length, 0) + diagnosticQuestions.length
  return (
    <Container className="max-w-3xl">
      <PageHeader title={t('about.title')} crumbs={[{ label: t('nav.about') }]} />
      <div className="prose-body text-[1.05rem]">
        <p>{t('about.body1')}</p>
        <p>{t('about.body2')}</p>
      </div>
      <h2 className="mt-10 text-2xl font-semibold">{t('about.principles')}</h2>
      <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
        {([1, 2, 3, 4] as const).map((i) => <li key={i}>{t(`about.p${i}`)}</li>)}
      </ul>
      <h2 className="mt-10 text-2xl font-semibold">{t('about.contentTitle')}</h2>
      <p className="mt-3 text-muted-foreground" data-testid="content-counts">
        {t('about.content', { l: lessons.length, v: vocabulary.length, q, r: readingPassages.length, li: listeningExercises.length, w: writingTasks.length, s: speakingPrompts.length })}
      </p>
      <p className="mt-10 rounded-[var(--radius-control)] bg-surface-2 p-4 text-sm">{t('app.independent')}</p>
    </Container>
  )
}

export function Faq() {
  const { t, l, lang } = useI18n()
  return (
    <Container className="max-w-3xl">
      <PageHeader title={t('nav.faq')} crumbs={[{ label: t('nav.faq') }]} />
      <div className="divide-y divide-border border-y border-border">
        {faqs.map((f, i) => (
          <details key={i} className="py-5" open={i === 0}>
            <summary className="cursor-pointer text-lg font-semibold" lang={lang === 'bn' && f.q.bn ? 'bn' : 'en'}>{l(f.q)}</summary>
            <p className="mt-2 text-muted-foreground" lang={lang === 'bn' && f.a.bn ? 'bn' : 'en'}>{l(f.a)}</p>
          </details>
        ))}
      </div>
    </Container>
  )
}

export function Privacy() {
  const { t } = useI18n()
  return (
    <Container className="max-w-3xl">
      <PageHeader title={t('privacy.title')} crumbs={[{ label: t('nav.privacy') }]} />
      <div className="prose-body text-[1.05rem]">
        {(['privacy.body1', 'privacy.body2', 'privacy.body3', 'privacy.body4', 'privacy.hosting'] as const).map((k) => <p key={k}>{t(k)}</p>)}
      </div>
      <Button asChild variant="outline" className="mt-6"><Link to="/settings">{t('nav.settings')}</Link></Button>
    </Container>
  )
}

export function Disclaimer() {
  const { t } = useI18n()
  return (
    <Container className="max-w-3xl">
      <PageHeader title={t('disc.title')} crumbs={[{ label: t('nav.disclaimer') }]} />
      <div className="prose-body text-[1.05rem]">
        {(['disc.body1', 'disc.body2', 'disc.body3'] as const).map((k) => <p key={k}>{t(k)}</p>)}
      </div>
    </Container>
  )
}

export function NotFound({ message }: { message?: string }) {
  const { t } = useI18n()
  return (
    <Container className="max-w-2xl py-20">
      <PageHeader title={t('notFound.title')} subtitle={message ?? t('notFound.body')} />
      <div className="flex flex-wrap gap-3">
        <Button asChild><Link to="/">{t('notFound.home')}</Link></Button>
        <Button asChild variant="outline"><Link to="/courses"><Compass /> {t('nav.courses')}</Link></Button>
      </div>
    </Container>
  )
}
