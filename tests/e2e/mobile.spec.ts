import { expect, test } from '@playwright/test'

test('mobile: drawer navigation and reading pane switching', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'Reading' }).click()
  await expect(page).toHaveURL(/\/reading$/)
  await page.getByTestId('reading-card').first().click()
  await page.getByRole('tab', { name: 'Questions' }).click()
  await page.locator('#question-r1-q1').getByLabel('TRUE').check()
  await page.getByRole('tab', { name: 'Passage' }).click()
  await expect(page.getByText(/low-lying wetlands/)).toBeVisible()
  await page.getByRole('tab', { name: 'Questions' }).click()
  await expect(page.locator('#question-r1-q1').getByLabel('TRUE')).toBeChecked()
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(1)
})
