# WholeCart Automated Test Suite (API + UI + Regression)

This project provides an automated API, UI, and regression test suite for the **WholeCart** platform using **Playwright Test** (`@playwright/test`) and **TypeScript**.

## Prerequisites
- **Node.js** 18+ and **npm**
- Network access to the target WholeCart environment (`http://13.200.185.1/c/kingshuk-0d6041`)

## Setup & One-Command Execution

1. **Install dependencies and Playwright Chromium browser:**
   ```bash
   npm install && npx playwright install chromium
   ```

2. **Optional environment configuration:**
   Copy `.env.example` to `.env` if you need to override `WC_BASE_URL`, credentials, or `WC_PARTNER_API_KEY`.

3. **Run the entire suite (API + UI + Regression) with one command:**
   ```bash
   npm test
   ```

### Additional Useful Commands
- Run only API tests: `npm run test:api`
- Run only UI tests: `npm run test:ui`
- Run only tagged regression tests: `npm run test:regression`
- View HTML report after a run: `npm run test:report`

## Regression Test Selection Strategy
The `@regression` suite targets high-risk areas identified during functional and API testing:
- **Access Control & Partner Auth (`API-01`, `API-02`):** Protects inquiry role boundaries (`403` for `operator`) and partner order endpoints (`401` on invalid/missing `X-Api-Key`).
- **Navigation & Messaging Entry Points (`REG-01` / `DEF-005`):** Verifies buyer access to `Inquiries`.
- **Pilot Expiry & Delivery Rules (`REG-02` / `DEF-009`, `REG-03` / `DEF-002`):** Guards against expired `OPS-14` fee waivers and multi-seller threshold regressions.
- **Billing & Statement Accuracy (`REG-04` / `BR-20`):** Confirms monthly statement lines (`Orders total`, `Refunds`, `Amount due`) render consistently.
