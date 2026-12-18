# Product Metrics

## Purpose

This document defines metrics that can be used to evaluate
TokenWise after launch.

These are proposed metrics, not claims about measured usage.

## Acquisition Metrics

- Landing page visitors
- Workload analysis starts
- Workload analysis completions
- AI intake usage
- Manual workload entry usage

## Engagement Metrics

- Reports generated
- Public report views
- Reports shared
- Average workloads per analysis
- Repeat usage

## Conversion Metrics

- Lead form submissions
- Meterline consultation requests
- Price-alert submissions
- Lead conversion rate

## Product Quality Metrics

- AI extraction success rate
- AI validation failure rate
- Unsupported model response rate
- Cost calculation test pass rate
- API error rate

## Cost Metrics

- AI reservation amount
- Estimated AI cost per request
- Supabase usage
- Email delivery failures
- Hosting cost

## Current Instrumentation

The application currently includes:

- Report persistence in Supabase
- Lead persistence in Supabase
- AI request rate limiting
- Daily AI budget reservations
- Cost-engine unit tests

Not all metrics listed above are currently instrumented.

## Future Improvements

Add privacy-conscious analytics to measure the user journey
from landing page to report generation and lead submission.