# Test Scenarios & Requirements Traceability Matrix

## 1. Requirements Traceability Matrix (RTM)

| Rule / Spec ID | Requirement Summary | Test Scenario IDs | Test Case IDs | Status | Linked Defect(s) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BR-01** | Stock decrements on order placement, restores on cancellation, and cannot be negative | `TS-03`, `TS-04`, `TS-07` | `TC-006`, `TC-007`, `TC-014` | **Partial Fail** | `DEF-007` |
| **BR-05** | Delivery slot capacity limits orders per slot | `TS-02`, `TS-09` | `TC-004`, `TC-019` | **Pass** | — |
| **BR-06** | Same-day delivery restricted to afternoon/evening slots and subject to cut-off time (`10:00`) | `TS-02`, `TS-09` | `TC-003`, `TC-004`, `TC-019` | **Partial Fail** | `DEF-001` |
| **BR-07** | Tax calculation & half-up rounding consistency across line items and invoice totals | `TS-05` | `TC-009`, `TC-010` | **Fail** | `DEF-004` |
| **BR-11** | Buyers can cancel orders within the configured cancellation window (`5` mins default) | `TS-04`, `TS-09` | `TC-007`, `TC-018` | **Pass** | — |
| **BR-16** | Buyers can reorder items from past/cancelled sub-orders into cart | `TS-04` | `TC-008` | **Pass** | — |
| **BR-20** | Monthly statements accurately aggregate delivered orders and deduct approved refunds | `TS-06` | `TC-012`, `TC-013` | **Pass** | — |
| **BR-24** | Operator store clock & marketplace settings govern cut-offs, windows, and delivery thresholds | `TS-09` | `TC-018`, `TC-019`, `TC-020` | **Pass** | — |
| **CR-07** | Minimum net order value of `₹2,000` must be enforced **per seller** at checkout | `TS-01` | `TC-001`, `TC-002` | **Fail** | `DEF-002` |
| **CR-09** | B2B Tax Invoices must display `Supply type: B2B` and `Place of supply` | `TS-05` | `TC-009` | **Fail** | `DEF-003` |
| **CR-11** | Buyer-seller inquiry workflow allows initiating order inquiries without attachments | `TS-08` | `TC-016`, `TC-017` | **Fail** | `DEF-005`, `DEF-006` |
| **IF-01** | Seller CSV import validates rows and reports line-level errors for invalid values | `TS-07` | `TC-014`, `TC-015` | **Fail** | `DEF-007` |
| **IF-03** | Partner API endpoints enforce `X-Api-Key` authentication (`401` on missing/invalid key) | `TS-11` | `TC-023`, `TC-024` | **Pass** | — |
| **OPS-14** | Promotional pilot free delivery for `buyer3` ends automatically after `31 Oct 2026` | `TS-10` | `TC-021` | **Fail** | `DEF-009` |
| **OPS-EXP** | Operator logistics export outputs scheduled delivery rows in CSV format | `TS-10` | `TC-022` | **Fail** | `DEF-008` |
| **REF-WF** | Refund workflow validates line-item quantities and prevents duplicate active full refunds | `TS-06` | `TC-011`, `TC-012` | **Partial Fail** | `DEF-010` |

---

## 2. High-Level Test Scenarios

### TS-01: Multi-Seller Cart & Minimum Order Validation (`CR-07`)
* **Objective:** Verify that single-seller and multi-seller checkouts enforce the `₹2,000` minimum net order threshold per seller rather than on the combined cart subtotal.
* **Coverage:** Single-seller below `₹2,000` (blocked) vs. multi-seller where combined net `>= ₹2,000` but individual seller net `< ₹2,000`.

### TS-02: Checkout Delivery Date & Same-Day Slot Availability (`BR-05`, `BR-06`)
* **Objective:** Verify that changing the delivery date updates available delivery slots dynamically and enforces same-day morning slot restrictions and cut-off rules.
* **Coverage:** Date picker changes, `Show slots` behavior, same-day morning slot disabled messages.

### TS-03: Sub-Order Splitting & Stock Deduction on Order Placement (`BR-01`)
* **Objective:** Verify that multi-seller checkout splits orders into seller-specific sub-orders (`{checkout}-{seller_index}`) and decrements product stock accurately.
* **Coverage:** Buyer Order History sub-order display and Seller catalog stock verification.

### TS-04: Order Cancellation Window & Reorder Flow (`BR-11`, `BR-16`, `BR-01`)
* **Objective:** Verify that cancelling an order within the allowed window cancels the sub-order, restores inventory stock, and allows re-adding items via **Reorder**.
* **Coverage:** Immediate cancellation, stock restoration check, reorder cart population, and multi-seller sub-order UX observation.

### TS-05: Seller Fulfillment & B2B Tax Invoice Compliance (`CR-09`, `BR-07`)
* **Objective:** Verify end-to-end seller fulfillment (`Accept` -> `Ship` -> `Deliver`) and inspect generated tax invoices for mandatory B2B fields and GST rounding accuracy.
* **Coverage:** Status transitions across Seller/Buyer views, `INV-00001` header fields (`Supply type`, `Place of supply`), and line-item tax vs. invoice total rounding.

### TS-06: Partial & Full Refund Workflow and Monthly Statement Reconciliation (`BR-20`)
* **Objective:** Verify partial refund line-item selection, seller approval/rejection, duplicate full refund safeguards, and monthly statement `Amount due` deduction.
* **Coverage:** Line-item quantity validation (`Choose at least one line`), duplicate full refund stacking, partial refund approval (`₹241.74`), and December 2026 statement calculation (`₹1309.42 - ₹241.74 = ₹1067.68`).

### TS-07: Seller Bulk Product CSV Import (`IF-01`, `BR-01`)
* **Objective:** Verify valid product creation/updates via CSV upload and line-level rejection/error reporting when negative stock values are supplied.
* **Coverage:** Valid 2-row CSV import vs. mixed CSV with unchanged row 1 and negative stock on row 2.

### TS-08: Buyer-Seller Inquiry Navigation & Order History Messaging (`CR-11`)
* **Objective:** Verify that buyers can access an `Inquiries` view and initiate messages to sellers directly from Order History rows.
* **Coverage:** Top navigation bar inspection and `Message seller` button state on Order History rows.

### TS-09: Operator Marketplace Settings & Boundary Enforcement (`BR-24`, `BR-11`, `BR-06`)
* **Objective:** Verify that Operator setting updates (cancellation window, same-day cut-off time, per-seller `₹3,000` free delivery threshold) persist and govern checkout/order behavior.
* **Coverage:** `10`-minute cancellation window, `13:00` cut-off vs. real-time store clock, and multi-seller cart `> ₹3,000` combined where each seller `< ₹3,000`.

### TS-10: Pilot Expiration (`OPS-14`) & Operator Logistics Export
* **Objective:** Verify automatic expiration of Pilot `OPS-14` (`buyer3` free delivery ending `31 Oct 2026`) and validate manual/scheduled logistics CSV exports.
* **Coverage:** `buyer3` checkout in December 2026 (`₹600` net order) and Operator **Logistics exports** (`Run export now` & CSV download).

### TS-11: REST & Partner API Authentication & RBAC (`IF-03`)
* **Objective:** Verify role-based access control on `/api/inquiries` and `X-Api-Key` enforcement on `/partner/v1/orders`.
* **Coverage:** Swagger UI execution as `operator` returning `403 Forbidden` on `/api/inquiries` and `401 Unauthorized` on `/partner/v1/orders`.