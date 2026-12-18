
# TokenWise – Testing Documentation

## 1. Testing Overview

TokenWise uses manual functional testing, automated unit testing, and production-build verification.

Automated unit tests are implemented using Vitest.

## 2. Automated Test Setup

Testing framework: Vitest 3.2.7

Test location:

`tests/cost-engine.test.ts`

Run all unit tests:

```bash
npm test
```

## 3. Automated Test Cases

| Test | Description | Expected Result |
|---|---|---|
| TC-01 | Input and output token cost calculation | Correct calculated costs |
| TC-02 | No caching or batch optimization | No optimization savings |
| TC-03 | Prompt caching | Savings when supported by pricing |
| TC-04 | Batch processing | Savings when supported by pricing |
| TC-05 | Frontier-quality workload | No model downgrade recommendation |
| TC-06 | Meterline commitment discount | 20% of post-optimization cost |
| TC-07 | Savings consistency | Total savings match optimization levers |
| TC-08 | Empty workload list | Zero costs and savings |

## 4. Latest Automated Test Results

Test execution date: December 18, 2026

Command:

```bash
npm test
```

Result:

- Test files: 1 passed
- Tests: 8 passed
- Tests failed: 0
- Duration: approximately 514 ms

All eight cost-engine unit tests passed.

## 5. Production Build Verification

Command:

```bash
npm run build
```

Result:

- Next.js compilation successful.
- TypeScript validation successful.
- Static page generation successful.
- Production build completed successfully.

The following application routes were included in the build:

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

## 6. Manual Functional Verification

The following features have been exercised during development:

| Feature | Verification |
|---|---|
| Landing page | Loaded successfully |
| Workload input | Implemented and exercised |
| Multiple workloads | Implemented |
| Local persistence | Implemented |
| AI workload extraction | Tested successfully |
| Supabase health check | Connected successfully |
| Report persistence | Report row saved |
| Public report | Opened in an incognito session |
| Lead capture | Submission tested |
| Email confirmation | Receipt confirmed during testing |
| Dynamic report metadata | Production build successful |
| Dynamic OG image route | Production build successful |

These checks are development verification, not a substitute for full production acceptance testing.

## 7. Known Testing Gaps

The following require further verification:

- Invalid and malicious API input testing.
- Concurrent rate-limit testing.
- Actual Gemini daily billing measurement.
- Production email delivery to arbitrary recipients.
- Production Open Graph preview in social platforms.
- Public report behavior under invalid identifiers.
- End-to-end browser testing.
- Deployment and production environment verification.

## 8. Future Testing Improvements

- Add API integration tests.
- Add database integration tests.
- Add end-to-end browser tests.
- Add validation boundary tests.
- Add performance and load testing.
- Add production monitoring.
