import { test, expect } from './helpers/fixtures';

test.describe('Dialogs & alerts', () => {
  test.beforeEach(async ({ openArea }) => { await openArea('dialogs'); });

  test('TC-DLG-01 settings modal opens with expected content @smoke @regression', async ({ app }) => {
    await app.locator('#open-modal').click();
    const modal = app.getByRole('dialog');
    await expect(modal).toBeVisible();
    await expect(modal.locator('#modal-title')).toHaveText('Workspace settings');
  });

  test('TC-DLG-02 modal closes via Cancel, X and Escape @regression', async ({ app }) => {
    const modal = app.getByRole('dialog');
    for (const close of [() => app.locator('#cancel-modal').click(), () => app.locator('#close-modal').click(), () => app.keyboard.press('Escape')]) {
      await app.locator('#open-modal').click();
      await expect(modal).toBeVisible();
      await close();
      await expect(modal).toBeHidden();
    }
  });

  test('TC-DLG-03 saving settings shows success toast @regression', async ({ app }) => {
    await app.locator('#open-modal').click();
    await app.locator('#toggle-show-helpful-tips').click();
    await app.locator('#save-modal').click();
    await expect(app.getByRole('dialog')).toBeHidden();
    await expect(app.locator('.toast')).toContainText('Settings saved.');
  });

  test('TC-DLG-04 confirm accepted (native dialog) @regression', async ({ app }) => {
    app.once('dialog', (d) => { expect(d.message()).toBe('Are you sure you want to run this practice action?'); return d.accept(); });
    await app.locator('#confirm').click();
    await expect(app.locator('#confirm-result')).toHaveText('Action confirmed.');
  });

  test('TC-DLG-05 confirm dismissed (native dialog) @regression', async ({ app }) => {
    app.once('dialog', (d) => d.dismiss());
    await app.locator('#confirm').click();
    await expect(app.locator('#confirm-result')).not.toHaveText('Action confirmed.');
  });

  test('TC-DLG-06 success toast @smoke @regression', async ({ app }) => {
    await app.locator('#success-toast').click();
    await expect(app.locator('.toast').filter({ hasText: 'saved successfully' })).toBeVisible();
  });

  test('TC-DLG-07 error toast @regression', async ({ app }) => {
    await app.locator('#error-toast').click();
    await expect(app.locator('.error-toast')).toContainText('We could not complete that action. Try again.');
  });

  test('TC-DLG-08 dismissible notice can be closed @regression', async ({ app }) => {
    await expect(app.locator('#notice')).toBeVisible();
    await app.locator('#dismiss').click();
    await expect(app.locator('#notice')).toBeHidden();
  });
});
