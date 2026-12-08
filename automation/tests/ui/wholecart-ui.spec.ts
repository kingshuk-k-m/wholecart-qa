import { test, expect } from '@playwright/test';
import { TEST_CONFIG } from '../test-data';
import { loginUi } from '../auth-helper';

test.describe('WholeCart UI Navigation & Core Role Workflows', () => {
  test('UI-01: Buyer1 can log in and browse Catalogue, Cart, Orders, Invoices, and Statements', async ({ page }) => {
    await loginUi(page, TEST_CONFIG.users.buyer1);

    await page.locator('text=Catalogue').first().waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
    const navText = (await page.locator('nav, header, body').allInnerTexts()).join(' ');
    for (const label of ['Catalogue', 'Cart', 'Orders', 'Invoices', 'Statements']) {
      expect(navText).toContain(label);
    }
  });

  test('UI-02: Seller1 can log in and view Orders, Products, and Refunds navigation', async ({ page }) => {
    await loginUi(page, TEST_CONFIG.users.seller1);

    const navText = (await page.locator('nav, header, body').allInnerTexts()).join(' ');
    for (const label of ['Orders', 'Products', 'Refunds']) {
      expect(navText).toContain(label);
    }
  });

  test('UI-03: Operator can open Marketplace settings and see key operational fields', async ({ page }) => {
    await loginUi(page, TEST_CONFIG.users.operator);

    const settingsLink = page.locator('a:has-text("Settings"), button:has-text("Settings")').first();
    if (await settingsLink.isVisible().catch(() => false)) {
      await settingsLink.click();
    }

    const bodyText = (await page.locator('body').innerText()) || '';
    expect(bodyText).toContain('Marketplace settings');
    expect(bodyText).toContain('Minimum order per seller');
    expect(bodyText).toContain('Free delivery from');
  });
});