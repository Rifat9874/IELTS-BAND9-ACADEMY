import type { Localized } from '@/content/schema'
import { useI18n } from '@/i18n'

/** Renders multi-paragraph bilingual text. In Bangla mode, shows Bangla if available, else English. */
export function Paragraphs({ value, className }: { value: Localized; className?: string }) {
  const { l, lang } = useI18n()
  const text = l(value)
  const isBn = lang === 'bn' && !!value.bn
  return (
    <div className={className} lang={isBn ? 'bn' : 'en'}>
      {text.split('\n\n').map((p, i) => (
        <p key={i} className="whitespace-pre-line">{p}</p>
      ))}
    </div>
  )
}
