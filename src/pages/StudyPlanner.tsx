import { useMemo, useState } from 'react'
import { CalendarCheck, RefreshCw } from 'lucide-react'
import { Container } from '@/components/layout/AppShell'
import { PageHeader } from '@/components/common/PageHeader'
import { Notice } from '@/components/common/Notice'
import { EmptyState } from '@/components/common/EmptyState'
import { Button } from '@/components/ui/button'
import { ChoiceCard, Input, Label, Select } from '@/components/ui/form'
import { Progress } from '@/components/ui/progress'
import { useI18n } from '@/i18n'
import { stages } from '@/content/stages'
import { db, SKILLS, type LearnerProfile, type Skill, type StudyPlan } from '@/lib/db'
import { useActivePlan, useProfile, useTaskDoneSet } from '@/hooks/useLearner'
import { createAndActivatePlan } from '@/features/planner/catalog'
import { TaskItem } from '@/features/planner/TaskItem'
import { parseDateKey, toDateKey } from '@/lib/utils'

const LENGTHS = [7, 30, 60, 90] as const

export function StudyPlanner() {
  const profile = useProfile()
  const plan = useActivePlan()
  const done = useTaskDoneSet()
  if (profile === undefined || plan === undefined || !done) return null
  return <PlannerInner profile={profile ?? undefined} plan={plan ?? undefined} done={done} />
}

function PlannerInner({ profile, plan, done }: { profile?: LearnerProfile; plan?: StudyPlan; done: Set<string> }) {
  const { t, l, n, lang } = useI18n()
  const src = plan?.inputs
  const [stage, setStage] = useState(src?.stage ?? profile?.stage ?? 0)
  const [target, setTarget] = useState(src?.targetBand ?? profile?.targetBand ?? 7)
  const [minutes, setMinutes] = useState(src?.minutesPerDay ?? profile?.minutesPerDay ?? 30)
  const [weak, setWeak] = useState<Skill[]>(src?.weakSkills ?? profile?.weakSkills ?? [])
  const [days, setDays] = useState<number[]>(src?.studyDays ?? profile?.studyDays ?? [0, 1, 2, 3, 4, 6])
  const [examDate, setExamDate] = useState(src?.examDate ?? profile?.examDate ?? '')
  const [length, setLength] = useState<number | 'custom'>(30)
  const [custom, setCustom] = useState(45)
  const [start, setStart] = useState(toDateKey())
  const [showAll, setShowAll] = useState(false)
  const [busy, setBusy] = useState(false)
  const dayNames = lang === 'bn' ? ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const generate = async () => {
    setBusy(true)
    const lengthDays = length === 'custom' ? Math.max(1, Math.min(365, custom)) : length
    const now = Date.now()
    const studyDays = days.length ? days : [0, 1, 2, 3, 4, 5, 6]
    await db.profile.put({
      id: 'me', name: profile?.name, targetBand: target, stage, examDate: examDate || undefined, minutesPerDay: minutes, weakSkills: weak,
      studyDays, diagnosticPercent: profile?.diagnosticPercent, createdAt: profile?.createdAt ?? now, updatedAt: now,
    })
    await createAndActivatePlan({ stage, targetBand: target, minutesPerDay: minutes, weakSkills: weak, studyDays, examDate: examDate || undefined, startDate: start, lengthDays })
    setBusy(false)
    window.setTimeout(() => document.getElementById('plan-view')?.scrollIntoView({ behavior: 'smooth' }), 50)
  }

  const today = toDateKey()
  const byDate = useMemo(() => {
    const m = new Map<string, StudyPlan['tasks']>()
    for (const tk of plan?.tasks ?? []) m.set(tk.date, [...(m.get(tk.date) ?? []), tk])
    return [...m.entries()]
  }, [plan])
  const upcoming = byDate.filter(([d]) => d >= today)
  const past = byDate.filter(([d]) => d < today)
  const doneCount = plan?.tasks.filter((tk) => done.has(tk.id)).length ?? 0
  const fmt = (d: string) => parseDateKey(d).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'short' })
  const requested = length === 'custom' ? custom : length

  return (
    <Container className="max-w-6xl">
      <PageHeader title={t('plan.title')} subtitle={t('plan.subtitle')} crumbs={[{ label: t('nav.planner') }]} />
      <div className="grid gap-10 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <form onSubmit={(e) => { e.preventDefault(); void generate() }} className="flex flex-col gap-5 rounded-[var(--radius-panel)] border border-border bg-surface p-5 lg:self-start">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="p-stage">{t('dash.stage')}</Label>
            <Select id="p-stage" value={stage} onChange={(e) => setStage(Number(e.target.value))}>
              {stages.map((s) => <option key={s.id} value={s.id}>{t('common.stage', { n: s.id })}: {l(s.name)}</option>)}
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="p-target">{t('dash.target')}</Label>
              <Select id="p-target" value={target} onChange={(e) => setTarget(Number(e.target.value))}>
                {[5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9].map((b) => <option key={b} value={b}>{n(b.toFixed(1))}</option>)}
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="p-min">{t('onb.timeQ').replace('?', '')}</Label>
              <Select id="p-min" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} data-testid="planner-minutes">
                {[15, 30, 45, 60, 90, 120].map((m) => <option key={m} value={m}>{t('common.minutes', { n: m })}</option>)}
              </Select>
            </div>
          </div>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">{t('onb.daysLabel')}</legend>
            <div className="flex flex-wrap gap-1.5">
              {dayNames.map((d, i) => {
                const on = days.includes(i)
                return (
                  <label key={i} className={`flex min-h-10 min-w-12 cursor-pointer items-center justify-center rounded-[8px] border px-2 text-sm ${on ? 'border-secondary bg-success-soft font-medium' : 'border-border'}`}>
                    <input type="checkbox" className="sr-only" checked={on} onChange={(e) => setDays(e.target.checked ? [...days, i].sort() : days.filter((x) => x !== i))} />
                    {d}
                  </label>
                )
              })}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">{t('onb.weakQ')}</legend>
            <div className="grid grid-cols-2 gap-1.5">
              {SKILLS.map((s) => <ChoiceCard key={s} name="p-weak" value={s} checked={weak.includes(s)} onChange={(c) => setWeak(c ? [...weak, s] : weak.filter((x) => x !== s))} title={t(`skill.${s}`)} />)}
            </div>
          </fieldset>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="p-start">{t('plan.start')}</Label>
              <Input id="p-start" type="date" value={start} onChange={(e) => setStart(e.target.value || toDateKey())} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="p-exam">{t('onb.examDate')}</Label>
              <Input id="p-exam" type="date" value={examDate} min={start} onChange={(e) => setExamDate(e.target.value)} />
            </div>
          </div>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">{t('plan.length')}</legend>
            <div className="flex flex-wrap gap-1.5">
              {[...LENGTHS, 'custom' as const].map((len) => (
                <label key={len} className={`flex min-h-10 cursor-pointer items-center rounded-[8px] border px-3 text-sm ${length === len ? 'border-secondary bg-success-soft font-medium' : 'border-border'}`}>
                  <input type="radio" name="len" className="sr-only" checked={length === len} onChange={() => setLength(len)} />
                  {len === 'custom' ? t('plan.custom') : t('plan.days', { n: len })}
                </label>
              ))}
            </div>
            {length === 'custom' && (
              <div className="mt-2 flex items-center gap-2">
                <Label htmlFor="p-custom" className="sr-only">{t('plan.customDays')}</Label>
                <Input id="p-custom" type="number" min={1} max={365} value={custom} onChange={(e) => setCustom(Number(e.target.value))} className="w-28" />
                <span className="text-sm text-muted-foreground">{t('plan.customDays')}</span>
              </div>
            )}
          </fieldset>
          <Button type="submit" disabled={busy} data-testid="generate-plan">
            {plan ? <><RefreshCw /> {t('plan.regenerate')}</> : <><CalendarCheck /> {t('plan.generate')}</>}
          </Button>
          {plan && <p className="text-xs text-muted-foreground">{t('plan.keepNote')}</p>}
        </form>

        <section id="plan-view" className="scroll-mt-24">
          {!plan ? (
            <EmptyState icon={CalendarCheck} title={t('plan.empty')} />
          ) : (
            <>
              <div className="rounded-[var(--radius-panel)] bg-surface-2 p-5">
                <p className="text-sm text-muted-foreground">{t('plan.summary', { s: plan.inputs.stage, b: n(plan.inputs.targetBand.toFixed(1)), m: plan.inputs.minutesPerDay })} · {t('plan.days', { n: plan.lengthDays })}</p>
                <p className="mt-2 font-semibold" data-testid="plan-progress">{t('plan.progress', { a: doneCount, b: plan.tasks.length })}</p>
                <Progress className="mt-2" value={(doneCount / Math.max(1, plan.tasks.length)) * 100} label={t('plan.progress', { a: doneCount, b: plan.tasks.length })} />
                {plan.inputs.examDate && plan.lengthDays < requested && <p className="mt-2 text-sm">{t('plan.endsBeforeExam')}</p>}
              </div>
              <div className="mt-6 flex flex-col gap-6">
                {(showAll ? upcoming : upcoming.slice(0, 7)).map(([date, tasks]) => (
                  <div key={date}>
                    <h3 className="mb-2 font-semibold">{date === today ? `${t('plan.today')} · ${fmt(date)}` : fmt(date)}</h3>
                    <ul className="flex flex-col gap-2">
                      {tasks.map((tk) => <TaskItem key={tk.id} task={tk} done={done.has(tk.id)} />)}
                    </ul>
                  </div>
                ))}
                {upcoming.length > 7 && (
                  <Button variant="outline" onClick={() => setShowAll((s) => !s)} className="self-start">{showAll ? t('plan.showLess') : t('plan.showAll')}</Button>
                )}
                {past.length > 0 && (
                  <details>
                    <summary className="cursor-pointer font-semibold">{t('plan.past')} ({n(past.length)})</summary>
                    <div className="mt-3 flex flex-col gap-4">
                      {past.map(([date, tasks]) => (
                        <div key={date}>
                          <h4 className="mb-2 text-sm font-medium text-muted-foreground">{fmt(date)}</h4>
                          <ul className="flex flex-col gap-2">{tasks.map((tk) => <TaskItem key={tk.id} task={tk} done={done.has(tk.id)} />)}</ul>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </div>
              <Notice className="mt-8">{t('plan.keepNote')}</Notice>
            </>
          )}
        </section>
      </div>
    </Container>
  )
}
