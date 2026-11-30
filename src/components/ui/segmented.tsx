import { cn } from '@/lib/utils'

/** A group of toggle buttons for switching views (use instead of tabs when there are no tab panels). */
export function Segmented<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: Array<{ value: T; label: string }>; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-[var(--radius-control)] bg-surface-2 p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn('min-h-9 cursor-pointer rounded-[8px] px-3 text-sm font-medium transition-colors', value === o.value ? 'bg-surface text-foreground shadow-sm' : 'text-muted-foreground')}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
