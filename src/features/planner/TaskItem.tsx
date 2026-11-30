import { Link } from 'react-router-dom'
import { CheckCircle2, Circle } from 'lucide-react'
import type { DailyTask } from '@/lib/db'
import { db } from '@/lib/db'
import { useI18n, type TranslationKey } from '@/i18n'
import { getLesson } from '@/content'
import { cn } from '@/lib/utils'

export async function toggleTask(taskId: string, done: boolean) {
  if (done) await db.taskDone.delete(taskId)
  else await db.taskDone.put({ taskId, doneAt: Date.now() })
}

export function TaskItem({ task, done }: { task: DailyTask; done: boolean }) {
  const { t, l } = useI18n()
  const lesson = task.kind === 'lesson' && task.refId ? getLesson(task.refId) : undefined
  const detail = lesson ? l(lesson.title) : task.refTitle
  return (
    <li className={cn('flex items-center gap-3 rounded-[var(--radius-control)] border px-3 py-2.5', done ? 'border-success/40 bg-success-soft/60' : 'border-border bg-surface')} data-testid="plan-task">
      <button
        type="button"
        onClick={() => void toggleTask(task.id, done)}
        aria-pressed={done}
        aria-label={`${done ? t('plan.done') : t('plan.markDone')}: ${t(task.labelKey as TranslationKey)}`}
        className="shrink-0 rounded-full p-1"
        data-testid="task-toggle"
      >
        {done ? <CheckCircle2 className="size-6 text-success" /> : <Circle className="size-6 text-muted-foreground" />}
      </button>
      <Link to={task.href} className="min-w-0 flex-1 hover:underline">
        <span className={cn('block font-medium', done && 'text-muted-foreground line-through')}>{t(task.labelKey as TranslationKey)}</span>
        {detail && <span className="block truncate text-sm text-muted-foreground">{detail}</span>}
      </Link>
      <span className="shrink-0 text-sm text-muted-foreground tabular-nums">{t('common.minutes', { n: task.minutes })}</span>
    </li>
  )
}
