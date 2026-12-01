import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const PAGES = ['/', '/dashboard', '/lessons/f-articles', '/reading/r-floating-gardens', '/listening/l-bike-share', '/writing/w1-student-time', '/speaking', '/vocabulary', '/study-planner', '/band-calculator', '/resources', '/settings', '/mistakes', '/roadmap', '/courses/foundation', '/mock-tests', '/ielts-guide', '/listening', '/reading', '/writing', '/listening/test/listening-test-1?mode=practice', '/reading/test/reading-test-1?mode=practice', '/writing/test/writing-test-1?mode=practice', '/speaking/test/speaking-test-1']

for (const theme of ['light', 'dark'] as const) {
  for (const path of PAGES) {
    test(`a11y (${theme}) ${path}`, async ({ page }) => {
      await page.addInitScript((th) => localStorage.setItem('ib9.preferences', JSON.stringify({ theme: th, lang: 'en', gamification: true, dailyGoal: 30 })), theme)
      await page.goto(path)
      await expect(page.locator('h1')).toBeVisible()
      await page.waitForTimeout(1500) // let the one entrance animation finish before measuring contrast
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
      const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
      expect(serious.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(', ')}`)).toEqual([])
    })
  }
}
