import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, CheckCircle2, CircleAlert, Lightbulb, XCircle } from 'lucide-react'
import type { Question } from '@/content/schema'
import type { AnswerValue, QuestionResult } from '@/lib/scoring'
import { Input, Select, Textarea } from '@/components/ui/form'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n'
import { cn, seededShuffle } from '@/lib/utils'

interface Props {
  q: Question
  number: number
  value: AnswerValue
  onChange: (v: AnswerValue) => void
  result?: QuestionResult
  showHints?: boolean
}

function OptionList({ name, options, value, onChange, disabled, correctIndex, submitted }: {
  name: string; options: Array<{ label: string; value: string | number | boolean }>; value: AnswerValue; onChange: (v: AnswerValue) => void
  disabled: boolean; correctIndex?: number; submitted: boolean
}) {
  return (
    <div className="flex flex-col gap-2" role="radiogroup">
      {options.map((o, i) => {
        const checked = value === o.value
        const isCorrect = submitted && i === correctIndex
        const isWrongPick = submitted && checked && i !== correctIndex
        return (
          <label
            key={String(o.value)}
            className={cn(
              'flex min-h-11 cursor-pointer items-center gap-3 rounded-[var(--radius-control)] border px-3 py-2 transition-colors',
              !submitted && (checked ? 'border-secondary bg-success-soft' : 'border-border hover:bg-surface-2'),
              isCorrect && 'border-success bg-success-soft',
              isWrongPick && 'border-danger bg-danger-soft',
              submitted && !isCorrect && !isWrongPick && 'border-border opacity-70',
              disabled && 'cursor-default',
            )}
          >
            <input type="radio" name={name} className="size-4 accent-[var(--secondary)]" checked={checked} disabled={disabled} onChange={() => onChange(o.value as AnswerValue)} />
            <span className="flex-1">{o.label}</span>
            {isCorrect && <CheckCircle2 className="size-5 text-success" aria-hidden />}
            {isWrongPick && <XCircle className="size-5 text-danger" aria-hidden />}
          </label>
        )
      })}
    </div>
  )
}

export function QuestionView({ q, number, value, onChange, result, showHints }: Props) {
  const { t, l, lang, n } = useI18n()
  const submitted = !!result
  const [hintOpen, setHintOpen] = useState(false)
  const name = `q-${q.id}`
  const matchingOptions = useMemo(() => (q.type === 'matching' ? seededShuffle(q.pairs.map((p) => p.right), q.id) : []), [q])
  const initialOrder = useMemo(() => (q.type === 'ordering' ? seededShuffle(q.items, q.id) : []), [q])

  const body = (() => {
    switch (q.type) {
      case 'mcq':
        return <OptionList name={name} options={q.options.map((o, i) => ({ label: o, value: i }))} value={value} onChange={onChange} disabled={submitted} submitted={submitted} correctIndex={q.answer} />
      case 'tf':
        return <OptionList name={name} options={[{ label: t('quiz.true'), value: true }, { label: t('quiz.false'), value: false }]} value={value} onChange={onChange} disabled={submitted} submitted={submitted} correctIndex={q.answer ? 0 : 1} />
      case 'tfng': {
        const opts = ['TRUE', 'FALSE', 'NOT GIVEN']
        return <OptionList name={name} options={opts.map((o) => ({ label: o, value: o }))} value={value} onChange={onChange} disabled={submitted} submitted={submitted} correctIndex={opts.indexOf(q.answer)} />
      }
      case 'ynng': {
        const opts = ['YES', 'NO', 'NOT GIVEN']
        return <OptionList name={name} options={opts.map((o) => ({ label: o, value: o }))} value={value} onChange={onChange} disabled={submitted} submitted={submitted} correctIndex={opts.indexOf(q.answer)} />
      }
      case 'pick': {
        const ok = submitted && value === q.answer
        return (
          <div className="flex items-center gap-2">
            <Select
              aria-label={`${t('quiz.questionN', { n: number })}: ${t('quiz.choose')}`}
              value={typeof value === 'string' ? value : ''}
              disabled={submitted}
              onChange={(e) => onChange(e.target.value)}
              className={cn('max-w-full sm:max-w-md', submitted && (ok ? 'border-success bg-success-soft' : 'border-danger bg-danger-soft'))}
            >
              <option value="">{t('quiz.choose')}</option>
              {q.options.map((o) => <option key={o} value={o}>{o}</option>)}
            </Select>
            {submitted && (ok ? <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden /> : <XCircle className="size-5 shrink-0 text-danger" aria-hidden />)}
          </div>
        )
      }
      case 'fill': {
        const [before, after] = q.prompt.split('___')
        return (
          <p className="flex flex-wrap items-center gap-x-2 gap-y-2 text-[1.05rem] leading-relaxed">
            <span>{before}</span>
            <Input
              aria-label={`${t('quiz.questionN', { n: number })}: ${t('quiz.typeAnswer')}`}
              value={typeof value === 'string' ? value : ''}
              onChange={(e) => onChange(e.target.value)}
              disabled={submitted}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className={cn('h-10 w-44 max-w-full', submitted && (result?.correct ? 'border-success bg-success-soft' : 'border-danger bg-danger-soft'))}
            />
            <span>{after}</span>
          </p>
        )
      }
      case 'short':
      case 'correction':
        return (
          <Textarea
            aria-label={`${t('quiz.questionN', { n: number })}: ${t('quiz.typeAnswer')}`}
            rows={q.type === 'correction' ? 2 : 1}
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => onChange(e.target.value)}
            disabled={submitted}
            placeholder={t('quiz.typeAnswer')}
            autoComplete="off"
            spellCheck={false}
            className={cn(submitted && (result?.correct ? 'border-success bg-success-soft' : 'border-danger bg-danger-soft'))}
          />
        )
      case 'matching': {
        const arr = Array.isArray(value) ? value : q.pairs.map(() => '')
        return (
          <div className="flex flex-col gap-2">
            {q.pairs.map((p, i) => {
              const ok = submitted && arr[i] === p.right
              return (
                <div key={p.left} className="grid items-center gap-2 sm:grid-cols-[1fr_minmax(0,16rem)]">
                  <label htmlFor={`${name}-${i}`} className="font-medium">{p.left}</label>
                  <div className="flex items-center gap-2">
                    <Select
                      id={`${name}-${i}`}
                      value={arr[i] ?? ''}
                      disabled={submitted}
                      onChange={(e) => {
                        const next = [...arr]
                        next[i] = e.target.value
                        onChange(next)
                      }}
                      className={cn(submitted && (ok ? 'border-success bg-success-soft' : 'border-danger bg-danger-soft'))}
                    >
                      <option value="">{t('quiz.choose')}</option>
                      {matchingOptions.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </Select>
                    {submitted && (ok ? <CheckCircle2 className="size-5 shrink-0 text-success" aria-label={t('common.correct')} /> : <XCircle className="size-5 shrink-0 text-danger" aria-label={t('common.incorrect')} />)}
                  </div>
                </div>
              )
            })}
          </div>
        )
      }
      case 'ordering': {
        const order = Array.isArray(value) && value.length === q.items.length ? value : initialOrder
        const move = (i: number, dir: -1 | 1) => {
          const j = i + dir
          if (j < 0 || j >= order.length) return
          const next = [...order]
          ;[next[i], next[j]] = [next[j] as string, next[i] as string]
          onChange(next)
        }
        return (
          <div>
            <p className="mb-2 text-sm text-muted-foreground">{t('quiz.orderHelp')}</p>
            <ol className="flex flex-col gap-1.5">
              {order.map((item, i) => (
                <li key={item} className={cn('flex items-center gap-2 rounded-[var(--radius-control)] border px-3 py-1.5', submitted ? (q.items[i] === item ? 'border-success bg-success-soft' : 'border-danger bg-danger-soft') : 'border-border bg-surface')}>
                  <span className="w-5 text-sm text-muted-foreground tabular-nums">{n(i + 1)}</span>
                  <span className="flex-1">{item}</span>
                  {!submitted && (
                    <span className="flex">
                      <Button variant="ghost" size="icon" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`${t('quiz.moveUp')}: ${item}`}><ArrowUp /></Button>
                      <Button variant="ghost" size="icon" onClick={() => move(i, 1)} disabled={i === order.length - 1} aria-label={`${t('quiz.moveDown')}: ${item}`}><ArrowDown /></Button>
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        )
      }
    }
  })()

  const showPromptAbove = q.type !== 'fill'
  const wordLimit = (q.type === 'fill' || q.type === 'short') && q.maxWords ? q.maxWords : undefined

  return (
    <div id={`question-${q.id}`} className="scroll-mt-24" data-testid="question">
      <fieldset>
        <legend className="mb-3 w-full">
          <span className="mb-1 block text-sm font-medium text-muted-foreground">{t('quiz.questionN', { n: number })}</span>
          {q.instruction && (
            <span className="mb-2 block rounded-[8px] bg-surface-2 px-3 py-2 text-sm" lang={lang === 'bn' && q.instruction.bn ? 'bn' : 'en'}>
              {l(q.instruction)}
            </span>
          )}
          {showPromptAbove && <span className="block text-[1.05rem] font-medium">{q.prompt}</span>}
          {wordLimit && <span className="mt-1 block text-xs text-muted-foreground">{t('quiz.wordLimit', { n: wordLimit })}</span>}
        </legend>
        {body}
      </fieldset>

      {showHints && q.hint && !submitted && (
        <div className="mt-2">
          <Button variant="link" size="sm" onClick={() => setHintOpen((o) => !o)} aria-expanded={hintOpen}>
            <Lightbulb /> {t('quiz.hint')}
          </Button>
          {hintOpen && <p className="text-sm text-muted-foreground">{l(q.hint)}</p>}
        </div>
      )}

      {result && (
        <div
          className={cn('mt-3 rounded-[var(--radius-control)] border-l-4 p-3 text-sm', result.correct ? 'border-success bg-success-soft' : result.score > 0 ? 'border-accent bg-warning-soft' : 'border-danger bg-danger-soft')}
          role="status"
        >
          <p className="flex items-center gap-2 font-semibold">
            {result.correct ? <CheckCircle2 className="size-4 text-success" aria-hidden /> : result.score > 0 ? <CircleAlert className="size-4" aria-hidden /> : <XCircle className="size-4 text-danger" aria-hidden />}
            {result.correct ? t('common.correct') : result.score > 0 ? t('common.partial') : t('common.incorrect')}
          </p>
          {!result.correct && (
            <p className="mt-1">
              <span className="text-muted-foreground">{t('common.yourAnswer')}: </span>
              {result.given || <em>{t('common.noAnswer')}</em>}
              <br />
              <span className="text-muted-foreground">{t('common.correctAnswer')}: </span>
              <strong>{result.expected}</strong>
            </p>
          )}
          <p className="mt-1.5" lang={lang === 'bn' && q.explanation.bn ? 'bn' : 'en'}>{l(q.explanation)}</p>
          {lang === 'en' && q.explanation.bn && (
            <details className="mt-1.5">
              <summary className="cursor-pointer text-muted-foreground">বাংলায় ব্যাখ্যা</summary>
              <p lang="bn" className="mt-1">{q.explanation.bn}</p>
            </details>
          )}
        </div>
      )}
    </div>
  )
}
