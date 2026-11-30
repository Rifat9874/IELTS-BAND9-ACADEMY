import { useState } from 'react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { Input, Label, Select } from '@/components/ui/form'
import { useI18n } from '@/i18n'
import { approximateBandFromRaw, overallBand } from '@/lib/band'

const BANDS = Array.from({ length: 19 }, (_, i) => i / 2)
const SECTIONS = ['listening', 'reading', 'writing', 'speaking'] as const

export function BandCalculator() {
  const { t, n } = useI18n()
  const [vals, setVals] = useState<Record<(typeof SECTIONS)[number], number>>({ listening: 6.5, reading: 6.5, writing: 5, speaking: 7 })
  const result = overallBand(vals.listening, vals.reading, vals.writing, vals.speaking)
  const [raw, setRaw] = useState<{ listening: string; reading: string }>({ listening: '', reading: '' })

  const rawBand = (skill: 'listening' | 'reading') => {
    const v = raw[skill]
    if (v === '') return null
    const num = Number(v)
    if (!Number.isInteger(num) || num < 0 || num > 40) return 'invalid'
    const b = approximateBandFromRaw(num, skill)
    return b === null ? t('calc.below') : t('calc.approx', { b: n(b.toFixed(1)) })
  }

  return (
    <Container className="max-w-4xl">
      <PageHeader title={t('calc.title')} subtitle={t('calc.subtitle')} crumbs={[{ label: t('nav.bandCalculator') }]} />
      <section className="grid gap-6 rounded-[var(--radius-panel)] border border-border bg-surface p-6 md:grid-cols-[1fr_auto]">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {SECTIONS.map((s) => (
            <div key={s} className="flex flex-col gap-1.5">
              <Label htmlFor={`band-${s}`}>{t(`skill.${s}`)}</Label>
              <Select id={`band-${s}`} value={vals[s]} onChange={(e) => setVals({ ...vals, [s]: Number(e.target.value) })}>
                {BANDS.map((b) => <option key={b} value={b}>{n(b.toFixed(1))}</option>)}
              </Select>
            </div>
          ))}
        </div>
        <div className="flex min-w-44 flex-col items-center justify-center rounded-[var(--radius-control)] bg-primary p-5 text-primary-foreground" aria-live="polite" data-testid="overall-band">
          <span className="text-sm opacity-80">{t('calc.overall')}</span>
          <span className="font-display text-5xl font-bold">{n(result.overall.toFixed(1))}</span>
        </div>
        <div className="md:col-span-2">
          <p className="font-medium">{t('calc.average', { n: n(result.average.toFixed(3).replace(/0+$/, '').replace(/\.$/, '')) })}</p>
          <p className="mt-1 text-muted-foreground">{t(`calc.rule.${result.rule}`)}</p>
          <p className="mt-3 text-xs text-muted-foreground">{t('calc.official')}</p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">{t('calc.rawTitle')}</h2>
        <Notice className="mt-3">{t('calc.rawHelp')}</Notice>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {(['listening', 'reading'] as const).map((s) => {
            const r = rawBand(s)
            return (
              <div key={s} className="rounded-[var(--radius-panel)] border border-border bg-surface p-5">
                <Label htmlFor={`raw-${s}`}>{t(`skill.${s}`)} — {t('calc.raw')}</Label>
                <Input id={`raw-${s}`} type="number" inputMode="numeric" min={0} max={40} value={raw[s]} onChange={(e) => setRaw({ ...raw, [s]: e.target.value })} className="mt-2" aria-invalid={r === 'invalid'} />
                <p className="mt-3 font-semibold" aria-live="polite">{r === 'invalid' ? '0–40' : r}</p>
              </div>
            )
          })}
        </div>
      </section>
    </Container>
  )
}
