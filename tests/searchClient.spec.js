const { test, expect } = require('@playwright/test');

test('search client by name', async ({ page }) => {
  // Login step (use your existing login POM if needed)
  await page.goto('https://qa.vijna.com/app/platform/business-accounts');

  await page.locator('input[name="username"]').fill('platform@valueaddsofttech.com')
  await page.locator('input[name="password"]').fill('Welcome@1')
  await page.locator('button[type="submit"]#login').click()
  await page.waitForTimeout(5000);

  // Wait for search input
  const searchInput = page.locator('input[placeholder="Search Client"]');
  await expect(searchInput).toBeVisible();

  const clientName = 'Pune';

  // Enter search text
  await searchInput.fill(clientName);

  // Small wait for debounce / API response
  await page.waitForTimeout(1000);

  // Validate result contains searched client
  const resultRow = page.locator('table tbody tr');
  await expect(resultRow.first()).toContainText(clientName);
});
