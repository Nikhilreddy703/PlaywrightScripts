import { test as base, expect, Page } from '@playwright/test';

// Practice account is published on the app's own login screen. Override via env in CI.
export const USERNAME = process.env.APP_USERNAME ?? 'NikhilReddy';
export const PASSWORD = process.env.APP_PASSWORD ?? 'Nikhil@7032';

export async function login(page: Page, user = USERNAME, pass = PASSWORD) {
  await page.goto('/');
  await page.locator('#login-username').fill(user);
  await page.locator('#login-password').fill(pass);
  await page.locator('#login-submit').click();
}

export type Area = 'overview' | 'forms' | 'tables' | 'dialogs' | 'widgets' | 'navigation' | 'shop' | 'profile' | 'uploads' | 'guide';

export const test = base.extend<{ app: Page; openArea: (a: Area) => Promise<void> }>({
  // `app` = a page that is already signed in.
  app: async ({ page }, use) => {
    await login(page);
    await expect(page.locator('#logout-button')).toBeVisible();
    await use(page);
  },
  openArea: async ({ app }, use) => {
    await use(async (area) => {
      await app.locator(`#nav-${area}`).click();
      await expect(app.locator(`#${area}`)).toBeVisible();
    });
  },
});

export { expect };
