import { expect, test } from '@playwright/test'
import { trackErrors } from './helpers'

test.describe.configure({ mode: 'serial' })

test('Journey 1: beginner starts learning and progress persists', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto('/')
  await page.getByTestId('cta-start').click()
  await expect(page).toHaveURL(/\/onboarding/)
  await page.getByLabel(/what should we call you/i).fill('Rina')
  await page.getByTestId('onboarding-next').click()
  await page.getByRole('radio', { name: /Absolute Beginner/ }).check()
  for (let i = 0; i < 3; i++) await page.getByTestId('onboarding-next').click()
  await page.getByRole('checkbox', { name: 'Reading' }).check()
  await page.getByTestId('onboarding-next').click()
  await expect(page).toHaveURL(/\/dashboard/)
  await expect(page.getByRole('heading', { name: 'Welcome back, Rina' })).toBeVisible()

  await page.getByTestId('recommended-lesson').click()
  await expect(page).toHaveURL(/\/lessons\/f-alphabet-sounds/)
  await page.getByLabel('E', { exact: true }).check()
  await page.getByRole('radio', { name: 'False' }).check()
  await page.getByLabel('sheep', { exact: true }).check()
  await page.getByRole('textbox').fill('My friend lives in Sylhet.')
  for (const [left, right] of [['city', '/s/'], ['cat', '/k/'], ['giant', '/dʒ/'], ['go', '/g/']]) {
    await page.getByLabel(left, { exact: true }).selectOption(right)
  }
  await page.getByTestId('quiz-submit').click()
  await expect(page.getByTestId('quiz-result')).toContainText('5 of 5 correct (100%)')
  await expect(page.getByText('The vowel letters are A, E, I, O and U.')).toBeVisible()

  await page.reload()
  await expect(page.getByText(/Completed\. Best score: 100%/)).toBeVisible()
  await page.goto('/dashboard')
  await expect(page.getByText('Lessons completed').locator('..')).toContainText('1')
  await expect(page.getByTestId('recommended-lesson')).toContainText('Greetings')
  expect(errors).toEqual([])
})

test('Journey 2: reading practice is scored, explained and recorded', async ({ page }) => {
  await page.goto('/reading')
  await page.getByTestId('reading-card').first().click()
  await expect(page.getByRole('heading', { level: 1, name: 'The Floating Gardens of the Delta' })).toBeVisible()
  const q1 = page.locator('#question-r1-q1')
  await q1.getByLabel('TRUE').check()
  await page.locator('#question-r1-q2').getByLabel('TRUE').check()
  await page.locator('#question-r1-q6').getByRole('textbox').fill('decompose')
  await page.getByTestId('quiz-submit').click()
  await expect(page.getByTestId('quiz-result')).toContainText('2 of 12 correct')
  await expect(page.locator('#question-r1-q2')).toContainText('requires few purchased materials')
  await page.goto('/practice-history')
  await expect(page.getByTestId('history-row').filter({ hasText: 'Floating Gardens' })).toHaveCount(1)
})

test('Journey 3: writing draft survives a reload', async ({ page }) => {
  await page.goto('/writing')
  await page.getByTestId('tab-task2').click()
  await page.getByTestId('writing-card').first().click()
  const essay = 'Some people believe university should be free. I partly agree with this view because education benefits society.'
  await page.getByTestId('essay').fill(essay)
  await expect(page.getByTestId('word-count')).toHaveText('17 words')
  await page.getByTestId('save-draft').click()
  await expect(page.getByTestId('saved-at')).toBeVisible()
  await page.reload()
  await expect(page.getByTestId('essay')).toHaveValue(essay)
  await expect(page.getByTestId('word-count')).toHaveText('17 words')
})

test('Journey 4: study plan task completion updates the dashboard', async ({ page }) => {
  await page.goto('/study-planner')
  await page.getByTestId('planner-minutes').selectOption('60')
  for (const d of ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']) {
    const box = page.getByText(d, { exact: true })
    const cb = box.locator('input')
    if (!(await cb.isChecked())) await box.click()
  }
  await page.getByTestId('generate-plan').click()
  await expect(page.getByTestId('plan-progress')).toContainText(/^0 of \d+ tasks completed/)
  await page.getByTestId('task-toggle').first().click()
  await expect(page.getByTestId('plan-progress')).toContainText(/^1 of \d+ tasks completed/)
  await page.goto('/dashboard')
  await expect(page.getByTestId('task-toggle').first()).toHaveAttribute('aria-pressed', 'true')
})

test('settings: export, erase and Bangla interface', async ({ page }) => {
  await page.goto('/settings')
  const download = page.waitForEvent('download')
  await page.getByTestId('export').click()
  expect((await download).suggestedFilename()).toMatch(/ielts-band9-academy-backup-.*\.json/)
  await page.locator('#main').getByRole('button', { name: 'বাংলা', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'সেটিংস' })).toBeVisible()
  await page.getByRole('button', { name: 'সব লোকাল ডেটা মুছুন' }).click()
  await page.getByTestId('confirm-action').click()
  await expect(page.getByText('সব লোকাল ডেটা মুছে ফেলা হয়েছে।')).toBeVisible()
})

test('Journey 5: full reading test (practice) scores 40 questions across 3 passages with a band estimate', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto('/reading')
  await page.getByTestId('full-test-card').first().getByRole('link', { name: 'Practice mode' }).click()
  await expect(page).toHaveURL(/\/reading\/test\/reading-test-1\?mode=practice/)
  await expect(page.getByRole('heading', { level: 2, name: 'The Return of the Golden Fibre' })).toBeVisible()
  await page.locator('#question-rt1-q1').getByLabel('TRUE').check()
  // Jump to a Passage 2 question via the navigator: the passage switches too.
  await page.getByRole('navigation', { name: 'Question navigator' }).getByRole('button', { name: /^Question 14/ }).click()
  await expect(page.getByRole('heading', { level: 2, name: 'Why Songs Get Stuck in Our Heads' })).toBeVisible()
  await page.locator('#question-rt1-q14').getByRole('combobox').selectOption('i. A common experience with an unusual name')
  await page.getByTestId('quiz-submit').click()
  await expect(page.getByTestId('quiz-result')).toContainText('2 of 40 correct')
  await expect(page.getByTestId('band-estimate')).toContainText('below 4.0')
  expect(errors).toEqual([])
})

test('Journey 6: full listening test (exam) has 4 parts and 40 questions, transcript locked', async ({ page }) => {
  await page.goto('/listening/test/listening-test-1?mode=exam')
  await expect(page.getByRole('navigation', { name: 'Question navigator' }).getByRole('button')).toHaveCount(40)
  await expect(page.getByText('The transcript unlocks after you submit.')).toBeVisible()
  await page.getByRole('button', { name: 'Part 4' }).click()
  await expect(page.locator('#question-lt1-q31')).toBeVisible()
  await expect(page.locator('#question-lt1-q1')).toBeHidden()
})

test('Journey 7: writing test tracks the 4-paragraph Task 2 structure', async ({ page }) => {
  await page.goto('/writing/test/writing-test-1?mode=practice')
  await page.getByRole('button', { name: /^Task 2/ }).click()
  await page.getByTestId('essay').fill('Intro paragraph here.\n\nFirst argument here.\n\nSecond argument here.')
  const structure = page.getByTestId('essay-structure')
  await expect(structure).toContainText('Argument 2 · 3 words')
  await expect(structure).toContainText('Conclusion · not written yet')
  await page.getByRole('button', { name: /^Task 1/ }).click()
  await expect(page.getByTestId('essay')).toHaveValue('')
})

test('Journey 8: speaking test (practice) walks through Part 1 with sample answers', async ({ page }) => {
  await page.goto('/speaking/test/speaking-test-1?mode=practice')
  await page.getByRole('checkbox').uncheck()
  await page.getByTestId('speaking-begin').click()
  await expect(page.getByTestId('speaking-question')).toHaveText('What is your full name?')
  await page.getByRole('button', { name: 'Show sample answer' }).click()
  await expect(page.getByText(/Tanvir Ahmed Chowdhury/)).toBeVisible()
  await page.getByTestId('speaking-next').click()
  await expect(page.getByTestId('speaking-question')).toHaveText('Does your name have a special meaning?')
})
