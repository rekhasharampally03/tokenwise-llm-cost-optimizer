
# TokenWise – System Architecture

## 1. Overview

TokenWise is an LLM Cost Optimizer that helps businesses estimate their monthly LLM API spending and identify potential savings through model routing, prompt caching, batch processing, and a simulated committed-use discount.

The application uses Next.js, TypeScript, Supabase, Gemini for natural-language workload extraction, and Resend for email notifications.

## 2. Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js 16, React, TypeScript |
| Styling | Tailwind CSS |
| Cost Engine | TypeScript |
| AI Workload Extraction | Google Gemini API |
| Input Validation | Zod |
| Database | Supabase PostgreSQL |
| Email | Resend |
| Charts | Recharts |
| Automated Testing | Vitest |
| Version Control | Git and GitHub |
| Deployment Target | Vercel |

## 3. High-Level Architecture

```text
                         USER
                           |
                           v
                    Next.js Application
                           |
             +-------------+-------------+
             |             |             |
             v             v             v
         Landing       Workloads       Results
                         Page            Page
                           |
                +----------+----------+
                |                     |
                v                     v
          Manual Input          AI Description
                                      |
                                      v
                                Gemini API
                                      |
                                      v
                                Zod Validation
                |                     |
                +----------+----------+
                           |
                           v
                     Workload Data
                           |
                 +---------+---------+
                 |                   |
                 v                   v
             localStorage       Cost Engine
                                     |
                         +-----------+-----------+
                         |           |           |
                         v           v           v
                       Model      Caching      Batch
                      Routing    Optimization Optimization
                         |           |           |
                         +-----------+-----------+
                                     |
                                     v
                            Commitment Assumption
                                     |
                                     v
                              Results Dashboard
                                     |
                         +-----------+-----------+
                         |           |           |
                         v           v           v
                      Supabase    Lead Email   Public Report
                      Reports      Resend       and OG Image
                         |
                         v
                       Leads
```

## 4. Application Modules

### 4.1 Landing Page

Introduces TokenWise and explains the problem of unnecessary LLM API spending.

### 4.2 Workload Management

Users can add, edit, and remove multiple workloads.

Each workload supports:

- Provider and model selection.
- Monthly request volume.
- Average input tokens per request.
- Average output tokens per request.
- Task category.
- Quality requirement.
- Repeated-prefix/cache share.
- Batch-eligible share.
- Automatic or manual model routing.

Workload information is preserved using browser localStorage.

### 4.3 AI Workload Intake

Users can describe their AI usage in plain English.

The backend:

1. Validates the description length.
2. Applies API rate limiting.
3. Reserves estimated daily AI usage budget.
4. Sends the description to Google Gemini.
5. Requests structured JSON output.
6. Validates the result using Zod.
7. Checks extracted models against the supported pricing catalogue.
8. Returns structured workloads for user review.

Users can correct the extracted information or use manual entry.

### 4.4 Deterministic Cost Engine

Implemented in `lib/cost-engine.ts`.

The engine calculates:

- Current input and output costs.
- Model downgrade and routing savings.
- Prompt caching savings.
- Batch processing savings.
- Assumed Meterline commitment savings.

The engine uses configured model prices from `lib/pricing.ts`.

For fixed workload inputs and pricing data, calculations are deterministic.

The Meterline commitment discount is an assumed 20% optimization applied after the other modeled optimizations. It is not a guaranteed commercial offer.

### 4.5 Results Dashboard

Displays:

- Current estimated monthly spend.
- Optimized estimated monthly spend.
- Monthly and annual savings.
- Optimization breakdown.
- Workload-wise cost information.
- Alternative model recommendations.
- Routing recommendations.
- Savings visualization.
- Lead capture form.
- Public report sharing link.

### 4.6 Report Persistence

Analyzed reports are stored in Supabase.

Each report receives a unique public identifier.

The public report page retrieves report data using this identifier. Public report responses exclude lead contact information.

Dynamic metadata and Open Graph image generation support report sharing.

### 4.7 Lead Capture and Email

The lead API:

- Validates email and optional lead fields.
- Associates leads with a report when a valid public report ID is provided.
- Checks for duplicate submissions.
- Applies rate limiting.
- Stores lead information in Supabase.
- Sends email confirmation using Resend.

The configured Resend test sender may restrict delivery to verified recipients until a production sending domain is configured.

### 4.8 Database

Supabase PostgreSQL contains:

- `reports`
- `leads`
- `api_rate_limits`
- `ai_daily_usage`

The application uses server-side Supabase credentials for database operations.

Row Level Security is enabled on the main reports and leads tables. Server-side service-role access is kept out of client-side code.

## 5. API Routes

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/health` | GET | Check application/database connectivity |
| `/api/intake` | POST | Extract workloads from natural language |
| `/api/reports` | GET/POST | Check report service and save reports |
| `/api/reports/[publicId]` | GET | Retrieve public report data |
| `/api/leads` | POST | Save lead details and send confirmation |

## 6. Data Flow

1. User enters workloads manually or describes them in plain English.
2. Workload information is validated.
3. Workloads are stored in browser state and localStorage.
4. The cost engine calculates current spending.
5. Optimization logic estimates savings.
6. Results are displayed in the dashboard.
7. The report is saved in Supabase.
8. A unique public report URL is generated.
9. Users can submit their contact details.
10. Lead data is stored and an email confirmation is attempted.

## 7. Security and Abuse Protection

- Environment variables hold sensitive configuration.
- Supabase service-role credentials are used only server-side.
- `.env.local` is excluded from Git.
- Zod validates AI-generated workload data.
- API inputs have length and format limits.
- API rate limiting uses hashed client identifiers.
- AI usage is restricted using a daily reservation budget.
- Public reports do not expose lead contact details.

## 8. Assumptions and Limitations

- Pricing estimates depend on the configured pricing catalogue.
- Model suitability is not guaranteed by price or tier alone.
- Model routing recommendations require workload-specific quality validation.
- The 20% Meterline commitment discount is an assumption.
- Actual caching and batch eligibility depends on provider rules.
- AI daily budget reservations are estimates, not exact provider billing measurements.
- Taxes, currency conversion, multimodal charges, and negotiated pricing may not be included.
- Email delivery depends on Resend sender-domain verification and account configuration.

## 9. Future Improvements

- Live pricing synchronization.
- Provider-specific quality benchmarking.
- More accurate token estimation.
- Production email-domain verification.
- Advanced authentication and team accounts.
- Historical spending analytics.
- More comprehensive integration testing.
