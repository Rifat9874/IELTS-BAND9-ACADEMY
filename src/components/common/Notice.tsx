import type { ReactNode } from 'react'
import { Info, TriangleAlert } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Notice({ children, tone = 'info', className }: { children: ReactNode; tone?: 'info' | 'warning'; className?: string }) {
  const Icon = tone === 'warning' ? TriangleAlert : Info
  return (
    <div className={cn('flex gap-3 rounded-[var(--radius-control)] p-3 text-sm', tone === 'warning' ? 'bg-warning-soft' : 'bg-surface-2', className)}>
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div className="text-foreground/90">{children}</div>
    </div>
  )
}
