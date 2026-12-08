# Test Plan — WholeCart B2B Marketplace (`WC-FDD-1.0-5cf3`)

## 1. Purpose & Objectives
The objective of this test plan is to define the scope, strategy, environment, and verification criteria used to evaluate the functional readiness, business rule compliance, financial accuracy, and interface security of the **WholeCart** B2B marketplace platform.

Key verification goals:
* Validate end-to-end order lifecycle flows across Buyer, Seller, and Operator roles.
* Verify adherence to core Business Rules (`BR-01` through `BR-24`), Compliance Rules (`CR-07`, `CR-09`, `CR-11`), and Interface Contracts (`IF-01`, `IF-03`).
* Confirm financial accuracy across multi-seller cart totals, per-seller delivery fees, GST calculations, tax invoices, partial/full refunds, and monthly statements.
* Verify API authentication and role-based access control (`RBAC`) on REST and Partner APIs.

## 2. Scope

### 2.1 In-Scope Modules
* **Buyer Portal:** Catalogue browsing, multi-seller cart management, checkout validation, delivery slot selection, order placement & sub-order splitting, 5-minute order cancellation, reorder, tax invoice inspection, refund/exchange requests, monthly statements, and buyer-seller inquiry entry points.
* **Seller Portal:** Order fulfillment workflow (`Accept` -> `Ship` -> `Deliver`), product catalog management, bulk CSV product import (`IF-01`), and refund/exchange request review (`Approve` / `Reject`).
* **Operator Portal:** Marketplace configuration (`Same-day cut-off`, `Cancellation window`, `Orders per delivery slot`, `Minimum order per seller`, `Free delivery threshold`, `Delivery fee`, `Store clock`), active pilot monitoring (`OPS-14`), and hourly/manual logistics CSV exports.
* **API Layer:** Swagger/OpenAPI endpoints including role-restricted `/api/inquiries` and key-protected `/partner/v1/orders` (`IF-03`).

### 2.2 Out-of-Scope
* Load, stress, and high-concurrency performance benchmarking.
* Automated CI/CD pipeline integration and browser compatibility matrix testing beyond desktop Chromium.
* Database server infrastructure and infrastructure-level penetration testing.

## 3. Test Environment & Test Data

### 3.1 Environment Details
* **Target Instance:** `http://13.200.185.1/c/kingshuk-0d6041/`
* **Active Store Dates During Execution:** December 7–8, 2026 (`2026-12-07` to `2026-12-08`)
* **Browser & Tools:** Desktop Chrome/Edge, OpenAPI/Swagger UI (`/docs`), Spreadsheet viewer for CSV validation.

### 3.2 User Roles & Credentials
| Role | Username | Account / Entity Name | Primary Test Focus |
| :--- | :--- | :--- | :--- |
| Buyer | `buyer1` | Spice Route Kitchen | Multi-seller checkout, invoices, fulfillment verification, partial refunds, monthly statements |
| Buyer | `buyer2` | Café Dosa Corner | Order cancellation within window, stock restoration, reorder, per-seller free delivery |
| Buyer | `buyer3` | शर्मा भोजनालय | Pilot `OPS-14` free delivery expiry boundary testing |
| Seller | `seller1` | WholeCart Direct | Order fulfillment (`Accept` -> `Ship` -> `Deliver`), refund approval/rejection |
| Seller | `seller2` | FreshFarm Foods | Product CSV bulk import (`IF-01`) positive and negative validation |
| Operator | `operator` | Marketplace Operations | Settings, store clock, logistics export CSV, API RBAC & Partner API auth |

## 4. Test Approach & Methodology
1. **Requirements-Based Functional Testing:** Map every FDD business rule (`BR-*`), compliance requirement (`CR-*`), and interface (`IF-*`) to positive and negative test scenarios.
2. **End-to-End Cross-Role Workflow Testing:** Execute stateful transactions spanning Buyer -> Seller -> Buyer -> Operator (e.g., Order Placement -> Delivery -> Invoice -> Partial Refund -> Statement Deduction).
3. **Boundary Value & Equivalence Partitioning:** Test threshold boundaries for per-seller minimum order (`₹2,000`), per-seller free delivery (`₹3,000`), cancellation window (`5` / `10` minutes), same-day cut-off times (`10:00` / `13:00`), and pilot end dates (`31 Oct 2026`).
4. **Data & File Interface Testing:** Validate CSV schema, row counts, and line-level error reporting for Seller Product Imports and Operator Logistics Exports.
5. **API Security & Authorization Testing:** Verify HTTP `401` and `403` enforcement via Swagger UI across role-restricted and partner-authenticated endpoints.

## 5. Entry & Exit Criteria
* **Entry Criteria:** Staging environment accessible; FDD (`WC-FDD-1.0-5cf3`) available; seeded buyer, seller, and operator accounts active.
* **Exit Criteria:** All planned test scenarios executed across Buyer, Seller, Operator, and API modules; all discovered defects documented with clear reproduction steps and evidence; operator settings restored to baseline defaults (`10:00` cut-off, `5` minute cancellation window).

## 6. Risks & Mitigations
* **Shared State Across Multi-Role Tests:** Changing operator settings (such as cancellation window or store clock) impacts concurrent buyer/seller flows. *Mitigation:* Execute operator setting tests in isolated windows and restore baseline defaults immediately after verification.
* **Historical Seeded Data vs. Live Orders:** Seeded pilot flags (`OPS-14`) or historical orders may behave differently from newly created records. *Mitigation:* Test both existing seeded accounts (`buyer3`) and newly placed orders (`WC-01007-*`).