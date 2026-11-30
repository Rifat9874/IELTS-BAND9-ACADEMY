import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n'
import { bandDescriptions, speakingCriteria, testSections, writingCriteria } from '@/content/guide'
import { resources } from '@/content'

export function Guide() {
  const { t, l, lang } = useI18n()
  const official = resources.filter((r) => ['bc-test-format', 'cambridge-format', 'ielts-sample-questions'].includes(r.id))
  return (
    <Container className="max-w-4xl">
      <PageHeader title={t('guide.title')} subtitle={t('guide.subtitle')} crumbs={[{ label: t('nav.guide') }]} />
      <section>
        <h2 className="text-2xl font-semibold">{t('guide.whatTitle')}</h2>
        <p className="prose-body mt-3 text-[1.05rem]">{t('guide.whatBody')}</p>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">{t('guide.formatTitle')}</h2>
        <div className="mt-4 overflow-hidden rounded-[var(--radius-panel)] border border-border">
          {testSections.map((s, i) => (
            <div key={s.id} className={`grid gap-2 bg-surface p-5 sm:grid-cols-[10rem_1fr] ${i ? 'border-t border-border' : ''}`}>
              <div>
                <h3 className="text-lg font-semibold">{l(s.name)}</h3>
                <p className="text-sm text-muted-foreground">{l(s.time)}</p>
                <p className="text-sm text-muted-foreground">{l(s.questions)}</p>
              </div>
              <p lang={lang === 'bn' && s.detail.bn ? 'bn' : 'en'}>{l(s.detail)}</p>
            </div>
          ))}
        </div>
        <Notice className="mt-4">{t('guide.formatNote')}</Notice>
      </section>
      <section className="mt-12 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold">{t('guide.writingCriteria')}</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {writingCriteria.map((c) => <li key={c.name} className="rounded-[var(--radius-control)] bg-surface-2 px-4 py-2.5"><span className="font-medium">{c.name}</span><span lang="bn" className="block text-sm text-muted-foreground">{c.bn}</span></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold">{t('guide.speakingCriteria')}</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {speakingCriteria.map((c) => <li key={c.name} className="rounded-[var(--radius-control)] bg-surface-2 px-4 py-2.5"><span className="font-medium">{c.name}</span><span lang="bn" className="block text-sm text-muted-foreground">{c.bn}</span></li>)}
          </ul>
        </div>
        <p className="text-sm text-muted-foreground md:col-span-2">{t('guide.criteriaNote')}</p>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">{t('guide.prepTitle')}</h2>
        <ol className="mt-4 flex flex-col gap-3">
          {([1, 2, 3, 4, 5] as const).map((i) => (
            <li key={i} className="flex gap-3"><span className="font-display text-lg font-bold text-secondary">{i}.</span><span>{t(`guide.prep${i}`)}</span></li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild><Link to="/diagnostic">{t('home.diagCta')}</Link></Button>
          <Button asChild variant="outline"><Link to="/band-scores">{t('home.bandsCta')}</Link></Button>
        </div>
      </section>
      <section className="mt-12">
        <p className="font-medium">{t('guide.sources')}</p>
        <ul className="mt-2 flex flex-col gap-1">
          {official.map((r) => <li key={r.id}><a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-secondary hover:underline">{r.title} — {r.provider} <ExternalLink className="size-3.5" aria-hidden /></a></li>)}
        </ul>
      </section>
    </Container>
  )
}

export function BandScores() {
  const { t, l, n, lang } = useI18n()
  return (
    <Container className="max-w-4xl">
      <PageHeader title={t('bands.title')} subtitle={t('bands.subtitle')} crumbs={[{ label: t('nav.bandScores') }]} />
      <section>
        <h2 className="text-2xl font-semibold">{t('bands.scaleTitle')}</h2>
        <ol className="mt-4 overflow-hidden rounded-[var(--radius-panel)] border border-border">
          {bandDescriptions.map((b, i) => (
            <li key={b.band} className={`flex gap-4 bg-surface p-4 ${i ? 'border-t border-border' : ''}`}>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[10px] font-display text-xl font-bold" style={{ background: b.band === 9 ? 'var(--accent)' : `var(--ladder-${Math.max(0, Math.min(5, b.band - 3))})`, color: b.band >= 6 && b.band < 9 ? 'var(--primary-foreground)' : 'var(--foreground)' }}>{n(b.band)}</span>
              <div>
                <h3 className="font-semibold">{lang === 'bn' ? b.bn : b.label}</h3>
                <p className="text-muted-foreground" lang={lang === 'bn' && b.desc.bn ? 'bn' : 'en'}>{l(b.desc)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">{t('bands.overallTitle')}</h2>
        <p className="prose-body mt-3">{t('bands.overallBody')}</p>
        <p className="mt-3 rounded-[var(--radius-control)] bg-surface-2 px-4 py-3 font-medium">{t('bands.example')}</p>
        <Button asChild className="mt-4"><Link to="/band-calculator">{t('home.calcCta')}</Link></Button>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">{t('bands.cefrTitle')}</h2>
        <p className="prose-body mt-3">{t('bands.cefrBody')}</p>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">{t('bands.practiceTitle')}</h2>
        <p className="prose-body mt-3">{t('bands.practiceBody')}</p>
      </section>
    </Container>
  )
}
