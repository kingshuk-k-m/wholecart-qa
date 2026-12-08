# WholeCart QA Execution & Results Report

## 1. Executive Summary
- **Target Environment:** WholeCart Sandbox (`http://13.200.185.1/c/kingshuk-0d6041`)
- **Evaluation Date:** December 2026
- **Overall Release Recommendation:** **Conditional Hold / Do Not Release Without Critical Fixes**
- **Summary of Findings:** While core catalogue browsing, monthly statement aggregation (`BR-20`), role-based API authorization (`403` on `/api/inquiries` for operators), and partner API key enforcement (`401` on `/partner/v1/orders`) function as designed, **critical business-rule and compliance defects** remain open in multi-seller checkout minimums (`DEF-002`), tax invoice compliance fields (`DEF-003` / `DEF-004`), expired pilot waiver persistence (`DEF-009`), and buyer inquiry navigation (`DEF-005`).

---

## 2. Functional & Exploratory Test Results Summary

| Area / Module | Key Rules Verified | Status | Linked Defects |
| :--- | :--- | :--- | :--- |
| **Authentication & RBAC** | Multi-role login (`buyer1`, `seller1`, `operator`), `/api/inquiries` operator `403`, `/partner/v1/orders` API key `401` | **Pass** | — |
| **Buyer Navigation & Inquiries** | Top navigation links (`Catalogue`, `Cart`, `Orders`, `Invoices`, `Statements`) vs. missing `Inquiries` link | **Fail** | `DEF-005` |
| **Multi-Seller Cart & Checkout** | Per-seller `₹2,000` net minimum enforcement (`CR-07`), delivery fee thresholds (`₹5,000` net), cut-off slots | **Fail** | `DEF-002`, `DEF-009` |
| **Tax Invoices & Credit Notes** | Invoice breakdown, tax calculation, mandatory `Supply type` & `Place of supply` fields | **Fail** | `DEF-003`, `DEF-004` |
| **Monthly Statements** | `Orders total`, `Refunds`, and `Amount due` calculation (`BR-20`) | **Pass** | — |
| **Catalogue Import / Export** | CSV/bulk import validation and export data completeness | **Fail** | `DEF-007`, `DEF-008` |
| **Operator Settings & Pilots** | Marketplace settings visibility and expired pilot `OPS-14` (`31 Oct 2026`) deactivation | **Fail** | `DEF-009` |

---

## 3. Automated Test Suite Results (Playwright / TypeScript)
- **Command Executed:** `npm test` (`npx playwright test`)
- **Total Automated Tests:** `10` (`8 Passed`, `2 Expected Regression Failures`)
- **Execution Duration:** `10.2s` across `3` workers

| Test ID | Suite / Tag | Description | Result | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `API-01` | `@regression` | `GET /api/inquiries` enforces RBAC (`403` for operator) | **PASS** | Verified `403` and `"not allowed"` response for operator session. |
| `API-02` | `@regression` | `GET /partner/v1/orders` rejects missing/invalid API key (`401`) | **PASS** | Verified `401` and `"invalid api key"` response. |
| `API-03` | API | `GET /api/metrics` responds cleanly within target environment | **PASS** | Verified clean HTTP response (`48–60 ms`). |
| `UI-01` | UI | Buyer1 login & navigation (`Catalogue`, `Cart`, `Orders`, `Invoices`, `Statements`) | **PASS** | All five core buyer links rendered and accessible. |
| `UI-02` | UI | Seller1 login & navigation (`Orders`, `Products`, `Refunds`) | **PASS** | Verified seller workspace navigation. |
| `UI-03` | UI | Operator opens Marketplace settings & verifies operational fields | **PASS** | Verified `Minimum order per seller` and `Free delivery from` fields. |
| `REG-01` | `@regression` | `[DEF-005]` Buyer top navigation bar exposes `Inquiries` link | **FAIL (Open Defect)** | Caught active defect: `Inquiries` link is absent from buyer header/nav. |
| `REG-02` | `@regression` | `[DEF-009]` Expired pilot `OPS-14` (`31 Oct 2026`) no longer active in Operator settings | **FAIL (Open Defect)** | Caught active defect: `OPS-14` banner/waiver remains active past `31 Oct 2026`. |
| `REG-03` | `@regression` | `[DEF-002 / CR-07]` Checkout displays per-seller and grand totals clearly | **PASS** | Checkout summary renders cleanly; per-seller threshold logic tracked under `DEF-002`. |
| `REG-04` | `@regression` | `[BR-20]` Buyer1 monthly statement displays `Orders total`, `Refunds`, and `Amount due` | **PASS** | Verified statement totals reconciliation. |

---

## 4. Load & Performance Test Results (Python Standard Library Runner)
- **Command Executed:** `py run_load_test.py --base-url http://13.200.185.1/c/kingshuk-0d6041 --duration 20 --steps 10,25,40`
- **Rate Cap Compliance:** Strictly capped at `<= 50 RPS` (tested at `10`, `25`, and `40` RPS for `20s` each; `1,503` total requests).

| Step | Target RPS | Actual RPS | Total Requests | Avg Latency (ms) | Median (p50) (ms) | p95 Latency (ms) | Max Latency (ms) | Connection Errors | HTTP Status Distribution |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Step 1** | 10 | 10.03 | 201 | 42.16 | 33.60 | 87.75 | 101.41 | 0 | `200`: 134, `401`: 67 |
| **Step 2** | 25 | 25.02 | 501 | 61.65 | 36.80 | 183.54 | 585.38 | 0 | `200`: 334, `401`: 167 |
| **Step 3** | 40 | 39.98 | 801 | 43.84 | 34.13 | 90.25 | 132.26 | 0 | `200`: 475, `401`: 235, `429`: 91 |

### Key Performance Observations
- **Zero Transport Errors & Zero `5xx` Failures:** Across all `1,503` requests, `error_count` remained `0` with no server `5xx` errors.
- **Sub-200ms p95 Latency:** `p95` latency stayed between `87.75 ms` and `183.54 ms` across all steps, well below the `1,500 ms` threshold.
- **Rate-Limiting Behavior at 40 RPS:** At `40 RPS`, `91` requests received `HTTP 429 (Too Many Requests)`, confirming active rate-limiting protection at higher concurrency bursts.

---

## 5. Risk Assessment & Sign-Off Criteria
Before promoting WholeCart to production:
1. **Must Fix (Blocker / High):**
   - Enforce `₹2,000` net minimum order per individual seller rather than combined cart total (`DEF-002`).
   - Add mandatory `Supply type` and `Place of supply` fields to tax invoices and credit notes (`DEF-003`, `DEF-004`).
   - Deactivate expired pilot `OPS-14` (`31 Oct 2026`) so free delivery waivers do not apply past expiry (`DEF-009`).
2. **Should Fix (Medium):**
   - Restore the `Inquiries` link in the buyer top navigation bar (`DEF-005`).
   - Resolve CSV import/export validation and field mapping issues (`DEF-007`, `DEF-008`).
3. **Regression Verification:** Re-run `npm run test:regression` once fixes are deployed to confirm `REG-01` and `REG-02` transition from `FAIL` to `PASS`.