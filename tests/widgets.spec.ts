import { test, expect } from './helpers/fixtures';

test.describe('Interactive widgets', () => {
  test.beforeEach(async ({ openArea }) => { await openArea('widgets'); });

  test('TC-WGT-01 tabs switch content @smoke @regression', async ({ app }) => {
    await expect(app.locator('#tab-result')).toContainText('Your test suite ran successfully');
    await app.locator('#tab-details').click();
    await expect(app.locator('#tab-result')).toContainText('18 tests completed across 4 browsers');
    await app.locator('#tab-settings').click();
    await expect(app.locator('#tab-result')).not.toContainText('18 tests completed');
  });

  test('TC-WGT-02 accordion expands and collapses @regression', async ({ app }) => {
    const t = app.locator('#accordion-trigger-1');
    await t.click();
    await expect(t).toHaveAttribute('aria-expanded', 'true');
    await expect(app.getByText('A locator identifies an element.')).toBeVisible();
    await t.click();
    await expect(t).toHaveAttribute('aria-expanded', 'false');
  });

  test('TC-WGT-03 email notifications switch toggles @regression', async ({ app }) => {
    const sw = app.locator('#toggle-email-notifications');
    await expect(app.locator('#email-state')).toHaveText('Currently enabled');
    await sw.click();
    await expect(app.locator('#email-state')).toHaveText('Currently disabled');
    await expect(sw).toHaveAttribute('aria-checked', 'false');
  });

  test('TC-WGT-04 compact view switch toggles @regression', async ({ app }) => {
    await expect(app.locator('#compact-state')).toHaveText('Currently disabled');
    await app.locator('#toggle-compact-view').click();
    await expect(app.locator('#compact-state')).toHaveText('Currently enabled');
  });

  test('TC-WGT-05 priority slider updates value @regression', async ({ app }) => {
    await expect(app.locator('#range-value')).toHaveText('6');
    await app.locator('#priority').fill('9');
    await expect(app.locator('#range-value')).toHaveText('9');
  });

  test('TC-WGT-06 country select @regression', async ({ app }) => {
    await expect(app.locator('#country option')).toHaveText(['Choose a country', 'Canada', 'India', 'United Kingdom', 'United States']);
    await app.locator('#country').selectOption({ label: 'India' });
    await expect(app.locator('#country option:checked')).toHaveText('India');
  });
});
