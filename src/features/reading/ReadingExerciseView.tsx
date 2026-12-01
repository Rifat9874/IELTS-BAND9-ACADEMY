import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Eraser, Highlighter } from 'lucide-react'
import type { ReadingPassage } from '@/content/schema'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/form'
import { useI18n } from '@/i18n'
import { QuizRunner } from '@/features/quiz/QuizRunner'
import { recordAttempt } from '@/lib/activity'
import { allQuestionsOf } from '@/content'
import { cn } from '@/lib/utils'

type Highlights = Record<number, Array<[number, number]>>
const LETTERS = 'ABCDEFGHIJ'

function mergeRanges(ranges: Array<[number, number]>): Array<[number, number]> {
  const sorted = [...ranges].sort((a, b) => a[0] - b[0])
  const out: Array<[number, number]> = []
  for (const r of sorted) {
    const last = out[out.length - 1]
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1])
    else out.push([r[0], r[1]])
  }
  return out
}

function renderHighlighted(text: string, ranges: Array<[number, number]> = []) {
  if (!ranges.length) return text
  const parts: ReactNode[] = []
  let pos = 0
  ranges.forEach(([s, e], i) => {
    if (s > pos) parts.push(text.slice(pos, s))
    parts.push(<mark key={i} className="reading-hl">{text.slice(s, e)}</mark>)
    pos = e
  })
  if (pos < text.length) parts.push(text.slice(pos))
  return parts
}

/** Character offset of a DOM point within a paragraph element (counting text only). */
function offsetWithin(root: Element, node: Node, offset: number): number {
  const range = document.createRange()
  range.selectNodeContents(root)
  range.setEnd(node, offset)
  return range.toString().length
}

/** The passage with highlighting and notes. Highlights and notes are saved per passage on this device. */
export function PassagePane({ passage, label }: { passage: ReadingPassage; label?: string }) {
  const { t } = useI18n()
  const storageKey = `ib9.reading.${passage.id}`
  const [highlights, setHighlights] = useState<Highlights>(() => {
    try { return JSON.parse(localStorage.getItem(`${storageKey}.hl`) ?? '{}') as Highlights } catch { return {} }
  })
  const [notes, setNotes] = useState(() => {
    try { return localStorage.getItem(`${storageKey}.notes`) ?? '' } catch { return '' }
  })
  const passageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    try { localStorage.setItem(`${storageKey}.hl`, JSON.stringify(highlights)) } catch { /* ignore */ }
  }, [highlights, storageKey])
  useEffect(() => {
    try { localStorage.setItem(`${storageKey}.notes`, notes) } catch { /* ignore */ }
  }, [notes, storageKey])

  const highlightSelection = () => {
    const sel = window.getSelection()
    if (!sel || sel.isCollapsed || !sel.rangeCount) return
    const range = sel.getRangeAt(0)
    const paras = passageRef.current?.querySelectorAll<HTMLElement>('[data-para]') ?? []
    const next: Highlights = { ...highlights }
    paras.forEach((p) => {
      const textEl = p.querySelector<HTMLElement>('[data-text]')
      if (!textEl || !range.intersectsNode(textEl)) return
      // Selection ends inside this paragraph's label only: nothing of its text is selected.
      if (p.contains(range.endContainer) && !textEl.contains(range.endContainer)) return
      const idx = Number(p.dataset.para)
      const len = passage.paragraphs[idx]?.length ?? 0
      const s0 = textEl.contains(range.startContainer) ? offsetWithin(textEl, range.startContainer, range.startOffset) : 0
      const e0 = textEl.contains(range.endContainer) ? offsetWithin(textEl, range.endContainer, range.endOffset) : len
      const [a, b] = [Math.max(0, Math.min(s0, len)), Math.max(0, Math.min(e0, len))]
      if (b > a) next[idx] = mergeRanges([...(next[idx] ?? []), [a, b]])
    })
    setHighlights(next)
    sel.removeAllRanges()
  }

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" onMouseDown={(e) => e.preventDefault()} onClick={highlightSelection}><Highlighter /> {t('read.highlight')}</Button>
        {Object.keys(highlights).length > 0 && <Button variant="ghost" size="sm" onClick={() => setHighlights({})}><Eraser /> {t('read.clearHighlights')}</Button>}
      </div>
      <p className="mb-4 text-xs text-muted-foreground">{t('read.highlightHelp')}</p>
      <article ref={passageRef} className="rounded-[var(--radius-panel)] border border-border bg-surface p-6" lang="en">
        {label && <p className="mb-1 text-sm font-medium text-secondary">{label}</p>}
        <h2 className="mb-4 text-2xl font-semibold">{passage.title}</h2>
        <div className="flex flex-col gap-4 text-[1.05rem] leading-[1.75]">
          {passage.paragraphs.map((p, i) => (
            <p key={i} data-para={i}>
              <span data-label className="mr-2 font-display font-bold text-secondary" aria-label={t('read.paragraph', { l: LETTERS[i] ?? '' })}>{LETTERS[i]} </span>
              <span data-text>{renderHighlighted(p, highlights[i])}</span>
            </p>
          ))}
        </div>
      </article>
      <div className="mt-4">
        <label htmlFor={`reading-notes-${passage.id}`} className="text-sm font-semibold">{t('read.notes')}</label>
        <Textarea id={`reading-notes-${passage.id}`} rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t('read.notesPlaceholder')} className="mt-1" />
      </div>
    </>
  )
}

/** Mobile tab switcher between the passage and the questions (both stay mounted). */
export function PaneTabs({ pane, setPane }: { pane: 'passage' | 'questions'; setPane: (p: 'passage' | 'questions') => void }) {
  const { t } = useI18n()
  return (
    <div className="mb-4 flex gap-2 lg:hidden" role="tablist" aria-label={t('read.passage')}>
      {(['passage', 'questions'] as const).map((p) => (
        <Button key={p} role="tab" aria-selected={pane === p} variant={pane === p ? 'primary' : 'outline'} className="flex-1" onClick={() => setPane(p)}>
          {t(p === 'passage' ? 'read.passage' : 'read.questions')}
        </Button>
      ))}
    </div>
  )
}

export function ReadingExerciseView({ passage, mode, attemptKind = 'reading', refId, title, submitSignal, footer, onSubmitted }: {
  passage: ReadingPassage; mode: 'practice' | 'exam'; attemptKind?: 'reading' | 'mock'; refId?: string; title?: string; submitSignal?: number; footer?: ReactNode; onSubmitted?: () => void
}) {
  const { t, n } = useI18n()
  const [pane, setPane] = useState<'passage' | 'questions'>('passage')

  return (
    <div>
      <PaneTabs pane={pane} setPane={setPane} />
      <div className="grid gap-8 lg:grid-cols-2">
        <section aria-label={t('read.passage')} className={cn('lg:sticky lg:top-20 lg:block lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto lg:pr-2', pane === 'passage' ? 'block' : 'hidden')}>
          <PassagePane passage={passage} />
        </section>
        <section aria-label={t('read.questions')} className={cn('lg:block', pane === 'questions' ? 'block' : 'hidden')}>
          <p className="mb-4 text-sm text-muted-foreground">{t('common.questions', { n: n(allQuestionsOf(passage.groups).length) })}</p>
          <QuizRunner
            groups={passage.groups}
            showNavigator
            showHints={mode === 'practice'}
            allowRetry={mode === 'practice'}
            autosaveKey={`${attemptKind}-${refId ?? passage.id}`}
            submitSignal={submitSignal}
            savedNote={t('quiz.savedNote')}
            onSubmittedChange={(s) => s && onSubmitted?.()}
            onScored={async (score) => {
              await recordAttempt({ kind: attemptKind, refId: refId ?? passage.id, title: title ?? passage.title, mode, questions: allQuestionsOf(passage.groups), score })
            }}
            footer={footer}
          />
        </section>
      </div>
    </div>
  )
}
