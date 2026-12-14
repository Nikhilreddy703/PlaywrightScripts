import { test, expect } from './helpers/fixtures';

test.describe('Tables & data', () => {
  test.beforeEach(async ({ openArea }) => { await openArea('tables'); });

  test('TC-TBL-01 table loads 6 projects @smoke @regression', async ({ app }) => {
    await expect(app.locator('#rows tr')).toHaveCount(6);
    await expect(app.locator('#table-count')).toHaveText('Showing 6 of 6 projects');
  });

  test('TC-TBL-02 search filters rows @smoke @regression', async ({ app }) => {
    await app.locator('#search').fill('atlas');
    await expect(app.locator('#rows tr')).toHaveCount(1);
    await expect(app.locator('#rows')).toContainText('Atlas Dashboard');
    await expect(app.locator('#table-count')).toHaveText('Showing 1 of 6 projects');
  });

  test('TC-TBL-03 search with no match shows empty state @regression', async ({ app }) => {
    await app.locator('#search').fill('zzzz');
    await expect(app.locator('#rows')).toContainText('No projects match your search.');
    await expect(app.locator('#table-count')).toHaveText('Showing 0 of 6 projects');
  });

  test('TC-TBL-04 clearing search restores all rows @regression', async ({ app }) => {
    await app.locator('#search').fill('atlas');
    await app.locator('#search').fill('');
    await expect(app.locator('#rows tr')).toHaveCount(6);
  });

  test('TC-TBL-05 sort by project toggles ascending/descending @regression', async ({ app }) => {
    const names = async () => (await app.locator('#rows tr td:first-child').allInnerTexts()).map((s) => s.trim());
    await app.locator('#sort-name').click();
    const first = await names();
    await app.locator('#sort-name').click();
    const second = await names();
    expect(first).not.toEqual(second);
    expect(first).toEqual([...second].reverse());
    const sortedAsc = [...first].sort((a, b) => a.localeCompare(b));
    expect([sortedAsc, [...sortedAsc].reverse()]).toContainEqual(first);
  });

  test('TC-TBL-06 sort by owner reorders rows @regression', async ({ app }) => {
    const before = await app.locator('#rows').innerText();
    await app.locator('#sort-owner').click();
    expect(await app.locator('#rows').innerText()).not.toBe(before);
  });

  test('TC-TBL-07 row View action gives feedback @regression', async ({ app }) => {
    await app.locator('#row-action-1').click();
    await expect(app.locator('.toast')).toContainText('API Test Suite selected.');
  });

  // INTENTIONAL FAILURE: the table really has 6 rows. Used to practise reading failed-build
  // reports (screenshot, video, trace, JUnit/Allure failure details) in the pipeline.
  test('TC-TBL-99 [INTENTIONAL FAIL] table should contain 7 projects @intentional-fail @regression', async ({ app }) => {
    await expect(app.locator('#rows tr')).toHaveCount(7);
  });
});
