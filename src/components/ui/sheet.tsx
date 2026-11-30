import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Sheet({ open, onOpenChange, title, children, side = 'left', closeLabel }: { open: boolean; onOpenChange: (o: boolean) => void; title: string; children: ReactNode; side?: 'left' | 'top'; closeLabel: string }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
        <Dialog.Content
          className={cn(
            'fixed z-50 flex flex-col bg-surface shadow-xl focus:outline-none',
            side === 'left' ? 'inset-y-0 left-0 w-[86vw] max-w-sm' : 'inset-x-0 top-0 max-h-[85vh] sm:top-16 sm:left-1/2 sm:max-w-xl sm:-translate-x-1/2 sm:rounded-[var(--radius-panel)]',
          )}
          aria-describedby={undefined}
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <Dialog.Title className="font-display text-lg font-semibold">{title}</Dialog.Title>
            <Dialog.Close className="rounded-md p-2 hover:bg-surface-2" aria-label={closeLabel}>
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <div className="flex-1 overflow-y-auto">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
