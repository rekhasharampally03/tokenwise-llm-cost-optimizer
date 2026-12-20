# Product Metrics – TokenWise

## 1. Purpose

This document defines the proposed metrics for evaluating TokenWise after launch. These are measurement goals and hypotheses, not claims about existing traffic, customers, or product performance.

## 2. North Star Metric

**Weekly Successful Cost Analyses**

The number of unique workload analyses completed in a week that produce a cost comparison and an optimization report.

This metric represents the core value TokenWise aims to deliver: helping users understand their LLM spending and identify potential savings.

A successful analysis must contain valid workload inputs and a generated cost report.

## 3. Three Key Input Metrics

### 1. Analysis Completion Rate

Percentage of users who start an analysis and successfully generate a report.

**Formula:** Completed analyses / Started analyses × 100.

This indicates whether the workload-entry and analysis experience is understandable and usable.

### 2. Workload Entry Success Rate

Percentage of users who successfully provide valid workload information through manual entry or AI-assisted extraction.

This helps identify friction in the intake process, including validation failures and unsupported models.

### 3. Report Sharing Rate

Percentage of completed analyses that result in a public report being shared or viewed through its public link.

This indicates whether users find the results useful enough to share with teammates or stakeholders.

## 4. Acquisition and Engagement Metrics

- Landing page visitors
- Analysis starts
- Analysis completions
- AI-assisted intake usage
- Manual workload entry usage
- Reports generated
- Public report views
- Reports shared
- Average workloads per analysis
- Repeat usage

## 5. Conversion Metrics

- Lead form submissions
- Meterline consultation requests
- Price-alert submissions
- Lead conversion rate
- Report-to-lead conversion rate

## 6. Product Quality Metrics

- AI extraction success rate
- AI validation failure rate
- Unsupported model response rate
- Cost calculation test pass rate
- API error rate
- Report generation failure rate

## 7. Cost and Infrastructure Metrics

- AI budget reservations
- Estimated AI cost per request
- Supabase usage
- Email delivery failures
- Hosting cost
- Estimated infrastructure cost per completed analysis

## 8. Current Instrumentation

The application currently includes:

- Report persistence in Supabase.
- Lead persistence in Supabase.
- AI request rate limiting.
- Daily AI budget reservations.
- Deterministic cost-engine unit tests.
- Intake schema validation tests.

These capabilities provide operational data, but they do not yet provide complete user-journey analytics. Metrics such as unique visitors, analysis completion rate, report-sharing rate, and repeat usage require additional privacy-conscious event instrumentation.

## 9. Future Instrumentation Plan

Introduce privacy-conscious analytics with events such as:

| Event | Purpose |
|---|---|
| `analysis_started` | Track analysis starts |
| `workload_entry_completed` | Measure successful workload entry |
| `analysis_completed` | Track successful reports |
| `report_shared` | Measure sharing activity |
| `lead_submitted` | Track lead conversions |

Events should use anonymous identifiers where possible. Avoid collecting raw prompts, API keys, or sensitive workload information.

A lightweight dashboard can aggregate weekly metrics and show conversion between each stage.

## 10. Pivot Threshold

After the first 100 analysis starts, evaluate the product funnel.

If fewer than 30% of started analyses produce a completed report, investigate workload-entry friction, validation errors, and confusing recommendations before investing further in acquisition.

If completion is healthy but fewer than 5% of completed analyses lead to a report share or lead submission, reconsider whether the results provide enough actionable value or whether the sharing and conversion experience needs improvement.

These are initial decision thresholds, not measured results. They should be reassessed as real usage data becomes available.

## 11. Measurement Principles

- Do not treat page views as proof of product value.
- Prioritize successful cost analyses over vanity metrics.
- Separate measured results from assumptions.
- Monitor AI and infrastructure costs alongside usage.
- Collect only the data necessary to improve the product.

**Status:** Proposed post-launch measurement plan.