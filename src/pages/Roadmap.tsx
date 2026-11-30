import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/i18n'
import { stages } from '@/content/stages'
import { getCourse } from '@/content'
import { useProfile } from '@/hooks/useLearner'
import { NAV_GROUPS } from '@/components/layout/nav'
import { cn } from '@/lib/utils'

const practiceLabel = (href: string) => NAV_GROUPS.flatMap((g) => g.items).find((i) => href.startsWith(i.href))

export function Roadmap() {
  const { t, l, n } = useI18n()
  const profile = useProfile()
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) window.setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 100)
  }, [hash])

  return (
    <Container className="max-w-5xl">
      <PageHeader title={t('roadmap.title')} subtitle={t('roadmap.subtitle')} crumbs={[{ label: t('nav.roadmap') }]} />
      <Notice className="mb-10">{t('roadmap.cefrNote')}</Notice>
      <ol className="relative flex flex-col gap-6 border-l-2 border-border pl-6 sm:pl-10">
        {stages.map((s) => {
          const mine = profile?.stage === s.id
          return (
            <li key={s.id} id={`stage-${s.id}`} className="relative scroll-mt-24">
              <span
                className={cn('absolute top-5 -left-[2.15rem] flex size-9 items-center justify-center rounded-full font-display font-bold sm:-left-[3.15rem]', mine ? 'bg-accent text-accent-foreground' : 'text-primary-foreground')}
                style={mine ? undefined : { background: `var(--ladder-${Math.max(2, s.id)})` }}
                aria-hidden
              >
                {n(s.id)}
              </span>
              <div className={cn('rounded-[var(--radius-panel)] border bg-surface p-6', mine ? 'border-accent' : 'border-border')}>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-semibold">{t('common.stage', { n: s.id })}: {l(s.name)}</h2>
                  <Badge variant="outline">{s.cefr}</Badge>
                  {mine && <Badge variant="warning">{t('roadmap.youAreHere')}</Badge>}
                </div>
                <p className="mt-2 text-muted-foreground">{l(s.description)}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div>
                    <h3 className="text-sm font-semibold">{t('roadmap.topics')}</h3>
                    <ul className="mt-1.5 list-disc pl-4 text-sm text-muted-foreground">
                      {s.topics.map((tp, i) => <li key={i}>{l(tp)}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{t('roadmap.courses')}</h3>
                    <ul className="mt-1.5 flex flex-col gap-1 text-sm">
                      {s.courseIds.map((id) => {
                        const c = getCourse(id)
                        return c ? <li key={id}><Link to={`/courses/${id}`} className="text-secondary hover:underline">{l(c.title)}</Link></li> : null
                      })}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{t('roadmap.practice')}</h3>
                    <ul className="mt-1.5 flex flex-col gap-1 text-sm">
                      {s.practice.map((href) => {
                        const item = practiceLabel(href)
                        return <li key={href}><Link to={href} className="text-secondary hover:underline">{item ? t(item.key) : href}</Link></li>
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </Container>
  )
}
