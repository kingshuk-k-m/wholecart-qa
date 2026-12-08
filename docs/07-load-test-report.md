# WholeCart Load Test Plan, Script, and Results

## 1. Load Requirements
- **Target System:** WholeCart Sandbox (`http://13.200.185.1/c/kingshuk-0d6041`)
- **Hard Rate Cap:** Strictly **<= 50 requests per second (RPS)** across all test steps to protect the shared sandbox environment.
- **Key Observability Endpoint:** `/api/metrics` sampled before and after load steps alongside request latency and HTTP status distribution.
- **Target Non-Functional Thresholds:**
  - Zero transport/connection errors (`error_count == 0`).
  - Median response time (`p50`) under `500 ms` and `p95` under `1500 ms` at up to `40 RPS`.
  - No server `5xx` spikes under stepped traffic (`10 -> 25 -> 40 RPS`).

## 2. Test Plan & Execution Design
1. **Baseline Capture:** Query `/api/metrics` prior to load generation to record initial counters/state.
2. **Stepped Load Ramp (Capped at 50 RPS):**
   - **Step 1:** `10 RPS` for `20s` (light steady traffic)
   - **Step 2:** `25 RPS` for `20s` (moderate load)
   - **Step 3:** `40 RPS` for `20s` (high load within the 50 RPS ceiling)
3. **Post-Run Verification:** Query `/api/metrics` after completion and write full metrics to `load_test_results.json`.

## 3. How to Run
No external pip packages are required (uses Python 3 standard library):

```bash
py run_load_test.py --base-url [http://13.200.185.1/c/kingshuk-0d6041](http://13.200.185.1/c/kingshuk-0d6041) --duration 20 --steps 10,25,40