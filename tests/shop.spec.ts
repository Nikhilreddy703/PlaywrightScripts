import { test, expect } from './helpers/fixtures';

test.describe('Shop & checkout', () => {
  test.beforeEach(async ({ openArea }) => { await openArea('shop'); });

  test('TC-SHP-01 catalog shows 8 products @smoke @regression', async ({ app }) => {
    await expect(app.locator('#product-result-count')).toHaveText('8 products');
    await expect(app.locator('#product-grid article')).toHaveCount(8);
  });

  test('TC-SHP-02 search and category filter narrow results @regression', async ({ app }) => {
    await app.locator('#product-search').fill('lamp');
    await expect(app.locator('#product-result-count')).toHaveText('1 product');
    await app.locator('#clear-filters').click();
    await app.locator('#category-filter').selectOption({ label: 'Home' });
    await expect(app.locator('#product-result-count')).toHaveText('2 products');
  });

  test('TC-SHP-03 add to cart updates count and totals @smoke @regression', async ({ app }) => {
    await app.locator('#add-headphones').click();
    await app.locator('#add-mug').click();
    await app.locator('#add-mug').click();
    await expect(app.locator('#cart-count')).toHaveText('3');
    await expect(app.locator('#cart-subtotal')).toHaveText('$118.49');
    await expect(app.locator('#cart-total')).toHaveText('$118.49');
  });

  test('TC-SHP-04 checkout is disabled for an empty cart @regression', async ({ app }) => {
    await expect(app.locator('#begin-checkout')).toBeDisabled();
  });

  test('TC-SHP-05 full checkout with cash on delivery @smoke @regression', async ({ app }) => {
    await app.locator('#add-keyboard').click();
    await app.locator('#begin-checkout').click();
    await app.locator('#address-name').fill('Test User');
    await app.locator('#address-email').fill('test@example.com');
    await app.locator('#address-line').fill('1 Main Street');
    await app.locator('#address-city').fill('Hyderabad');
    await app.locator('#address-postal').fill('500001');
    await app.locator('#address-country').selectOption({ label: 'India' });
    await app.locator('#field-input-radio-payment-method-cod-2').check();
    await app.locator('#place-order').click();
    await expect(app.locator('#order-success')).toContainText('ORDER COMPLETE');
  });
});
