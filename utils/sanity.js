import { test } from '@playwright/test';

test('check', async ({ page }) => {
    page.locator(selector).textContent();
   // ← goto, click, locator, getByRole should appear
   page.text
});