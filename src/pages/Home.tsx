import { Link } from 'react-router-dom'
import { BookOpen, ExternalLink, Headphones, Mic, PenLine } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { stages } from '@/content/stages'
import { faqs } from '@/content/guide'
import { resources } from '@/content/resources'
import { demoQuestions } from '@/content/demo'
import { QuizRunner } from '@/features/quiz/QuizRunner'

function BandLadder() {
  const { l, t, n } = useI18n()
  return (
    <figure className="relative" aria-labelledby="ladder-caption">
      <ol className="flex flex-col-reverse gap-2.5">
        {stages.map((s, i) => (
          <li key={s.id}>
            <Link
              to={`/roadmap#stage-${s.id}`}
              className="ladder-rung group flex h-14 items-center justify-between gap-3 rounded-[12px] px-4 transition-[filter] hover:brightness-110 sm:h-[3.75rem]"
              style={{
                width: `${52 + i * 9.6}%`,
                background: `var(--ladder-${i})`,
                color: i >= 3 ? 'var(--primary-foreground)' : 'var(--foreground)',
                animationDelay: `${120 + i * 90}ms`,
              }}
            >
              <span className="min-w-0">
                <span className="block truncate text-[0.95rem] leading-tight font-semibold">{l(s.name)}</span>
                <span className="block text-xs">{t('common.stage', { n: s.id })} · {s.cefr}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="absolute -top-3 right-0 flex size-16 flex-col items-center justify-center rounded-full bg-accent text-accent-foreground shadow-md sm:size-20" aria-hidden>
        <span className="text-[0.65rem] leading-none font-medium">Band</span>
        <span className="font-display text-2xl leading-none font-bold sm:text-3xl">{n(9)}</span>
      </div>
      <figcaption id="ladder-caption" className="mt-4 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{t('home.ladderTitle')}.</span> {t('home.ladderBody')}
      </figcaption>
    </figure>
  )
}

const SKILLS = [
  { key: 'listening', icon: Headphones, href: '/listening' },
  { key: 'reading', icon: BookOpen, href: '/reading' },
  { key: 'writing', icon: PenLine, href: '/writing' },
  { key: 'speaking', icon: Mic, href: '/speaking' },
] as const

const ROUTINE = [
  { key: 'home.routine1', min: 10, color: 'var(--ladder-1)' },
  { key: 'home.routine2', min: 20, color: 'var(--ladder-3)' },
  { key: 'home.routine3', min: 20, color: 'var(--secondary)' },
  { key: 'home.routine4', min: 10, color: 'var(--accent)' },
] as const

export function Home() {
  const { t, l, n, lang } = useI18n()
  useDocumentTitle('', t('home.subtitle'))


  const featured = resources.filter((r) => ['bc-practice-tests', 'learnenglish', 'write-and-improve'].includes(r.id))

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-10 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pt-16">
        <div>
          <h1 className="text-[2.6rem] leading-[1.05] font-bold sm:text-6xl lg:text-[4.1rem]">{t('home.title')}</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">{t('home.subtitle')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/onboarding" data-testid="cta-start">{t('home.ctaStart')}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/reading">{t('home.ctaPractice')}</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{t('home.noAccount')}</p>
        </div>
        <BandLadder />
      </section>

      {/* Skills */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold">{t('home.skillsTitle')}</h2>
          <div className="mt-8 grid gap-x-10 gap-y-2 md:grid-cols-2">
            {SKILLS.map(({ key, icon: Icon, href }) => (
              <Link key={key} to={href} className="group flex gap-4 rounded-[14px] p-4 -mx-4 hover:bg-surface-2">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-surface-2 group-hover:bg-background">
                  <Icon className="size-5 text-secondary" aria-hidden />
                </span>
                <span>
                  <span className="block text-lg font-semibold group-hover:underline">{t(`skill.${key}`)}</span>
                  <span className="mt-0.5 block text-muted-foreground">{t(`home.skill.${key}`)}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnostic + how it works */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="rounded-[var(--radius-panel)] bg-primary p-7 text-primary-foreground">
          <h2 className="text-2xl font-bold">{t('home.diagTitle')}</h2>
          <p className="mt-3 opacity-90">{t('home.diagBody')}</p>
          <Button asChild variant="accent" className="mt-6">
            <Link to="/diagnostic">{t('home.diagCta')}</Link>
          </Button>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{t('home.howTitle')}</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2">
            {([1, 2, 3, 4] as const).map((i) => (
              <li key={i} className="flex gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-secondary font-display font-semibold text-secondary">{n(i)}</span>
                <div>
                  <h3 className="font-semibold">{t(`home.how${i}`)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t(`home.how${i}Body`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Routine + bands */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">{t('home.routineTitle')}</h2>
          <p className="mt-2 text-muted-foreground">{t('home.routineBody')}</p>
          <div className="mt-6 flex h-4 overflow-hidden rounded-full" aria-hidden>
            {ROUTINE.map((r) => (
              <div key={r.key} style={{ width: `${(r.min / 60) * 100}%`, background: r.color }} />
            ))}
          </div>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {ROUTINE.map((r) => (
              <li key={r.key} className="flex items-center gap-3">
                <span className="size-3 rounded-full" style={{ background: r.color }} aria-hidden />
                <span className="flex-1">{t(r.key)}</span>
                <span className="text-sm text-muted-foreground tabular-nums">{t('common.minutes', { n: r.min })}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{t('home.bandsTitle')}</h2>
          <p className="mt-2 text-muted-foreground">{t('home.bandsBody')}</p>
          <div className="mt-5 grid grid-cols-10 gap-1" aria-hidden>
            {Array.from({ length: 10 }, (_, b) => (
              <div key={b} className="flex flex-col items-center gap-1">
                <div className="w-full rounded-[4px]" style={{ height: `${10 + b * 6}px`, background: b === 9 ? 'var(--accent)' : `var(--ladder-${Math.min(5, Math.floor(b / 1.8))})` }} />
                <span className="text-xs text-muted-foreground tabular-nums">{n(b)}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="outline"><Link to="/band-scores">{t('home.bandsCta')}</Link></Button>
            <Button asChild variant="ghost"><Link to="/band-calculator">{t('home.calcCta')}</Link></Button>
          </div>
        </div>
      </section>

      {/* Demo */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-2xl font-bold">{t('home.demoTitle')}</h2>
            <p className="mt-2 text-muted-foreground">{t('home.demoBody')}</p>
          </div>
          <QuizRunner groups={[{ questions: demoQuestions }]} savedNote={t('quiz.demoNote')} />
        </div>
      </section>

      {/* Resources + FAQ */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">{t('home.resourcesTitle')}</h2>
          <p className="mt-2 text-muted-foreground">{t('home.resourcesBody')}</p>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {featured.map((r) => (
              <li key={r.id}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-start justify-between gap-4 py-4 hover:text-secondary">
                  <span>
                    <span className="block font-semibold">{r.title}</span>
                    <span className="block text-sm text-muted-foreground">{r.provider} · {t(`res.access.${r.access}`)}</span>
                  </span>
                  <ExternalLink className="mt-1 size-4 shrink-0" aria-label={t('res.external')} />
                </a>
              </li>
            ))}
          </ul>
          <Button asChild variant="link" className="mt-3"><Link to="/resources">{t('common.viewAll')}</Link></Button>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{t('home.faqTitle')}</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {faqs.slice(0, 4).map((f, i) => (
              <details key={i} className="group py-4">
                <summary className="cursor-pointer list-none font-semibold marker:hidden" lang={lang === 'bn' && f.q.bn ? 'bn' : 'en'}>{l(f.q)}</summary>
                <p className="mt-2 text-muted-foreground" lang={lang === 'bn' && f.a.bn ? 'bn' : 'en'}>{l(f.a)}</p>
              </details>
            ))}
          </div>
          <Button asChild variant="link" className="mt-3"><Link to="/faq">{t('home.faqMore')}</Link></Button>
        </div>
      </section>
    </>
  )
}
