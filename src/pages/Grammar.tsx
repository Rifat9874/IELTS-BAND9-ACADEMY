import { Link } from 'react-router-dom'
import { CheckCircle2, Clock3 } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/i18n'
import { grammarTopics } from '@/content/grammarTopics'
import { useLessonProgressMap } from '@/hooks/useLearner'

export function Grammar() {
  const { t, l, lang } = useI18n()
  const progress = useLessonProgressMap()
  const ready = grammarTopics.filter((g) => g.lessonId).length
  return (
    <Container className="max-w-5xl">
      <PageHeader title={t('grammar.title')} subtitle={t('grammar.subtitle')} crumbs={[{ label: t('nav.grammar') }]} />
      <p className="mb-4 text-sm text-muted-foreground">{t('grammar.readyCount', { a: ready, b: grammarTopics.length })}</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {grammarTopics.map((g) => {
          const done = g.lessonId ? progress?.get(g.lessonId)?.completed : false
          const inner = (
            <>
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{g.title.en}</span>
                {g.title.bn && <span lang="bn" className="block text-sm text-muted-foreground">{g.title.bn}</span>}
              </span>
              <Badge variant="outline">{g.level}</Badge>
              {g.lessonId ? (
                done ? <CheckCircle2 className="size-5 text-success" aria-label={t('common.completed')} /> : <Badge variant="success">{t('grammar.ready')}</Badge>
              ) : (
                <Badge variant="neutral"><Clock3 className="size-3" aria-hidden /> {t('grammar.soon')}</Badge>
              )}
            </>
          )
          return (
            <li key={g.id}>
              {g.lessonId ? (
                <Link to={`/lessons/${g.lessonId}`} className="flex min-h-16 items-center gap-3 rounded-[var(--radius-control)] border border-border bg-surface px-4 py-3 hover:border-secondary" lang={lang}>
                  {inner}
                </Link>
              ) : (
                <div className="flex min-h-16 items-center gap-3 rounded-[var(--radius-control)] border border-dashed border-border px-4 py-3 opacity-80">{inner}</div>
              )}
            </li>
          )
        })}
      </ul>
      <p className="mt-6 text-sm text-muted-foreground">{l({ en: 'Several topics link to the lesson that covers them most directly (for example, uncountable nouns are taught in Subject–verb agreement).', bn: 'কয়েকটি বিষয় যে পাঠে সবচেয়ে সরাসরি আলোচিত সেখানে লিংক করা হয়েছে (যেমন অগণনীয় বিশেষ্য Subject–verb agreement পাঠে শেখানো হয়েছে)।' })}</p>
    </Container>
  )
}
