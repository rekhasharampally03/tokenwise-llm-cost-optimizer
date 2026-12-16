# TokenWise – Testing Documentation

## 1. Testing Overview

Testing is performed to verify workload input, data persistence, cost calculation, results display and database connectivity.

The current testing process includes manual functional testing and verification of application behavior.

## 2. Manual Test Cases

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| TC-01 | Open the landing page | Landing page loads successfully | Passed |
| TC-02 | Open workload input page | Workload form is displayed | Passed |
| TC-03 | Add another workload | A new workload form is added | Implemented |
| TC-04 | Remove a workload | Selected workload is removed | Implemented |
| TC-05 | Enter workload details | Input values update correctly | Passed |
| TC-06 | Reload the workload page | Previously saved workloads are restored | Passed |
| TC-07 | Analyze a valid GPT-4o workload | Cost calculation completes | Passed |
| TC-08 | Navigate to results | Results dashboard displays calculated data | Passed |
| TC-09 | Verify monthly cost | Dashboard displays the calculated cost | Passed |
| TC-10 | Verify database connectivity | Health endpoint returns connected status | Passed |

## 3. Cost Calculation Verification

A sample workload was used to verify the current cost calculation.

**Test input:**

- Provider: OpenAI
- Model: GPT-4o
- Monthly requests: 100,000
- Average input tokens: 1,000
- Average output tokens: 500
- Input price configured: $2.50 per million tokens
- Output price configured: $10.00 per million tokens

**Expected calculation:**

Total input tokens:

100,000 × 1,000 = 100,000,000

Total output tokens:

100,000 × 500 = 50,000,000

Input cost:

100 × $2.50 = $250

Output cost:

50 × $10.00 = $500

Total estimated monthly cost:

**$250 + $500 = $750**

**Observed result:** $750

The observed result matches the expected calculation using the configured pricing values.

## 4. Database Connectivity Test

A health-check API endpoint was implemented to verify Supabase connectivity.

Endpoint:

`GET /api/health`

Expected response:

```json
{
  "status": "connected"
}
```

Observed result: Database connection verified successfully.

## 5. Current Test Coverage

The tests above are primarily manual functional checks.

Automated unit testing and integration testing are planned.

Future automated tests will cover:

- Input validation and invalid workloads.
- Multiple workload cost calculations.
- Unknown model pricing.
- Model downgrade calculations.
- Caching and batch optimization.
- Prevention of double-counted savings.
- AI-generated workload schema validation.

## 6. Known Limitations

- The cost engine currently supports only models present in the configured pricing data.
- Pricing values require verification against official provider sources.
- Optimization recommendations are not implemented yet.
- Automated test coverage is not yet established.
- Report persistence and lead capture are pending.

## 7. Future Testing Improvements

- Add Vitest for automated unit testing.
- Test cost calculations across different workloads.
- Add API integration tests.
- Test invalid and incomplete user inputs.
- Verify optimization calculations against independently calculated expected values.
- Test database report persistence and public report access.
