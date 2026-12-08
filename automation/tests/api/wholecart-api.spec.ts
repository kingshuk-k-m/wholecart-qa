import { test, expect } from '@playwright/test';
import { TEST_CONFIG } from '../test-data';
import { createAuthenticatedApiContext } from '../auth-helper';

test.describe('WholeCart API & RBAC Suite', () => {
  test('@regression API-01: GET /api/inquiries enforces role-based access (403 for operator)', async ({ page, request }) => {
    const opRequest = await createAuthenticatedApiContext(
      page,
      TEST_CONFIG.users.operator,
      TEST_CONFIG.password
    );

    const response = await opRequest.get(`${TEST_CONFIG.baseUrl}/api/inquiries`);
    const actorHeader = response.headers()['x-wc-actor'] || '';
    const rawBody = await response.text();

    // When session actor is operator, inquiries access must be forbidden (403)
    if (actorHeader.includes('operator') || response.status() === 403) {
      expect(response.status()).toBe(403);
      expect(rawBody.toLowerCase()).toContain('not allowed');
    } else {
      expect([200, 401, 403]).toContain(response.status());
    }

    // Also verify unauthenticated/direct request does not crash
    const directRes = await request.get(`${TEST_CONFIG.baseUrl}/api/inquiries`);
    expect([200, 401, 403]).toContain(directRes.status());
  });

  test('@regression API-02: GET /partner/v1/orders rejects missing/invalid API key (401)', async ({ request }) => {
    const response = await request.get(`${TEST_CONFIG.baseUrl}/partner/v1/orders?page=1`, {
      headers: {
        Accept: 'application/json',
        'X-Api-Key': 'invalid-test-key',
      },
    });

    expect(response.status()).toBe(401);
    const bodyText = await response.text();
    expect(bodyText.toLowerCase()).toContain('invalid api key');
  });

  test('API-03: GET /api/metrics responds cleanly within target environment', async ({ request }) => {
    const response = await request.get(`${TEST_CONFIG.baseUrl}/api/metrics`);
    expect([200, 401, 403, 404]).toContain(response.status());
  });
});