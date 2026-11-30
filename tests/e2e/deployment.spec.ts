import { expect, test } from '@playwright/test'
import { trackErrors } from './helpers'

// Journey 5. Locally this runs against the Vercel-rewrite simulator; set E2E_BASE_URL to the
// live *.vercel.app URL to run the same checks against production.
const ROUTES = ['/lessons/f-greetings', '/courses/foundation', '/reading/r-sleep-memory', '/band-calculator', '/vocabulary', '/mock-tests/mini-reading-a']

for (const route of ROUTES) {
  test(`deep link ${route} loads directly and after refresh`, async ({ page }) => {
    const errors = trackErrors(page)
    const failed: string[] = []
    page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`) })
    const res = await page.goto(route)
    expect(res?.status()).toBe(200)
    await expect(page.locator('h1')).toBeVisible()
    await page.reload()
    await expect(page.locator('h1')).toBeVisible()
    const css = await page.evaluate(() => getComputedStyle(document.body).fontFamily)
    expect(css).toContain('Onest')
    expect(failed).toEqual([])
    expect(errors).toEqual([])
  })
}

test('static files are served as files, unknown routes show the in-app 404', async ({ page, request }) => {
  const icon = await request.get('/icons/favicon.svg')
  expect(icon.headers()['content-type']).toContain('svg')
  const robots = await request.get('/robots.txt')
  expect(await robots.text()).toContain('User-agent')
  await page.goto('/this/does/not/exist')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})

test('band calculator works on the deployed build', async ({ page }) => {
  await page.goto('/band-calculator')
  await page.getByLabel('Writing').selectOption('5')
  await expect(page.getByTestId('overall-band')).toContainText('6.5')
  await expect(page.getByText(/rounds up to the next half band/)).toBeVisible()
})
