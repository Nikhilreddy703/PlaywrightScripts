import { test, expect } from './helpers/fixtures';

test.describe('Forms & validation', () => {
  test.beforeEach(async ({ openArea }) => { await openArea('forms'); });
  const submit = (p: import('@playwright/test').Page) => p.getByRole('button', { name: /Create profile/ });

  test('TC-FRM-01 empty submit shows required-field errors @smoke @regression', async ({ app }) => {
    await submit(app).click();
    await expect(app.locator('#name-error')).toHaveText('Please enter your full name.');
    await expect(app.locator('#email-error')).toHaveText('Enter a valid email address.');
  });

  test('TC-FRM-02 invalid email rejected then corrected @regression', async ({ app }) => {
    await app.locator('#full-name').fill('Jordan Lee');
    await app.locator('#email').fill('not-an-email');
    await submit(app).click();
    await expect(app.locator('#email-error')).toHaveText('Enter a valid email address.');
    await app.locator('#email').fill('jordan@example.com');
    await submit(app).click();
    await expect(app.locator('#email-error')).toBeEmpty();
  });

  test('TC-FRM-03 role select offers expected options @regression', async ({ app }) => {
    await expect(app.locator('#role option')).toHaveText(['Select a role', 'QA Engineer', 'Frontend Developer', 'Product Manager', 'Automation Lead']);
    await app.locator('#role').selectOption({ label: 'Automation Lead' });
    await expect(app.locator('#role option:checked')).toHaveText('Automation Lead');
  });

  test('TC-FRM-04 experience radios are mutually exclusive @regression', async ({ app }) => {
    await app.locator('#experience-level-beginner').check();
    await app.locator('#experience-level-advanced').check();
    await expect(app.locator('#experience-level-advanced')).toBeChecked();
    await expect(app.locator('#experience-level-beginner')).not.toBeChecked();
  });

  test('TC-FRM-05 bio character counter updates and caps at 160 @regression', async ({ app }) => {
    await expect(app.locator('#chars')).toHaveText('0');
    await app.locator('#bio').fill('hello');
    await expect(app.locator('#chars')).toHaveText('5');
    await app.locator('#bio').fill('x'.repeat(200));
    await expect(app.locator('#chars')).toHaveText('160');
  });

  test('TC-FRM-06 terms checkbox toggles @regression', async ({ app }) => {
    await app.locator('#terms').check();
    await expect(app.locator('#terms')).toBeChecked();
    await app.locator('#terms').uncheck();
    await expect(app.locator('#terms')).not.toBeChecked();
  });

  test('TC-FRM-07 valid submission shows success @smoke @regression', async ({ app }) => {
    await app.locator('#full-name').fill('Jordan Lee');
    await app.locator('#email').fill('jordan@example.com');
    await app.locator('#role').selectOption({ label: 'QA Engineer' });
    await app.locator('#experience-level-intermediate').check();
    await app.locator('#bio').fill('Automating things.');
    await app.locator('#terms').check();
    await submit(app).click();
    await expect(app.locator('#form-result')).toContainText('Profile created successfully');
  });

  test('TC-FRM-08 submit without accepting terms does not succeed @regression', async ({ app }) => {
    await app.locator('#full-name').fill('Jordan Lee');
    await app.locator('#email').fill('jordan@example.com');
    await app.locator('#role').selectOption({ label: 'QA Engineer' });
    await submit(app).click();
    await expect(app.locator('#form-result')).not.toContainText('Profile created');
  });
});
