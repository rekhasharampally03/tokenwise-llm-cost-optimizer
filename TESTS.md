# TESTS.md

## 1. Testing Overview

TokenWise uses automated unit testing, manual functional verification, and production-build verification.

Automated unit tests use Vitest 3.2.7. The test suite covers deterministic cost calculations, optimization logic, and AI-generated workload output validation.

## 2. Automated Test Setup

- **Testing framework:** Vitest 3.2.7
- **Test directory:** `tests/`
- **Test files:**
  - `tests/cost-engine.test.ts`
  - `tests/intake-schema.test.ts`

Run all automated tests:

```bash
npm test
```

## 3. Cost-Engine Test Cases

File: `tests/cost-engine.test.ts`

| Test ID | Test Description | Expected Result |
|---|---|---|
| TC-01 | Calculate input and output token costs | Correct token-based cost calculation |
| TC-02 | Calculate costs with caching and batch processing disabled | No optimization savings |
| TC-03 | Calculate prompt caching savings | Correct savings when caching is supported |
| TC-04 | Calculate batch processing savings | Correct savings when batch processing is supported |
| TC-05 | Evaluate a frontier-quality workload | No inappropriate model downgrade recommendation |
| TC-06 | Apply the Meterline commitment discount | 20% discount applied to post-optimization cost |
| TC-07 | Verify savings consistency across optimization levers | Savings are consistent and not double-counted |
| TC-08 | Handle an empty workload list | Zero costs and savings |

## 4. LLM Output-Validation Test Cases

File: `tests/intake-schema.test.ts`

These tests validate structured workload data using the Zod schema shared by the AI intake API.

| Test ID | Test Description | Expected Result |
|---|---|---|
| TC-09 | Accept valid structured workload output | Validation succeeds |
| TC-10 | Reject an unsupported provider | Validation fails |
| TC-11 | Reject an invalid quality value | Validation fails |
| TC-12 | Reject zero or negative usage values | Validation fails |
| TC-13 | Reject caching percentages above 100 | Validation fails |
| TC-14 | Reject an empty workload list | Validation fails |
| TC-15 | Reject more than ten workloads | Validation fails |

These are schema-validation unit tests. They do not make live Gemini API calls.

## 5. Latest Automated Test Results

**Test execution date:** December 19, 2026

Command:

```bash
npm test
```

Results:

- Test files: 2 passed
- Total tests: 15 passed
- Failed tests: 0
- Test framework: Vitest 3.2.7
- Execution time: Approximately 1.21 seconds

All 15 automated unit tests passed.

## 6. Code Quality and Production Build Verification

The following commands completed successfully:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Verification results:

- ESLint completed without errors or warnings.
- Standalone TypeScript validation completed successfully.
- Next.js production compilation succeeded.
- TypeScript validation during the production build succeeded.
- Static page generation completed successfully.
- Production build completed successfully.

Routes included in the production build:

- `/`
- `/workloads`
- `/results`
- `/api/health`
- `/api/intake`
- `/api/leads`
- `/api/reports`
- `/api/reports/[publicId]`
- `/report/[publicId]`
- `/report/[publicId]/opengraph-image`

## 7. Manual Functional Verification

The following features were exercised during development:

| Feature | Verification |
|---|---|
| Landing page | Loaded successfully |
| Workload input | Implemented and exercised |
| Multiple workloads | Exercised |
| Local persistence | Exercised |
| AI workload extraction | Tested during development |
| Supabase health check | Connected successfully |
| Report persistence | Report row saved |
| Public report | Opened in an incognito session |
| Lead capture | Submission tested |
| Email confirmation | Receipt confirmed during testing |
| Dynamic report metadata | Included in successful production build |
| Dynamic Open Graph image route | Included in successful production build |

These checks represent development verification and do not replace complete production acceptance testing.

## 8. Known Testing Gaps

The following require further verification:

- Invalid and malicious API input testing.
- Concurrent rate-limit testing.
- Actual Gemini daily billing measurement.
- Production email delivery to arbitrary recipients.
- Production Open Graph previews on social platforms.
- Public report behavior with invalid identifiers.
- End-to-end browser testing.
- Deployment and production acceptance testing.

## 9. Future Testing Improvements

- Add API integration tests.
- Add database integration tests.
- Add end-to-end browser tests.
- Add additional validation boundary tests.
- Add performance and load testing.
- Add production monitoring.