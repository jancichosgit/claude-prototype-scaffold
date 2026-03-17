import { test, expect } from '@playwright/test'

test('index page renders', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
})
