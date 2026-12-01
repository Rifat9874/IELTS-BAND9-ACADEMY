import { CheckCircle2, ClipboardList } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/i18n'
import { examFormat } from '@/content/examFormat'

/** "What this section of the real test looks like" — shown at the top of each skill page. */
export function ExamFormat({ skill, className }: { skill: keyof typeof examFormat; className?: string }) {
  const { t, l, lang } = useI18n()
  const f = examFormat[skill]
  const langOf = (v: { bn?: string }) => (lang === 'bn' && v.bn ? 'bn' : 'en')
  return (
    <details className={`group rounded-[var(--radius-panel)] border border-border bg-surface ${className ?? ''}`} open>
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 p-5">
        <ClipboardList className="size-5 text-secondary" aria-hidden />
        <h2 className="mr-auto text-lg font-semibold">{t('format.title')}</h2>
        <Badge variant="outline" lang={langOf(f.time)}>{l(f.time)}</Badge>
        <Badge variant="outline" lang={langOf(f.questions)}>{l(f.questions)}</Badge>
      </summary>
      <div className="flex flex-col gap-5 border-t border-border p-5">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {f.parts.map((p, i) => (
            <li key={i} className="rounded-[var(--radius-control)] bg-surface-2 p-3">
              <p className="font-semibold" lang={langOf(p.name)}>{l(p.name)}</p>
              <p className="mt-1 text-sm text-muted-foreground" lang={langOf(p.detail)}>{l(p.detail)}</p>
            </li>
          ))}
        </ol>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold">{t('format.types')}</h3>
            <ul className="mt-2 flex flex-wrap gap-1.5" lang="en">
              {f.types.map((x) => <li key={x}><Badge variant="neutral" className="text-sm">{x}</Badge></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">{t('format.keyPoints')}</h3>
            <ul className="mt-2 flex flex-col gap-1.5 text-sm">
              {f.keyPoints.map((k, i) => (
                <li key={i} className="flex gap-2" lang={langOf(k)}>
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                  <span>{l(k)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </details>
  )
}
