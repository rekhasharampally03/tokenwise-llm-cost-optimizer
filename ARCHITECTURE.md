# TokenWise – System Architecture

## 1. Overview

TokenWise is an LLM Cost Optimizer that helps businesses estimate their monthly LLM API spending and identify potential savings through model routing, prompt caching, batch processing, and a simulated committed-use discount.

The application uses Next.js, TypeScript, Supabase, Gemini for natural-language workload extraction, and Resend for email notifications.

Its architecture separates AI-based workload extraction from deterministic cost calculations. This ensures that AI is used to understand user descriptions, while financial estimates are calculated using predictable application logic and configured model pricing.

## 2. Technology Stack and Rationale

| Component | Technology | Reason for Selection |
|---|---|---|
| Frontend and Backend | Next.js 16 | Full-stack application with API routes and server rendering |
| UI Framework | React | Component-based user interface |
| Language | TypeScript | Type safety and maintainability |
| Styling | Tailwind CSS | Consistent and responsive UI development |
| Cost Engine | TypeScript | Deterministic and testable financial calculations |
| AI Workload Extraction | Google Gemini API | Converts natural-language descriptions into structured workloads |
| Input Validation | Zod | Validates AI-generated and user-provided data |
| Database | Supabase PostgreSQL | Persistent relational storage for reports and leads |
| Email | Resend | Transactional email integration |
| Charts | Recharts | Visualization of cost and savings breakdowns |
| Testing | Vitest | Automated unit testing of cost calculations |
| Version Control | Git and GitHub | Source control and CI automation |
| Deployment | Vercel | Hosting for the Next.js application |

The stack was selected to support rapid development while keeping the cost calculation logic independent of the AI provider.

## 3. High-Level Architecture

```mermaid
flowchart TD
    U[User] --> FE[Next.js Application]

    FE --> LP[Landing Page]
    FE --> WM[Workload Management]
    FE --> RD[Results Dashboard]

    WM --> MI[Manual Input]
    WM --> AI[AI Intake API]

    AI --> GEM[Google Gemini API]
    GEM --> Z[Zod Validation]
    Z --> WD[Structured Workload Data]

    MI --> WD
    WD --> LS[Browser localStorage]
    WD --> CE[Deterministic Cost Engine]

    CE --> MR[Model Routing]
    CE --> PC[Prompt Caching]
    CE --> BP[Batch Processing]
    CE --> CD[Commitment Discount Assumption]

    MR --> R[Optimization Results]
    PC --> R
    BP --> R
    CD --> R

    R --> RD

    RD --> RP[Reports API]
    RP --> DB[(Supabase PostgreSQL)]

    RD --> LF[Lead Capture]
    LF --> LA[Leads API]
    LA --> DB
    LA --> RE[Resend Email]

    DB --> PR[Public Report API]
    PR --> P[Public Report Page]
    P --> OG[Open Graph Image]
```

## 4. Application Modules

### 4.1 Landing Page

Introduces TokenWise and explains the problem of unnecessary LLM API spending. It provides the entry point for users to start analyzing their workloads.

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

Workload information is maintained in browser state and preserved using localStorage.

### 4.3 AI Workload Intake

Users can describe their AI usage in plain English.

The backend:

1. Validates the description length and request format.
2. Applies API rate limiting.
3. Reserves estimated daily AI usage budget.
4. Sends the description to Google Gemini.
5. Requests structured JSON output.
6. Validates the generated result using Zod.
7. Checks extracted models against the supported pricing catalogue.
8. Returns structured workloads for user review.

Users can correct the extracted information or use manual entry.

The AI intake layer does not calculate final financial savings. It only converts descriptions into structured workload information.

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

The engine is kept separate from the Gemini API so that financial calculations do not depend on unpredictable LLM responses.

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

Analyzed reports are stored in Supabase PostgreSQL.

Each report receives a unique public identifier.

The public report API retrieves report data using this identifier. Public report responses exclude lead contact information.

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

Supabase PostgreSQL contains the following tables:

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
| `/api/reports` | POST | Save analyzed reports |
| `/api/reports/[publicId]` | GET | Retrieve public report data |
| `/api/leads` | POST | Save lead details and send confirmation |

## 6. End-to-End Data Flow

1. User enters workloads manually or describes them in plain English.
2. Manual or AI-extracted workload information is validated.
3. Workloads are stored in browser state and localStorage.
4. The cost engine calculates current spending.
5. Optimization logic estimates possible savings.
6. Results are displayed in the dashboard.
7. The report is saved in Supabase.
8. A unique public report URL is generated.
9. Users can submit their contact details.
10. Lead data is stored and an email confirmation is attempted.

## 7. Cost and Latency Bounding

TokenWise uses several controls to prevent unnecessary API usage and excessive processing.

### 7.1 AI Request Controls

- Natural-language input length is validated before processing.
- API rate limiting restricts repeated requests.
- Daily AI usage reservations help control estimated Gemini usage.
- Structured output and Zod validation reduce invalid downstream data.
- Manual workload entry provides an alternative when AI extraction is unnecessary.

### 7.2 Deterministic Calculation

The cost engine performs calculations locally using configured pricing data.

It does not require an external LLM call for each workload or optimization calculation.

This reduces external API dependency, latency, and recurring inference costs during report generation.

### 7.3 Database and Processing Controls

- Only required report fields are stored.
- Public reports are retrieved using unique identifiers.
- Input validation is performed before database operations.
- Rate limiting is applied to relevant API endpoints.
- Report calculations are separated from email delivery.

### 7.4 Latency Considerations

The AI intake request depends on Gemini response time, so it is the primary external latency dependency during workload extraction.

Manual entry and deterministic cost calculations avoid this dependency.

For larger workloads, future improvements could include asynchronous email processing, database connection pooling, and caching of frequently accessed public reports.

## 8. Scaling to 10,000 Reports per Day

The current implementation is designed as a lightweight full-stack application. Supporting 10,000 reports per day would require additional infrastructure and performance controls.

An average of 10,000 reports per day represents approximately:

- 417 reports per hour.
- 7 reports per minute.
- 0.12 reports per second on average.

Actual traffic may be significantly higher during peak periods, so average throughput alone is not sufficient for capacity planning.

### 8.1 Application Scaling

- Deploy multiple stateless Next.js application instances behind a load balancer.
- Use horizontal scaling to handle traffic spikes.
- Keep shared state in managed services rather than individual application instances.
- Apply request timeouts and controlled retries for external API calls.

### 8.2 Database Scaling

- Add indexes to frequently queried columns, especially public report identifiers and report relationships.
- Use connection pooling to manage concurrent database connections.
- Paginate report retrieval instead of loading large datasets at once.
- Monitor query performance and database resource usage.
- Introduce read replicas or partitioning if measured database load requires them.

### 8.3 Background Processing

Email notifications and other non-critical operations can be moved to a background job system.

A queue such as RabbitMQ or a managed queue service could process these tasks asynchronously.

This would prevent email-provider delays from unnecessarily extending user-facing API requests.

### 8.4 Caching

A Redis cache could be introduced for:

- Frequently accessed public reports.
- Repeated read-heavy queries.
- Shared rate-limit counters.
- Short-lived application data.

Cache expiration and invalidation policies would ensure that outdated report information is not served indefinitely.

### 8.5 Monitoring

Production scaling should include:

- API response-time monitoring.
- Error-rate tracking.
- Database query monitoring.
- Gemini API latency and usage monitoring.
- Queue depth and failed-job monitoring.
- Alerts for rate-limit and budget exhaustion.

These improvements are proposed scaling measures, not claims about the current implementation.

## 9. Security and Abuse Protection

- Environment variables hold sensitive configuration.
- Supabase service-role credentials are used only server-side.
- `.env.local` is excluded from Git.
- Zod validates AI-generated workload data.
- API inputs have length and format limits.
- API rate limiting uses hashed client identifiers.
- AI usage is restricted using a daily reservation budget.
- Public reports do not expose lead contact details.

## 10. Assumptions and Limitations

- Pricing estimates depend on the configured pricing catalogue.
- Model suitability is not guaranteed by price or tier alone.
- Model routing recommendations require workload-specific quality validation.
- The 20% Meterline commitment discount is an assumption.
- Actual caching and batch eligibility depend on provider rules.
- AI daily budget reservations are estimates, not exact provider billing measurements.
- Taxes, currency conversion, multimodal charges, and negotiated pricing may not be included.
- Email delivery depends on Resend sender-domain verification and account configuration.
- Scaling measures described above are architectural proposals and have not all been implemented or load-tested.

## 11. Future Improvements

- Live pricing synchronization.
- Provider-specific quality benchmarking.
- More accurate token estimation.
- Production email-domain verification.
- Advanced authentication and team accounts.
- Historical spending analytics.
- Redis-based caching.
- Asynchronous background processing.
- More comprehensive integration and load testing.