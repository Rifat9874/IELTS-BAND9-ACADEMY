import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export function EmptyState({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-[var(--radius-panel)] border border-dashed border-border bg-surface p-6">
      <Icon className="size-6 text-muted-foreground" aria-hidden />
      <p className="max-w-prose text-muted-foreground">{title}</p>
      {children}
    </div>
  )
}
