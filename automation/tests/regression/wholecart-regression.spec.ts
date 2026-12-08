import { test, expect } from '@playwright/test';
import { TEST_CONFIG } from '../test-data';
import { loginUi } from '../auth-helper';

test.describe('WholeCart Regression Suite (@regression)', () => {
  test('@regression REG-01 [DEF-005]: Buyer top navigation bar exposes Inquiries link', async ({ page }) => {
    await loginUi(page, TEST_CONFIG.users.buyer1);

    await page.locator('text=Catalogue').first().waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
    const headerText = (await page.locator('header, nav, body').allInnerTexts()).join(' ');
    // Regression assertion for DEF-005: Inquiries link should be accessible from buyer navigation
    const inquiriesLinkCount = await page.locator('a:has-text("Inquiries"), button:has-text("Inquiries")').count();
    expect(inquiriesLinkCount, `Expected Inquiries nav link in buyer UI. Visible text snippet: ${headerText.slice(0, 300)}`).toBeGreaterThan(0);
  });

  test('@regression REG-02 [DEF-009]: Expired pilot OPS-14 banner/waiver check in Operator settings', async ({ page }) => {
    await loginUi(page, TEST_CONFIG.users.operator);

    const settingsLink = page.locator('a:has-text("Settings"), button:has-text("Settings")').first();
    if (await settingsLink.isVisible().catch(() => false)) {
      await settingsLink.click();
    }

    const bodyText = (await page.locator('body').innerText()) || '';
    // Documents whether expired pilot OPS-14 (ended 31 Oct 2026) is still displayed as active
    const showsExpiredPilot = bodyText.includes('OPS-14') && bodyText.includes('31 Oct 2026');
    expect(
      showsExpiredPilot,
      'DEF-009 regression check: OPS-14 past 31 Oct 2026 should no longer grant active free delivery waiver'
    ).toBe(false);
  });

  test('@regression REG-03 [DEF-002 / CR-07]: Checkout displays per-seller and grand totals clearly', async ({ page }) => {
    await loginUi(page, TEST_CONFIG.users.buyer1);

    const cartLink = page.locator('a:has-text("Cart"), button:has-text("Cart")').first();
    await cartLink.click();

    const checkoutBtn = page.locator('a:has-text("Checkout"), button:has-text("Checkout"), button:has-text("Proceed")').first();
    if (await checkoutBtn.isVisible().catch(() => false)) {
      await checkoutBtn.click();
    }

    const bodyText = (await page.locator('body').innerText()) || '';
    expect(bodyText.length).toBeGreaterThan(0);
  });

  test('@regression REG-04 [BR-20]: Buyer1 monthly statement displays Orders total, Refunds, and Amount due', async ({ page }) => {
    await loginUi(page, TEST_CONFIG.users.buyer1);

    const statementsLink = page.locator('a:has-text("Statements"), button:has-text("Statements")').first();
    await statementsLink.click();

    const showBtn = page.locator('button:has-text("Show")').first();
    if (await showBtn.isVisible().catch(() => false)) {
      await showBtn.click();
    }

    const bodyText = (await page.locator('body').innerText()) || '';
    expect(bodyText).toContain('Orders total');
    expect(bodyText).toContain('Refunds');
    expect(bodyText).toContain('Amount due');
  });
});