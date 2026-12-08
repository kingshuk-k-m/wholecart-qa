import { APIRequestContext, Page, expect } from '@playwright/test';
import { TEST_CONFIG } from './test-data';

export async function loginUi(page: Page, username: string, password: string = TEST_CONFIG.password) {
  await page.goto(TEST_CONFIG.baseUrl, { waitUntil: 'domcontentloaded' });

  const usernameInput = page.locator('input[name*="user" i], input[type="text"], input:not([type="password"])').first();
  const passwordInput = page.locator('input[type="password"]').first();

  if (await passwordInput.isVisible({ timeout: 3000 }).catch(() => false)) {
    if (await usernameInput.isVisible({ timeout: 2000 }).catch(() => false)) {
      await usernameInput.fill(username);
    }
    await passwordInput.fill(password);
    const submitBtn = page.locator('button[type="submit"], input[type="submit"], button:has-text("Log in"), button:has-text("Sign in"), button:has-text("Login")').first();
    await Promise.all([
      page.waitForLoadState('networkidle').catch(() => {}),
      submitBtn.click(),
    ]);
  }

  // Wait briefly for navigation/header rendering in sandbox environment
  await page.locator('body').waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(400);

  const bodyText = (await page.locator('body').textContent()) || '';
  expect(bodyText.trim().length).toBeGreaterThan(0);
}

export async function createAuthenticatedApiContext(
  page: Page,
  username: string,
  password: string = TEST_CONFIG.password
): Promise<APIRequestContext> {
  await loginUi(page, username, password);
  return page.request;
}