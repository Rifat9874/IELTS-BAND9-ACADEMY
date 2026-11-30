import { describe, expect, it, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { PreferencesProvider, translate } from '@/i18n'
import { Header } from '@/components/layout/Header'
import { QuizRunner } from '@/features/quiz/QuizRunner'
import { TimerDisplay } from '@/components/common/TimerDisplay'
import type { Question } from '@/content/schema'
import { buildSearchIndex, searchIndex } from '@/content'
import type { QuizScore } from '@/lib/scoring'

function wrap(ui: React.ReactNode) {
  return render(
    <PreferencesProvider initial={{ lang: 'en', theme: 'light' }}>
      <MemoryRouter>{ui}</MemoryRouter>
    </PreferencesProvider>,
  )
}

beforeEach(() => localStorage.clear())

describe('i18n fallback', () => {
  it('uses Bangla when present, English otherwise, and interpolates', () => {
    expect(translate('bn', 'nav.home')).toBe('হোম')
    expect(translate('bn', 'common.minutes', { n: 25 })).toBe('২৫ মিনিট')
    expect(translate('en', 'common.minutes', { n: 25 })).toBe('25 min')
  })
})

describe('Header', () => {
  it('switches language and persists it', async () => {
    wrap(<Header />)
    await userEvent.click(screen.getByTestId('lang-toggle'))
    expect(document.documentElement.lang).toBe('bn')
    expect(screen.getByText('শিখুন')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem('ib9.preferences') ?? '{}').lang).toBe('bn')
  })
  it('toggles dark theme', async () => {
    wrap(<Header />)
    await userEvent.click(screen.getByTestId('theme-toggle'))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })
})

describe('QuizRunner', () => {
  const qs: Question[] = [
    { id: 't1', type: 'mcq', prompt: 'Pick B', options: ['A', 'B'], answer: 1, explanation: { en: 'B is right.' } },
    { id: 't2', type: 'fill', prompt: 'I ___ a student.', answers: ['am'], explanation: { en: 'I am.' } },
  ]
  it('scores answers, shows feedback and reports the score', async () => {
    let reported: QuizScore | null = null
    wrap(<QuizRunner groups={[{ questions: qs }]} onScored={(s) => { reported = s }} />)
    await userEvent.click(screen.getByLabelText('B'))
    await userEvent.type(screen.getByRole('textbox'), 'is')
    await userEvent.click(screen.getByTestId('quiz-submit'))
    const result = await screen.findByTestId('quiz-result')
    expect(within(result).getByText(/1 of 2 correct \(50%\)/)).toBeInTheDocument()
    expect(reported!.points).toBe(1)
    expect(screen.getByText('I am.')).toBeInTheDocument()
    expect(screen.getAllByText('Correct').length).toBeGreaterThan(0)
  })
  it('retry clears answers without re-reporting', async () => {
    let calls = 0
    wrap(<QuizRunner groups={[{ questions: qs }]} onScored={() => { calls++ }} />)
    await userEvent.click(screen.getByTestId('quiz-submit'))
    await userEvent.click(await screen.findByRole('button', { name: /try again/i }))
    expect(screen.getByTestId('quiz-submit')).toBeInTheDocument()
    expect(calls).toBe(1)
  })
})

describe('TimerDisplay', () => {
  it('formats time and exposes start control', async () => {
    let started = false
    wrap(<TimerDisplay seconds={125} running={false} onStart={() => { started = true }} onPause={() => {}} />)
    expect(screen.getByRole('timer')).toHaveTextContent('02:05')
    await userEvent.click(screen.getByRole('button', { name: /start timer/i }))
    expect(started).toBe(true)
  })
})

describe('search', () => {
  it('returns real matching content only', () => {
    const index = buildSearchIndex([])
    expect(searchIndex(index, 'passive').some((r) => r.href === '/lessons/g-passive')).toBe(true)
    expect(searchIndex(index, 'মুদ্রাস্ফীতি')[0]?.title).toBe('inflation')
    expect(searchIndex(index, 'zzqxw')).toEqual([])
  })
})
