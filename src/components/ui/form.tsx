import { forwardRef, type InputHTMLAttributes, type LabelHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const field = 'w-full rounded-[var(--radius-control)] border border-border bg-surface px-3 text-[0.95rem] placeholder:text-muted-foreground/80 disabled:opacity-60'

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(({ className, ...p }, ref) => (
  <input ref={ref} className={cn(field, 'h-11', className)} {...p} />
))
Input.displayName = 'Input'

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...p }, ref) => (
  <textarea ref={ref} className={cn(field, 'py-2.5 leading-relaxed', className)} {...p} />
))
Textarea.displayName = 'Textarea'

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(({ className, ...p }, ref) => (
  <select ref={ref} className={cn(field, 'h-11 pr-8', className)} {...p} />
))
Select.displayName = 'Select'

export function Label({ className, ...p }: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn('text-sm font-medium', className)} {...p} />
}

/** Large, touch-friendly checkbox/radio option card. */
export function ChoiceCard({
  type = 'checkbox', name, checked, onChange, title, description, value,
}: { type?: 'checkbox' | 'radio'; name: string; checked: boolean; onChange: (checked: boolean) => void; title: string; description?: string; value: string }) {
  return (
    <label className={cn('flex min-h-12 cursor-pointer items-start gap-3 rounded-[var(--radius-control)] border p-3 transition-colors', checked ? 'border-secondary bg-success-soft' : 'border-border bg-surface hover:bg-surface-2')}>
      <input type={type} name={name} value={value} checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 size-4 accent-[var(--secondary)]" />
      <span className="flex flex-col">
        <span className="font-medium">{title}</span>
        {description && <span className="text-sm text-muted-foreground">{description}</span>}
      </span>
    </label>
  )
}
