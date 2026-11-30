import { Pause, Play, RotateCcw, Timer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n'
import { cn, formatSeconds } from '@/lib/utils'

export function TimerDisplay({
  seconds, running, onStart, onPause, onReset, mode = 'remaining', warnBelow = 120, compact,
}: { seconds: number; running: boolean; onStart?: () => void; onPause?: () => void; onReset?: () => void; mode?: 'remaining' | 'elapsed'; warnBelow?: number; compact?: boolean }) {
  const { t, n } = useI18n()
  const warn = mode === 'remaining' && seconds <= warnBelow
  return (
    <div className="flex items-center gap-2">
      <div
        className={cn('flex items-center gap-2 rounded-[var(--radius-control)] px-3 py-1.5 font-display text-lg font-semibold tabular-nums', warn ? 'bg-danger-soft text-danger' : 'bg-surface-2')}
        role="timer"
        aria-label={mode === 'remaining' ? t('timer.remaining') : t('timer.elapsed')}
      >
        <Timer className="size-4" aria-hidden />
        {n(formatSeconds(seconds))}
      </div>
      {onStart && onPause && (
        <Button variant="outline" size={compact ? 'icon' : 'sm'} onClick={running ? onPause : onStart} aria-label={running ? t('timer.pause') : t('timer.start')}>
          {running ? <Pause /> : <Play />}
          {!compact && (running ? t('timer.pause') : t('timer.start'))}
        </Button>
      )}
      {onReset && (
        <Button variant="ghost" size="icon" onClick={onReset} aria-label={t('timer.reset')}>
          <RotateCcw />
        </Button>
      )}
    </div>
  )
}
