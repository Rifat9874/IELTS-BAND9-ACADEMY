import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ExternalLink, Search } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { EmptyState } from '@/components/common/EmptyState'
import { Badge } from '@/components/ui/badge'
import { Input, Select } from '@/components/ui/form'
import { useI18n, type TranslationKey } from '@/i18n'
import { resources } from '@/content'
import type { Resource } from '@/content/schema'

const SKILL_OPTIONS: Resource['skills'][number][] = ['official', 'listening', 'reading', 'writing', 'speaking', 'grammar', 'vocabulary', 'pronunciation', 'scoring', 'exam-day']

export function Resources() {
  const { t, l, lang } = useI18n()
  const [params] = useSearchParams()
  const [q, setQ] = useState(params.get('q') ?? '')
  const [skill, setSkill] = useState('all')
  const [level, setLevel] = useState('all')
  const skillLabel = (s: string) => (['listening', 'reading', 'writing', 'speaking', 'grammar', 'vocabulary'].includes(s) ? t(`skill.${s}` as TranslationKey) : t(`res.skill.${s}` as TranslationKey))

  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    return resources.filter(
      (r) =>
        (skill === 'all' || r.skills.includes(skill as Resource['skills'][number])) &&
        (level === 'all' || r.level === level || r.level === 'all') &&
        (!term || `${r.title} ${r.provider} ${r.description.en} ${r.description.bn ?? ''}`.toLowerCase().includes(term)),
    )
  }, [q, skill, level])

  return (
    <Container className="max-w-5xl">
      <PageHeader title={t('res.title')} subtitle={t('res.subtitle')} crumbs={[{ label: t('nav.resources') }]} />
      <div className="mb-6 grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('nav.search')} aria-label={t('nav.search')} className="pl-9" />
        </div>
        <Select value={skill} onChange={(e) => setSkill(e.target.value)} aria-label={t('res.skill')}>
          <option value="all">{t('res.skill')}: {t('common.all')}</option>
          {SKILL_OPTIONS.map((s) => <option key={s} value={s}>{skillLabel(s)}</option>)}
        </Select>
        <Select value={level} onChange={(e) => setLevel(e.target.value)} aria-label={t('res.level')}>
          <option value="all">{t('res.level')}: {t('common.all')}</option>
          {(['beginner', 'intermediate', 'advanced'] as const).map((lv) => <option key={lv} value={lv}>{t(`res.level.${lv}`)}</option>)}
        </Select>
      </div>
      {list.length === 0 ? (
        <EmptyState icon={Search} title={t('res.none')} />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2" data-testid="resource-list">
          {list.map((r) => (
            <li key={r.id} className="flex flex-col rounded-[var(--radius-panel)] border border-border bg-surface p-5">
              <div className="flex flex-wrap gap-1.5">
                <Badge variant={r.access === 'free' ? 'success' : 'warning'}>{t(`res.access.${r.access}`)}</Badge>
                <Badge variant="outline">{t(`res.level.${r.level}`)}</Badge>
                {r.skills.slice(0, 3).map((s) => <Badge key={s} variant="neutral">{skillLabel(s)}</Badge>)}
              </div>
              <h2 className="mt-3 text-lg font-semibold">{r.title}</h2>
              <p className="text-sm text-muted-foreground">{r.provider}</p>
              <p className="mt-2 flex-1" lang={lang === 'bn' && r.description.bn ? 'bn' : 'en'}>{l(r.description)}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-secondary hover:underline">
                  {t('res.open')} <ExternalLink className="size-4" aria-hidden /><span className="sr-only">({t('res.external')})</span>
                </a>
                <span className="text-xs text-muted-foreground">{t('res.verified', { d: r.verified })}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
      <Notice className="mt-8">{t('res.thirdParty')}</Notice>
    </Container>
  )
}
