# Defect Log — WholeCart B2B Marketplace (`WC-FDD-1.0-5cf3`)

## Summary by Severity
* **High:** 3 (`DEF-002`, `DEF-003`, `DEF-009`)
* **Medium:** 5 (`DEF-004`, `DEF-006`, `DEF-007`, `DEF-008`, `DEF-010`)
* **Low:** 2 (`DEF-001`, `DEF-005`)
* **Total Logged Defects:** 10

---

### DEF-001: Delivery slots do not auto-refresh when changing delivery date on Checkout
* **Severity:** Low
* **Area / Screen:** Buyer Checkout (`Delivery date` / `Delivery slot`)
* **Rule Reference:** `BR-06`
* **Role & Test Data:** `buyer1` (`Spice Route Kitchen`), changing delivery date from `12/07/2026` to `12/08/2026`
* **Steps to Reproduce:**
  1. Log in as `buyer1` and proceed to **Checkout** with items in the cart.
  2. Observe same-day disabled morning slots (`08:00–11:00`, `11:00–14:00`) for the current date.
  3. Change the **Delivery date** input to the following day without clicking **Show slots**.
* **Expected Result:** Slot availability refreshes automatically when the delivery date changes.
* **Actual Result:** Delivery slots remain disabled with same-day messages until the user explicitly clicks **Show slots**.

---

### DEF-002: Multi-seller checkout bypasses ₹2,000 minimum net order per seller (`CR-07`)
* **Severity:** High
* **Area / Screen:** Buyer Checkout (`Place order` validation)
* **Rule Reference:** `CR-07`
* **Role & Test Data:** `buyer1`, multi-seller cart where combined Net `>= ₹2,000` but individual seller Net `< ₹2,000`
* **Steps to Reproduce:**
  1. Add items from two or more sellers such that at least one seller's Net subtotal is below `₹2,000`, while the combined cart Net subtotal is `>= ₹2,000`.
  2. Proceed to **Checkout**, select a valid delivery date and slot, and click **Place order**.
* **Expected Result:** Checkout enforces the `₹2,000` minimum net threshold **per seller** and blocks order placement when any seller is below `₹2,000`.
* **Actual Result:** Checkout validates against the combined cart Net subtotal and allows placing orders containing sub-`₹2,000` seller sub-orders.

---

### DEF-003: B2B Tax Invoice omits `Supply type: B2B` and `Place of supply` (`CR-09`)
* **Severity:** High
* **Area / Screen:** Buyer Invoices (`INV-00001` for `WC-01001-1`)
* **Rule Reference:** `CR-09`
* **Role & Test Data:** `buyer1`, Invoice `INV-00001`
* **Steps to Reproduce:**
  1. Log in as `buyer1` and navigate to **Invoices**.
  2. Open generated tax invoice `INV-00001`.
  3. Inspect header and GST compliance fields.
* **Expected Result:** Tax invoice explicitly displays `Supply type: B2B` and `Place of supply` as mandated by `CR-09`.
* **Actual Result:** Both `Supply type` and `Place of supply` are missing from the invoice document.

---

### DEF-004: Tax invoice displays ₹0.01 rounding discrepancy between summary tax and total (`BR-07`)
* **Severity:** Medium
* **Area / Screen:** Buyer Invoices (`INV-00001`)
* **Rule Reference:** `BR-07`
* **Role & Test Data:** `buyer1`, Invoice `INV-00001`
* **Steps to Reproduce:**
  1. Open Invoice `INV-00001` as `buyer1`.
  2. Compare the summary `Tax` figure (`₹273.78`) against the invoice `Total` (`₹5749.51`) and line-item amounts.
* **Expected Result:** Invoice summary tax and grand total reconcile with zero rounding discrepancy under `BR-07`.
* **Actual Result:** Invoice displays `Tax ₹273.78` while showing `Total ₹5749.51`, creating a `₹0.01` mismatch between summary tax and summed line totals.

---

### DEF-005: Missing `Inquiries` navigation link in buyer top bar (`CR-11`)
* **Severity:** Low
* **Area / Screen:** Buyer Portal Top Navigation Bar
* **Rule Reference:** `CR-11`
* **Role & Test Data:** `buyer1` (`Spice Route Kitchen`)
* **Steps to Reproduce:**
  1. Log in as `buyer1`.
  2. Inspect all top navigation links (`Catalogue`, `Cart`, `Orders`, `Invoices`, `Statements`, `Brief`, `Design doc`, `Release notes`, `API`).
* **Expected Result:** A dedicated `Inquiries` link is available in the buyer navigation bar to review active buyer-seller inquiries.
* **Actual Result:** No `Inquiries` link is present in the buyer top navigation bar.

---

### DEF-006: `Message seller` button is inactive/non-working on Buyer Order History rows (`CR-11`)
* **Severity:** Medium
* **Area / Screen:** Buyer Order History (`Orders`)
* **Rule Reference:** `CR-11`
* **Role & Test Data:** `buyer1`, Order History rows (`WC-01007-1`, `WC-01007-2`, `WC-01007-3`)
* **Steps to Reproduce:**
  1. Log in as `buyer1` and open **Orders**.
  2. Attempt to click **Message seller** on any order row.
* **Expected Result:** Clicking **Message seller** opens an inquiry composition dialog/page for that order.
* **Actual Result:** The **Message seller** button is inactive/non-responsive across all order rows.
* **Evidence:** `image_1476ce.png`

---

### DEF-007: Seller CSV import counts invalid negative-stock row as imported without line error (`IF-01`)
* **Severity:** Medium
* **Area / Screen:** Seller Products (`CSV Import`)
* **Rule Reference:** `IF-01`, `BR-01`
* **Role & Test Data:** `seller2` (`FreshFarm Foods`), 2-row CSV where row 1 is unchanged and row 2 has negative stock
* **Steps to Reproduce:**
  1. Log in as `seller2` and open **Products**.
  2. Upload a valid 2-row CSV and verify both items appear.
  3. Upload a second 2-row CSV keeping row 1 unchanged and setting a negative stock value on row 2.
  4. Check the import status banner and **Products** list.
* **Expected Result:** Negative stock is rejected per `BR-01`, and `IF-01` reports the rejected line number and validation reason without counting it as imported.
* **Actual Result:** Banner states 2 rows were imported successfully, while row 2 is silently omitted from **Products** with no error feedback.

---

### DEF-008: Operator logistics export shows 0 rows across runs and downloads header-only CSV
* **Severity:** Medium
* **Area / Screen:** Operator Logistics Exports (`Run export now`)
* **Rule Reference:** Operator Logistics Export Specification
* **Role & Test Data:** `operator`, active orders present in December 2026
* **Steps to Reproduce:**
  1. Log in as `operator` and open **Logistics export**.
  2. Observe runs `71`–`78` showing `Rows: 0`, and click **Run export now**.
  3. Download and open the exported CSV file.
* **Expected Result:** Export populates scheduled delivery rows (`order_number`, `buyer_name`, `delivery_address`, `delivery_date`, `slot_start`, `slot_end`, `pieces`) or displays clear filter criteria explaining empty results.
* **Actual Result:** Every run outputs `0` rows, and the downloaded CSV contains only column headers with zero data rows.
* **Evidence:** `image_ad7736.png`, `image_ad79e2.png`

---

### DEF-009: Expired Pilot `OPS-14` continues waiving delivery fees for `buyer3` past 31 Oct 2026
* **Severity:** High
* **Area / Screen:** Buyer Checkout (`buyer3` / `शर्मा भोजनालय`)
* **Rule Reference:** `OPS-14`
* **Role & Test Data:** `buyer3`, cart item from `FreshFarm Foods` (`Net ₹600.00`), active store date `2026-12-07`
* **Steps to Reproduce:**
  1. Log in as `buyer3` while the store clock is in December 2026 (`2026-12-07`).
  2. Add an item with Net value under `₹3,000` (`₹600.00`) and proceed to **Checkout**.
  3. Inspect the pilot banner and `Delivery (incl. tax)`.
* **Expected Result:** Because Pilot `OPS-14` ended on `31 Oct 2026`, `buyer3` should be charged `₹118.00` (`₹100.00 + 18% GST`) for orders below `₹3,000` net.
* **Actual Result:** Banner still states `"Pilot OPS-14: free delivery on all your orders until 31 Oct 2026."` and `Delivery (incl. tax)` remains `₹0.00`.
* **Evidence:** `image_ad85fc.png`

---

### DEF-010: Multiple full refund requests can be raised simultaneously on the same order
* **Severity:** Medium
* **Area / Screen:** Buyer Order Refund / Seller Refund and exchange requests (`WC-01007-1`)
* **Rule Reference:** Refund & Exchange Workflow
* **Role & Test Data:** `buyer1` and `seller1` on delivered order `WC-01007-1` (`₹1191.42`)
* **Steps to Reproduce:**
  1. As `buyer1`, submit a `full` refund request (`₹1191.42`) on order `WC-01007-1`.
  2. While the request is still in `requested` state (or after rejection), submit a second `full` refund request on the same order.
  3. Log in as `seller1` and open **Refunds**.
* **Expected Result:** System prevents duplicate concurrent full refund requests on the same order.
* **Actual Result:** Multiple `full` refund requests (`₹1191.42`) appear simultaneously with active `Approve` and `Reject` buttons, creating duplicate payout risk.
* **Evidence:** `image_b9626b.png`, `image_b9628d.png`