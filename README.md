# WholeCart QA Assessment & Automation Package

Comprehensive functional, API, regression, and load-testing assessment for the **WholeCart** B2B wholesale marketplace (`http://13.200.185.1/c/kingshuk-0d6041`).

---

## Repository Structure

```text
wholecart-qa-submission/
├── README.md                                  # Project overview and execution instructions
├── docs/
│   ├── 01-questions-and-assumptions.md        # Clarifying questions, sandbox assumptions & clock notes
│   ├── 02-test-plan.md                        # Scope, test strategy, environments & exit criteria
│   ├── 03-test-scenarios-and-matrix.md        # Requirements-to-scenario traceability matrix
│   ├── 04-test-cases.md                       # Detailed functional, API, UI & negative test cases
│   ├── 05-defect-log.md                       # Prioritized defect log with reproduction steps & evidence
│   ├── 06-results-report.md                   # Consolidated test execution, automation & load results
│   └── 07-load-test-report.md                 # Load test plan, script design & 10/25/40 RPS metrics
├── automation/                                # Playwright + TypeScript UI, API & @regression suite
│   ├── package.json
│   ├── playwright.config.ts
│   ├── .env.example
│   └── tests/
│       ├── test-data.ts
│       ├── auth-helper.ts
│       ├── api/wholecart-api.spec.ts
│       ├── ui/wholecart-ui.spec.ts
│       └── regression/wholecart-regression.spec.ts
└── load-test/                                 # Python 3 standard-library stepped load generator
    ├── run_load_test.py
    └── load_test_results.json
```

---

## Quick Start: Automated Tests (Playwright)

### Prerequisites
- Node.js 18+ and npm

### Setup & Execution
```bash
cd automation
npm install
npx playwright install chromium

# Run the full suite (API + UI + @regression)
npm test

# Or run targeted suites:
npm run test:api
npm run test:ui
npm run test:regression

# Open the HTML test report
npx playwright show-report
```

### Expected Test Outcome
- **8/10 tests pass** (`API-01`, `API-02`, `API-03`, `UI-01`, `UI-02`, `UI-03`, `REG-03`, `REG-04`).
- **2/10 `@regression` tests fail intentionally** because they guard active defects in the sandbox (`REG-01` catches `DEF-005` missing `Inquiries` nav link; `REG-02` catches `DEF-009` expired `OPS-14` pilot waiver).

---

## Quick Start: Load Test (<= 50 RPS Cap)

### Prerequisites
- Python 3.8+ (uses standard library only; no `pip install` required)

### Execution
```bash
cd load-test
py run_load_test.py --base-url http://13.200.185.1/c/kingshuk-0d6041 --duration 20 --steps 10,25,40
```

Results are printed to the console and saved to load-test/load_test_results.json.

## Walkthrough Video
- 5-Minute QA Walkthrough: [Watch on Google Drive] https://drive.google.com/file/d/1D_3NbbbCZdEw5rXDm2hisrNy4cS2woTd/view?usp=drive_link