import { cn } from '@/lib/utils'

export function Progress({ value, className, label, tone = 'secondary' }: { value: number; className?: string; label: string; tone?: 'secondary' | 'primary' | 'accent' }) {
  const v = Math.max(0, Math.min(100, value))
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v)} className={cn('h-2 w-full overflow-hidden rounded-full bg-muted', className)}>
      <div className={cn('h-full rounded-full transition-[width] duration-500', tone === 'secondary' && 'bg-secondary', tone === 'primary' && 'bg-primary', tone === 'accent' && 'bg-accent')} style={{ width: `${v}%` }} />
    </div>
  )
}
