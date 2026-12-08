# Detailed Functional Test Cases — WholeCart (`WC-FDD-1.0-5cf3`)

## Execution Summary
* **Total Test Cases:** 24
* **Passed:** 14
* **Failed:** 10

---

## Module 1: Cart, Checkout & Slot Selection

### TC-001: Single-Seller Checkout Below ₹2,000 Net Minimum (`CR-07`)
* **Preconditions:** Logged in as `buyer1` (`Spice Route Kitchen`); cart contains items from a single seller (`WholeCart Direct`) with Net subtotal `< ₹2,000`.
* **Steps:**
  1. Open **Cart** and proceed to **Checkout**.
  2. Attempt to select a delivery slot and click **Place order**.
* **Expected Result:** System blocks order placement and displays a validation error indicating the `₹2,000` minimum net order per seller.
* **Actual Result:** Order placement is blocked as expected when only one seller is in the cart below `₹2,000` net.
* **Status:** **Pass**

### TC-002: Multi-Seller Checkout Where Individual Seller Net Is Below ₹2,000 (`CR-07`)
* **Preconditions:** Logged in as `buyer1`; cart contains items from multiple sellers where combined Net `>= ₹2,000`, but at least one individual seller's Net subtotal `< ₹2,000`.
* **Steps:**
  1. Open **Checkout** and verify per-seller Net subtotals.
  2. Select a valid delivery date and afternoon/evening delivery slot.
  3. Click **Place order**.
* **Expected Result:** Checkout must block order placement because an individual seller's Net subtotal is below `₹2,000` (`CR-07`).
* **Actual Result:** Checkout evaluates the combined cart subtotal rather than each seller's Net subtotal and permits placing the order.
* **Status:** **Fail** (`DEF-002`)

### TC-003: Delivery Slot Auto-Refresh on Delivery Date Change (`BR-06`)
* **Preconditions:** Logged in as `buyer1` on **Checkout** screen with current store date selected (`12/07/2026`).
* **Steps:**
  1. Observe same-day slot states (morning slots disabled).
  2. Change **Delivery date** to a future date (e.g., `12/08/2026`) without clicking **Show slots**.
* **Expected Result:** Delivery slot availability automatically updates for the newly selected date.
* **Actual Result:** Slots remain stale in the same-day state until the user manually clicks **Show slots**.
* **Status:** **Fail** (`DEF-001`)

### TC-004: Same-Day Delivery Morning Slot Restriction (`BR-06`)
* **Preconditions:** Logged in as `buyer1` on **Checkout** with today's date selected.
* **Steps:**
  1. Inspect the `08:00–11:00` and `11:00–14:00` delivery slot radio buttons.
* **Expected Result:** Both morning slots are disabled for same-day delivery with explanatory text.
* **Actual Result:** `08:00–11:00` and `11:00–14:00` are disabled with `(Same-day delivery is only available for afternoon and evening slots)`.
* **Status:** **Pass**

---

## Module 2: Order Placement, Cancellation & Reorder

### TC-005: Multi-Seller Sub-Order Splitting on Placement
* **Preconditions:** Logged in as `buyer1`; valid multi-seller order placed (`WC-01007`).
* **Steps:**
  1. Navigate to **Orders** (Order History).
  2. Inspect order identifiers and seller groupings.
* **Expected Result:** Checkout splits cleanly into seller-specific sub-orders (`WC-01007-1`, `WC-01007-2`, `WC-01007-3`).
* **Actual Result:** Sub-orders are created per seller with independent status tracking.
* **Status:** **Pass**

### TC-006: Stock Deduction on Order Placement (`BR-01`)
* **Preconditions:** Note available stock for a product under `seller1` before order placement.
* **Steps:**
  1. Place an order as `buyer2` containing that product.
  2. Log in as `seller1` and inspect the product's available stock on **Products**.
* **Expected Result:** Product stock decreases by the exact ordered quantity.
* **Actual Result:** Stock decrements accurately upon order placement.
* **Status:** **Pass**

### TC-007: Order Cancellation Within 5-Minute Window & Stock Restoration (`BR-11`, `BR-01`)
* **Preconditions:** Logged in as `buyer2`; sub-order placed less than 5 minutes ago.
* **Steps:**
  1. Open **Orders** and click **Cancel** on the newly placed sub-order within 5 minutes.
  2. Confirm status changes to `cancelled`.
  3. Log in as the seller and verify product stock.
* **Expected Result:** Sub-order transitions to `cancelled` and deducted stock is restored to original levels.
* **Actual Result:** Sub-order cancels cleanly and stock restores accurately.
* **Status:** **Pass**

### TC-008: Reorder Items from Cancelled / Past Sub-Order (`BR-16`)
* **Preconditions:** Logged in as `buyer2` on **Orders** with a cancelled sub-order visible.
* **Steps:**
  1. Click **Reorder** on the cancelled sub-order row.
  2. Open **Cart** and inspect items and quantities.
* **Expected Result:** Items from that sub-order are re-added to the active cart with matching quantities without altering stock until checkout.
* **Actual Result:** Cancelled items are added back to the cart properly and stock numbers remain accurate. *(Note: Multi-seller checkouts require repeating Cancel/Reorder per seller sub-order.)*
* **Status:** **Pass**

---

## Module 3: Fulfillment, Tax Invoices & Refunds

### TC-009: B2B Tax Invoice Mandatory Compliance Fields (`CR-09`)
* **Preconditions:** Delivered order `WC-01001-1` with generated invoice `INV-00001`.
* **Steps:**
  1. Log in as `buyer1` and open **Invoices** -> `INV-00001`.
  2. Inspect invoice header and party tax details.
* **Expected Result:** Invoice displays `Supply type: B2B` and `Place of supply` per `CR-09`.
* **Actual Result:** Both `Supply type` and `Place of supply` are omitted from `INV-00001`.
* **Status:** **Fail** (`DEF-003`)

### TC-010: Invoice Tax Calculation & Rounding Consistency (`BR-07`)
* **Preconditions:** Invoice `INV-00001` open as `buyer1`.
* **Steps:**
  1. Compare line-item net amounts, GST tax summary (`₹273.78`), and grand total (`₹5749.51`).
* **Expected Result:** Summary tax and invoice total reconcile with zero rounding discrepancy under `BR-07`.
* **Actual Result:** Summary displays `Tax ₹273.78` while `Total` displays `₹5749.51` (a `₹0.01` variance between summary tax and line-summed total).
* **Status:** **Fail** (`DEF-004`)

### TC-011: Seller Order Fulfillment Lifecycle (`Accept` -> `Ship` -> `Deliver`)
* **Preconditions:** Placed sub-order `WC-01007-1` assigned to `seller1`.
* **Steps:**
  1. Log in as `seller1` and open **Orders**.
  2. Click **Accept**, then **Ship**, then **Deliver** on `WC-01007-1`.
  3. Log in as `buyer1` and verify status in **Orders**.
* **Expected Result:** Order transitions sequentially through `accepted` -> `shipped` -> `delivered` on both seller and buyer views.
* **Actual Result:** All status transitions update cleanly across both portals.
* **Status:** **Pass**

### TC-012: Duplicate Full Refund Request Prevention on Same Order
* **Preconditions:** Delivered sub-order `WC-01007-1` (`₹1191.42`).
* **Steps:**
  1. As `buyer1`, submit a `full` refund request on `WC-01007-1`.
  2. While the request is still in `requested` state (or after rejection), submit a second `full` refund request on `WC-01007-1`.
  3. Inspect **Refund and exchange requests** as `seller1`.
* **Expected Result:** System blocks duplicate active full refund requests on the same order.
* **Actual Result:** Multiple `full` refund requests for `₹1191.42` stack simultaneously with active `Approve` and `Reject` buttons.
* **Status:** **Fail** (`DEF-010`)

### TC-013: Partial Refund Line-Item Validation, Approval & Statement Deduction (`BR-20`)
* **Preconditions:** Delivered sub-order `WC-01007-1` (`₹1309.42` statement order total).
* **Steps:**
  1. As `buyer1`, select **Partial refund** with all line quantities at `0` and click **Send request** (verify `"Choose at least one line"` error).
  2. Set a positive quantity (`1`) on one product line (`Chef's Cardamom`) and submit.
  3. As `seller1`, click **Approve** on the partial refund request (`₹241.74`).
  4. As `buyer1`, open **Statements** for `December 2026`.
* **Expected Result:** Partial refund requires at least one non-zero line item, approves cleanly, and deducts `₹241.74` from `Orders total` (`₹1309.42`) to yield `Amount due: ₹1067.68`.
* **Actual Result:** Validation triggers when quantities are `0`, and after approval `Statements` displays `Orders total ₹1309.42`, `Refunds ₹241.74`, and `Amount due ₹1067.68`.
* **Status:** **Pass**

---

## Module 4: Seller CSV Import & Buyer Inquiries

### TC-014: Seller Product CSV Import — Valid Positive Payload (`IF-01`)
* **Preconditions:** Logged in as `seller2` (`FreshFarm Foods`) on **Products**.
* **Steps:**
  1. Upload a valid 2-row CSV file with proper SKU, pricing, tax rate, and positive stock values.
* **Expected Result:** Both rows import successfully and appear in the **Products** list with a success confirmation.
* **Actual Result:** Success message is displayed and both products appear accurately in the catalog.
* **Status:** **Pass**

### TC-015: Seller Product CSV Import — Negative Stock Row Error Reporting (`IF-01`, `BR-01`)
* **Preconditions:** Logged in as `seller2` on **Products** with existing imported items.
* **Steps:**
  1. Upload a 2-row CSV where row 1 is unchanged and row 2 contains a negative stock value.
  2. Inspect the status banner and **Products** list.
* **Expected Result:** Invalid row 2 is rejected with a line-level error message specifying the line number and invalid stock reason.
* **Actual Result:** System displays a misleading success message claiming 2 rows were imported, while silently omitting row 2 from the product list without any error message.
* **Status:** **Fail** (`DEF-007`)

### TC-016: Buyer Top Navigation `Inquiries` Entry Point (`CR-11`)
* **Preconditions:** Logged in as `buyer1`.
* **Steps:**
  1. Inspect all links in the top navigation bar (`Catalogue`, `Cart`, `Orders`, `Invoices`, `Statements`, `Brief`, `Design doc`, `Release notes`, `API`).
* **Expected Result:** An `Inquiries` navigation link is accessible to view or manage buyer-seller inquiries.
* **Actual Result:** No `Inquiries` link exists in the buyer top navigation bar.
* **Status:** **Fail** (`DEF-005`)

### TC-017: Buyer Order History `Message seller` Action (`CR-11`)
* **Preconditions:** Logged in as `buyer1` on **Orders** with existing order rows (`WC-01007-1`, `WC-01007-2`, `WC-01007-3`).
* **Steps:**
  1. Click the **Message seller** button on each order row.
* **Expected Result:** Clicking **Message seller** opens an inquiry form/modal for that order and seller.
* **Actual Result:** The **Message seller** button is inactive/non-responsive across all order rows.
* **Status:** **Fail** (`DEF-006`)

---

## Module 5: Operator Settings, Pilot OPS-14, Logistics Export & API

### TC-018: Operator Cancellation Window Configuration (`BR-24`, `BR-11`)
* **Preconditions:** Logged in as `operator` on **Settings**.
* **Steps:**
  1. Update **Cancellation window (minutes)** to `10` and click **Save settings**.
  2. Verify persistence and expiration enforcement on buyer orders, then restore to `5`.
* **Expected Result:** Setting saves (`Settings saved`) and enforces the updated cancellation window.
* **Actual Result:** Setting updates cleanly and displays the appropriate error when triggered outside the window.
* **Status:** **Pass**

### TC-019: Operator Same-Day Cut-Off & Store Clock Behavior (`BR-24`, `BR-06`)
* **Preconditions:** Logged in as `operator` on **Settings** (`Store clock` set to `Real time` at `01:13 AM` on `2026-12-08`).
* **Steps:**
  1. Change **Same-day cut-off time** from `10:00` to `13:00` and save.
  2. Check buyer **Checkout** slots at `01:13 AM`, then restore cut-off time to `10:00`.
* **Expected Result:** Because real-time store clock (`01:13 AM`) is prior to both `10:00` and `13:00`, afternoon/evening slots remain enabled while morning slots remain disabled.
* **Actual Result:** Slot availability behaves consistently with the active store clock time.
* **Status:** **Pass**

### TC-020: Per-Seller Free Delivery Threshold (`₹3,000`) on Multi-Seller Cart (`BR-24`)
* **Preconditions:** `Free delivery from (₹)` set to `3000`; logged in as `buyer2` (`Café Dosa Corner`).
* **Steps:**
  1. Add items from `WholeCart Direct` (`Net ₹2014.80`) and `Coastal Beverages` (`Net ₹993.60`), making combined `Grand total ₹3523.99` (`> ₹3,000`).
  2. Inspect `Delivery (incl. tax)` per seller on **Checkout**.
* **Expected Result:** Because neither individual seller meets `₹3,000` net, both sellers charge `₹118.00` delivery.
* **Actual Result:** Both sellers are charged `₹118.00` delivery as expected.
* **Status:** **Pass**

### TC-021: Expired Pilot `OPS-14` Free Delivery Enforcement (`buyer3`)
* **Preconditions:** Store date in December 2026 (`2026-12-07`), past Pilot `OPS-14` expiration date (`31 Oct 2026`).
* **Steps:**
  1. Log in as `buyer3` (`शर्मा भोजनालय`) and add a `₹600.00` net item (`< ₹3,000`) from `FreshFarm Foods`.
  2. Navigate to **Checkout** and inspect the pilot banner and `Delivery (incl. tax)`.
* **Expected Result:** Pilot `OPS-14` has expired (`31 Oct 2026`), so `buyer3` is charged `₹118.00` delivery.
* **Actual Result:** Banner still states `"Pilot OPS-14: free delivery on all your orders until 31 Oct 2026."` and `Delivery (incl. tax)` remains `₹0.00`.
* **Status:** **Fail** (`DEF-009`)

### TC-022: Operator Logistics CSV Export (`Run export now`)
* **Preconditions:** Logged in as `operator` on **Logistics export** with active orders present in the system.
* **Steps:**
  1. Inspect recent export runs (`71`–`78`) and click **Run export now**.
  2. Download and open the generated CSV file.
* **Expected Result:** Export includes scheduled delivery order rows with populated fields (`order_number`, `buyer_name`, `delivery_address`, `delivery_date`, `slot_start`, `slot_end`, `pieces`).
* **Actual Result:** All runs show `Rows: 0`, and the downloaded CSV contains only the header row with zero data records.
* **Status:** **Fail** (`DEF-008`)

### TC-023: REST API Role-Based Access Control on `/api/inquiries`
* **Preconditions:** Authenticated as `operator` in Swagger UI (`/docs`).
* **Steps:**
  1. Execute `GET /api/inquiries`.
* **Expected Result:** Request is rejected with `403 Forbidden` because `operator` is not permitted to access buyer-seller inquiry threads.
* **Actual Result:** Server returns `403 Forbidden` with `{"error": "Not allowed for your role"}` (`x-wc-actor: operator`).
* **Status:** **Pass**

### TC-024: Partner API Authentication Enforcement on `/partner/v1/orders` (`IF-03`)
* **Preconditions:** Authenticated as `operator` in Swagger UI without a valid partner `X-Api-Key`.
* **Steps:**
  1. Execute `GET /partner/v1/orders?page=1` without supplying a valid `X-Api-Key`.
* **Expected Result:** Endpoint rejects unauthenticated partner calls with `401 Unauthorized`.
* **Actual Result:** Server returns `401 Unauthorized` with `{"error": "Invalid API key"}`.
* **Status:** **Pass**