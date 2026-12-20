# Unit Economics – TokenWise

## 1. Business Overview

TokenWise is designed as a free LLM cost estimation and optimization tool. Its primary purpose is to help AI-powered businesses identify potential savings and create opportunities for qualified Meterline consultations.

The initial business model assumes that TokenWise acts as a lead-generation and product-discovery channel rather than charging users directly.

All financial projections below are hypothetical assumptions, not actual revenue, customer contracts, or confirmed Meterline commercial terms.

## 2. Operating Cost Components

| Component | Purpose |
|---|---|
| Google Gemini API | Natural-language workload extraction |
| Supabase | Report and lead storage |
| Resend | Lead confirmation emails |
| Vercel | Application hosting |

Actual operating costs depend on usage, provider pricing, and selected service plans.

## 3. AI Usage Budget

The application includes a daily AI budget reservation mechanism.

Current implementation:

- Estimated reservation per AI request: $0.04
- Daily reservation ceiling: $4.50
- Maximum reservations: 112 per day

The maximum reservation amount is $4.48 per day (112 × $0.04).

This is an application-level budget estimate, not an exact measurement of Gemini billing. Actual charges may differ based on token usage, model pricing, and request behavior.

## 4. LLM Cost Calculation

For each workload:

**Input cost**

(input tokens / 1,000,000) × input price

**Output cost**

(output tokens / 1,000,000) × output price

**Total standard cost**

Input cost + output cost

The engine additionally estimates supported prompt caching and batch processing savings.

## 5. Customer Value Assumptions

The target customer is an early-stage SaaS business using multiple LLM APIs.

For planning purposes, assume a potential customer:
- Spends $5,000 per month on LLM APIs.
- Identifies a hypothetical 20% optimization opportunity.
- Could save approximately $1,000 per month or $12,000 annually.

These are illustrative figures, not measured customer savings.

If a Meterline commercial contract is modeled at $12,000 annually, the potential customer savings would be equal to the assumed annual contract value. Actual customer value and pricing would need validation.

## 6. Acquisition Cost Assumptions

The initial distribution strategy prioritizes organic channels without paid advertising.

The following are estimated acquisition costs per qualified customer, including an allowance for time and outreach effort.

| Channel | Assumed CAC |
|---|---:|
| Developer communities | $150 |
| Direct founder outreach | $600 |
| LinkedIn content and outreach | $300 |
| Partner or referral distribution | $900 |

These are planning estimates, not observed acquisition costs. Actual CAC must include marketing effort, sales time, and any channel-specific expenses.

## 7. Conversion Funnel Assumptions

An illustrative funnel for 1,000 completed public reports:

| Funnel Stage | Conversion Assumption | Volume |
|---|---:|---:|
| Completed reports | Starting point | 1,000 |
| Consultation requests | 10% | 100 |
| Qualified customers | 20% of consultations | 20 |

This produces an assumed report-to-customer conversion rate of 2%.

The funnel needs to be validated through actual product usage and Meterline sales conversations.

## 8. Path to $1M ARR in 18 Months

For a hypothetical annual contract value of $12,000:

- Required customers: 84
- Annual contract value: $12,000
- Projected ARR: 84 × $12,000 = $1,008,000

At an assumed 2% report-to-customer conversion rate, acquiring 84 customers would require approximately 4,200 completed reports.

This is an ambitious target and depends on distribution, product adoption, qualified leads, sales capacity, and contract availability.

For an illustrative gross margin of 80%, annual gross profit per customer would be $9,600. At a blended CAC assumption of $600, estimated CAC payback would be approximately 0.75 months, assuming the full annual contract value is recognized evenly and the gross margin assumption holds.

Neither the contract value nor the margin has been validated.

## 9. Optimization Assumptions

The engine evaluates:

- Model selection
- Model routing
- Prompt caching
- Batch processing
- A hypothetical 20% Meterline committed-use discount

The commitment discount is an estimation assumption, not a confirmed Meterline offer.

## 10. Future Measurements

Once real users and commercial conversations are available, TokenWise should measure:

- AI cost per analysis
- Infrastructure cost per report
- Cost per qualified lead
- Report-to-consultation conversion
- Consultation-to-customer conversion
- Annual contract value
- Gross margin
- Customer acquisition cost
- Customer retention and renewal rates

**Current status:** The financial figures in this document are planning assumptions. No actual revenue, customer contracts, CAC, or conversion results are claimed.