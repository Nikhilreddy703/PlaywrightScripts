import { test, expect, login } from './helpers/fixtures';

test.describe('Authentication', () => {
  test('TC-AUTH-01 valid login shows the workspace @smoke @regression', async ({ page }) => {
    await login(page);
    await expect(page.locator('#logout-button')).toBeVisible();
    await expect(page.locator('#nav-forms')).toBeVisible();
    await expect(page.locator('#login-submit')).toBeHidden();
  });

  test('TC-AUTH-02 invalid credentials show an error @smoke @regression', async ({ page }) => {
    await login(page, 'wrong', 'wrong');
    await expect(page.locator('#login-error')).toHaveText('Username or password is incorrect. Please try again.');
    await expect(page.locator('#logout-button')).toBeHidden();
  });

  test('TC-AUTH-03 valid user + wrong password is rejected @regression', async ({ page }) => {
    await login(page, undefined, 'WrongPass1!');
    await expect(page.locator('#login-error')).toContainText('incorrect');
  });

  test('TC-AUTH-04 empty submit is blocked and stays on login @regression', async ({ page }) => {
    await page.goto('/');
    await page.locator('#login-submit').click();
    await expect(page.locator('#login-submit')).toBeVisible();
    await expect(page.locator('#logout-button')).toBeHidden();
  });

  test('TC-AUTH-05 password field masks input @regression', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#login-password')).toHaveAttribute('type', 'password');
  });

  test('TC-AUTH-06 logout returns to login @smoke @regression', async ({ app }) => {
    await app.locator('#logout-button').click();
    await expect(app.locator('#login-submit')).toBeVisible();
    await expect(app.locator('#logout-button')).toBeHidden();
  });

  test('TC-AUTH-07 page title is correct @smoke @regression', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Automate Manual — Automation Practice Lab');
  });
});
