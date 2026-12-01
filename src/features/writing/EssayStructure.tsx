import { CheckCircle2, Circle } from 'lucide-react'
import { useI18n, type TranslationKey } from '@/i18n'
import { cn, countWords } from '@/lib/utils'

const SLOTS = ['intro', 'arg1', 'arg2', 'conclusion'] as const

export function splitParagraphs(text: string): string[] {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
}

/** Live four-paragraph map for a Task 2 essay: Introduction → Argument 1 → Argument 2 → Conclusion. */
export function EssayStructure({ text, className }: { text: string; className?: string }) {
  const { t, n } = useI18n()
  const paras = splitParagraphs(text)
  const extra = Math.max(0, paras.length - SLOTS.length)
  return (
    <section className={cn('rounded-[var(--radius-panel)] border border-border bg-surface p-4', className)} aria-live="polite" data-testid="essay-structure">
      <h3 className="font-semibold">{t('wt.structure')}</h3>
      <p className="mt-1 text-xs text-muted-foreground">{t('wt.structureHelp')}</p>
      <ol className="mt-3 grid gap-2 sm:grid-cols-2">
        {SLOTS.map((slot, i) => {
          // With more than four paragraphs, the last one is still the conclusion.
          const para = slot === 'conclusion' && paras.length > SLOTS.length ? paras[paras.length - 1] : paras[i]
          const done = !!para
          return (
            <li key={slot} className={cn('flex gap-2 rounded-[var(--radius-control)] border p-2.5', done ? 'border-success bg-success-soft' : 'border-border')}>
              {done ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden /> : <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />}
              <div className="min-w-0">
                <p className="text-sm font-semibold">
                  {t(`wt.para.${slot}` as TranslationKey)}{' '}
                  <span className="font-normal text-muted-foreground">· {done ? t('write.words', { n: countWords(para) }) : t('wt.para.missing')}</span>
                </p>
                <p className="text-xs text-muted-foreground">{t(`wt.para.${slot}Hint` as TranslationKey)}</p>
              </div>
            </li>
          )
        })}
      </ol>
      {extra > 0 && <p className="mt-2 text-sm text-danger">{t('wt.para.extra', { n: n(extra) })}</p>}
    </section>
  )
}
