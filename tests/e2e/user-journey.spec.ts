import { test, expect } from '@playwright/test';

test.describe('Carbon Compass User Journey', () => {
  test('Completes the full footprint flow', async ({ page }) => {
    await page.goto('/');

    // Verify page loaded
    await expect(page.getByRole('heading', { name: 'Discover Your Impact' })).toBeVisible();

    // Verify empty state (no history/results)
    await expect(page.locator('text=Your Annual Footprint')).not.toBeVisible();

    // Submit without filling required fields
    // By default some are missing or invalid if we have strict limits, wait, our schema has defaults for selects, but number inputs are empty
    // Actually, HTML5 validation might kick in because of `noValidate` on form, wait, we put `noValidate` in QuickInputForm
    await page.getByRole('button', { name: 'Calculate Impact' }).click();

    // Should see validation error
    await expect(page.getByRole('alert').first()).toBeVisible();

    // Fill out form
    await page.getByLabel(/Primary Transport/i).selectOption('car');
    await page.getByLabel(/Weekly Travel Distance/i).fill('100');
    await page.getByLabel(/Monthly Electricity/i).fill('500');
    await page.getByLabel(/Monthly Gas/i).fill('50');
    await page.getByLabel(/Dietary Preference/i).selectOption('average');
    await page.getByLabel(/Waste & Recycling/i).selectOption('average');

    // Submit
    await page.getByRole('button', { name: 'Calculate Impact' }).click();

    // Check results appeared
    await expect(page.getByRole('heading', { name: 'Your Annual Footprint' })).toBeVisible();
    await expect(page.getByText('10.8 tons')).toBeVisible();

    // Check Recommendations
    await expect(page.getByRole('heading', { name: 'Your Weekly Action Plan' })).toBeVisible();

    // Reload page to test persistence
    await page.reload();

    // Results should still be there
    await expect(page.getByRole('heading', { name: 'Your Annual Footprint' })).toBeVisible();
    await expect(page.getByText('10.8 tons')).toBeVisible();
    
    // Add another snapshot to show history
    await page.getByLabel(/Monthly Electricity/i).fill('300');
    await page.getByRole('button', { name: 'Calculate Impact' }).click();
    
    // Should see History now
    await expect(page.getByRole('heading', { name: 'History' })).toBeVisible();
    
    // Clear data
    await page.getByRole('button', { name: 'Clear Data' }).click();
    
    // Results should be gone
    await expect(page.locator('text=Your Annual Footprint')).not.toBeVisible();
  });
});
