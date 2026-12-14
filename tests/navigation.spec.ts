import { test, expect } from './helpers/fixtures';

test.describe('Navigation & states', () => {
  test.beforeEach(async ({ openArea }) => { await openArea('navigation'); });

  test('TC-NAV-01 default route is dashboard @regression', async ({ app }) => {
    await expect(app.locator('#route-display')).toHaveText('/app/dashboard');
    await expect(app.locator('#route-crumb')).toHaveText('Dashboard');
  });

  for (const [id, route, crumb] of [['projects', '/app/projects', 'Projects'], ['reports', '/app/reports', 'Reports']]) {
    test(`TC-NAV-02 route -> ${id} updates route, breadcrumb and URL hash @smoke @regression`, async ({ app }) => {
      await app.locator(`#route-${id}`).click();
      await expect(app.locator('#route-display')).toHaveText(route);
      await expect(app.locator('#route-crumb')).toHaveText(crumb);
      await expect(app).toHaveURL(new RegExp(`#route/${id}`));
    });
  }

  test('TC-NAV-03 delayed loading state resolves @smoke @regression', async ({ app }) => {
    await expect(app.locator('#load-result')).toHaveText('Content is ready to load.');
    await app.locator('#load-button').click();
    await expect(app.locator('#load-result')).toContainText('Loading project data');
    await expect(app.locator('#load-result')).toContainText('Project data loaded successfully.', { timeout: 10_000 });
  });
});
