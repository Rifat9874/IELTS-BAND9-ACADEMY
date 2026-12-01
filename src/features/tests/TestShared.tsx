import { Link, useSearchParams } from 'react-router-dom'
import { GraduationCap, Timer, Trophy } from 'lucide-react'
import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Notice } from '@/components/common/Notice'
import { useI18n, type TranslationKey } from '@/i18n'
import type { Criterion } from '@/content/examFormat'
import type { Localized } from '@/content/schema'
import { approximateBandFromRaw } from '@/lib/band'
import type { QuizScore } from '@/lib/scoring'
import { cn } from '@/lib/utils'

export type TestSkill = 'listening' | 'reading' | 'writing' | 'speaking'
export type TestMode = 'practice' | 'exam'

/** The mode comes from the URL (?mode=practice|exam) so a test can be bookmarked or shared in either mode. */
export function useTestMode(): [TestMode | null, (m: TestMode | null) => void] {
  const [params, setParams] = useSearchParams()
  const raw = params.get('mode')
  const mode = raw === 'practice' || raw === 'exam' ? raw : null
  const set = (m: TestMode | null) => setParams(m ? { mode: m } : {}, { replace: false })
  return [mode, set]
}

/** A full test in a list, with buttons for both modes. */
export function TestCard({ skill, id, title, description, minutes, best }: {
  skill: TestSkill; id: string; title: string; description: Localized; minutes: number; best?: number
}) {
  const { t, l, n, lang } = useI18n()
  const href = `/${skill}/test/${id}`
  return (
    <li className="flex flex-col rounded-[var(--radius-panel)] border-2 border-secondary/40 bg-surface p-6" data-testid="full-test-card">
      <div className="flex flex-wrap items-center gap-2">
        <GraduationCap className="size-5 text-secondary" aria-hidden />
        <Badge variant="primary">{t('tests.fullTests')}</Badge>
        <Badge variant="outline"><Timer className="size-3" aria-hidden /> {t('common.minutes', { n: minutes })}</Badge>
        {best !== undefined && <Badge variant="success"><Trophy className="size-3" aria-hidden /> {t('tests.best', { p: n(Math.round(best)) })}</Badge>}
      </div>
      <h3 className="mt-3 text-xl font-semibold">{title}</h3>
      <p className="mt-1 flex-1 text-muted-foreground" lang={lang === 'bn' && description.bn ? 'bn' : 'en'}>{l(description)}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button asChild variant="outline"><Link to={`${href}?mode=practice`}>{t('tests.practice')}</Link></Button>
        <Button asChild><Link to={`${href}?mode=exam`}>{t('tests.exam')}</Link></Button>
      </div>
    </li>
  )
}

/** Shown when a test is opened without a mode: explains both and lets the learner choose. */
export function ModeChooser({ skill, onChoose, children }: { skill: TestSkill; onChoose: (m: TestMode) => void; children?: ReactNode }) {
  const { t } = useI18n()
  const card = (m: TestMode) => (
    <div className={cn('flex flex-col rounded-[var(--radius-panel)] border bg-surface p-6', m === 'exam' ? 'border-secondary' : 'border-border')}>
      <h2 className="text-xl font-semibold">{t(m === 'exam' ? 'tests.exam' : 'tests.practice')}</h2>
      <p className="mt-2 flex-1 text-muted-foreground">{t(`tests.${m}Desc.${skill}` as TranslationKey)}</p>
      <Button className="mt-4 self-start" variant={m === 'exam' ? 'primary' : 'outline'} onClick={() => onChoose(m)} data-testid={`choose-${m}`}>
        {t(m === 'exam' ? 'tests.startExam' : 'tests.startPractice')}
      </Button>
    </div>
  )
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-lg font-semibold">{t('tests.chooseMode')}</h2>
      <div className="grid gap-4 md:grid-cols-2">{card('practice')}{card('exam')}</div>
      {children}
    </div>
  )
}

/** Mode badge + switch link shown in a running test's header. */
export function ModeBadge({ mode, onSwitch }: { mode: TestMode; onSwitch: () => void }) {
  const { t } = useI18n()
  return (
    <span className="flex items-center gap-2">
      <Badge variant={mode === 'exam' ? 'primary' : 'outline'} className="h-8 px-3 text-sm">{t(mode === 'exam' ? 'tests.exam' : 'tests.practice')}</Badge>
      <Button variant="ghost" size="sm" onClick={onSwitch}>{t('tests.switchMode')}</Button>
    </span>
  )
}

/** Estimated band for a 40-question Listening or Reading test. */
export function BandEstimate({ score, skill }: { score: QuizScore; skill: 'listening' | 'reading' }) {
  const { t, n } = useI18n()
  if (score.total !== 40) return null
  const band = approximateBandFromRaw(score.correctCount, skill)
  return (
    <div className="mt-3 rounded-[var(--radius-control)] bg-success-soft p-3" data-testid="band-estimate">
      <p className="font-display text-xl font-semibold">{band === null ? t('tests.bandBelow') : t('tests.band', { b: n(band.toFixed(1)) })}</p>
      <p className="mt-1 text-sm text-muted-foreground">{t('tests.bandNote')}</p>
    </div>
  )
}

/** The four public criteria for Writing or Speaking, framed as "no right or wrong answer". */
export function AssessmentCriteria({ title, criteria, className }: { title: string; criteria: Criterion[]; className?: string }) {
  const { t, l, lang } = useI18n()
  return (
    <section className={cn('rounded-[var(--radius-panel)] border border-border bg-surface p-5', className)}>
      <h2 className="font-semibold">{title}</h2>
      <Notice className="mt-3">{t('tests.noRightWrong')}</Notice>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {criteria.map((c) => (
          <li key={c.name} className="rounded-[var(--radius-control)] bg-surface-2 p-3">
            <p className="font-semibold" lang="en">{c.name}</p>
            <p className="mt-1 text-sm text-muted-foreground" lang={lang === 'bn' && c.desc.bn ? 'bn' : 'en'}>{l(c.desc)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
