import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { ChoiceCard, Input, Label, Select } from '@/components/ui/form'
import { Progress } from '@/components/ui/progress'
import { useI18n } from '@/i18n'
import { stages } from '@/content/stages'
import { db, SKILLS, type LearnerProfile, type Skill } from '@/lib/db'
import { useProfile } from '@/hooks/useLearner'
import { createAndActivatePlan } from '@/features/planner/catalog'
import { toDateKey } from '@/lib/utils'

const TARGETS = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9]
const MINUTES = [15, 30, 45, 60, 90, 120]
const DAY_NAMES_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const DAY_NAMES_BN = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহস্পতি', 'শুক্র', 'শনি']

export function Onboarding() {
  const existing = useProfile()
  if (existing === undefined) return null
  return <OnboardingForm existing={existing ?? undefined} />
}

function OnboardingForm({ existing }: { existing?: LearnerProfile }) {
  const { t, l, n, lang } = useI18n()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const stageParam = params.get('stage')
  const [step, setStep] = useState(stageParam ? 1 : 0)
  const [name, setName] = useState(existing?.name ?? '')
  const [stage, setStage] = useState<number>(stageParam !== null ? Math.min(5, Math.max(0, Number(stageParam) || 0)) : (existing?.stage ?? 0))
  const [target, setTarget] = useState(existing?.targetBand ?? 7)
  const [examDate, setExamDate] = useState(existing?.examDate ?? '')
  const [minutes, setMinutes] = useState(existing?.minutesPerDay ?? 30)
  const [days, setDays] = useState<number[]>(existing?.studyDays ?? [0, 1, 2, 3, 4, 6])
  const [weak, setWeak] = useState<Skill[]>(existing?.weakSkills ?? [])
  const [saving, setSaving] = useState(false)
  const total = 5
  const dayNames = lang === 'bn' ? DAY_NAMES_BN : DAY_NAMES_EN

  const finish = async () => {
    setSaving(true)
    const now = Date.now()
    const profile: LearnerProfile = {
      id: 'me',
      name: name.trim() || undefined,
      targetBand: target,
      stage,
      examDate: examDate || undefined,
      minutesPerDay: minutes,
      weakSkills: weak,
      studyDays: days.length ? days : [0, 1, 2, 3, 4, 5, 6],
      diagnosticPercent: existing?.diagnosticPercent,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    }
    await db.profile.put(profile)
    await createAndActivatePlan({
      stage, targetBand: target, minutesPerDay: minutes, weakSkills: weak, studyDays: profile.studyDays,
      examDate: profile.examDate, startDate: toDateKey(), lengthDays: 30,
    })
    navigate('/dashboard')
  }

  return (
    <Container className="max-w-3xl">
      <PageHeader title={t('onb.title')} subtitle={t('onb.subtitle')} crumbs={[{ label: t('nav.onboarding') }]} />
      <div className="mb-6">
        <div className="mb-2 text-sm text-muted-foreground">{t('onb.stepOf', { a: step + 1, b: total })}</div>
        <Progress value={((step + 1) / total) * 100} label={t('onb.stepOf', { a: step + 1, b: total })} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (step < total - 1) setStep(step + 1)
          else void finish()
        }}
        className="flex flex-col gap-6"
      >
        {step === 0 && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">{t('onb.nameLabel')} <span className="font-normal text-muted-foreground">({t('common.optional')})</span></Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="given-name" />
            <p className="text-sm text-muted-foreground">{t('onb.nameHelp')}</p>
          </div>
        )}

        {step === 1 && (
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-lg font-semibold">{t('onb.levelQ')}</legend>
            <p className="mb-2 text-sm text-muted-foreground">{t('onb.levelHelp')}</p>
            {stages.map((s) => (
              <ChoiceCard key={s.id} type="radio" name="stage" value={String(s.id)} checked={stage === s.id} onChange={() => setStage(s.id)} title={`${l(s.name)} · ${s.cefr}`} description={l(s.description)} />
            ))}
            <Link to="/diagnostic" className="mt-2 text-sm font-medium text-secondary underline-offset-4 hover:underline">{t('onb.notSure')}</Link>
          </fieldset>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <Label htmlFor="target" className="text-lg font-semibold">{t('onb.targetQ')}</Label>
              <Select id="target" value={target} onChange={(e) => setTarget(Number(e.target.value))} className="max-w-xs">
                {TARGETS.map((b) => (
                  <option key={b} value={b}>{n(b.toFixed(1))}</option>
                ))}
              </Select>
              <p className="text-sm text-muted-foreground">{t('onb.targetHelp')}</p>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="exam">{t('onb.examDate')} <span className="font-normal text-muted-foreground">({t('common.optional')})</span></Label>
              <Input id="exam" type="date" value={examDate} min={toDateKey()} onChange={(e) => setExamDate(e.target.value)} className="max-w-xs" />
              <p className="text-sm text-muted-foreground">{t('onb.examDateHelp')}</p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-6">
            <fieldset>
              <legend className="mb-3 text-lg font-semibold">{t('onb.timeQ')}</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {MINUTES.map((m) => (
                  <ChoiceCard key={m} type="radio" name="minutes" value={String(m)} checked={minutes === m} onChange={() => setMinutes(m)} title={t('onb.minutesDay', { n: m })} />
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 font-semibold">{t('onb.daysLabel')}</legend>
              <div className="flex flex-wrap gap-2">
                {dayNames.map((d, i) => {
                  const on = days.includes(i)
                  return (
                    <label key={i} className={`flex min-h-11 min-w-14 cursor-pointer items-center justify-center rounded-[10px] border px-3 ${on ? 'border-secondary bg-success-soft font-medium' : 'border-border'}`}>
                      <input type="checkbox" className="sr-only" checked={on} onChange={(e) => setDays(e.target.checked ? [...days, i].sort() : days.filter((x) => x !== i))} />
                      {d}
                    </label>
                  )
                })}
              </div>
            </fieldset>
          </div>
        )}

        {step === 4 && (
          <fieldset>
            <legend className="mb-1 text-lg font-semibold">{t('onb.weakQ')}</legend>
            <p className="mb-3 text-sm text-muted-foreground">{t('onb.weakHelp')}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {SKILLS.map((s) => (
                <ChoiceCard key={s} name="weak" value={s} checked={weak.includes(s)} onChange={(c) => setWeak(c ? [...weak, s] : weak.filter((x) => x !== s))} title={t(`skill.${s}`)} />
              ))}
            </div>
          </fieldset>
        )}

        <div className="flex justify-between gap-3 border-t border-border pt-5">
          <Button variant="ghost" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>
            <ArrowLeft /> {t('common.back')}
          </Button>
          <Button type="submit" disabled={saving} data-testid="onboarding-next">
            {step < total - 1 ? (<>{t('common.next')} <ArrowRight /></>) : (<><Check /> {t('onb.finish')}</>)}
          </Button>
        </div>
      </form>
    </Container>
  )
}
