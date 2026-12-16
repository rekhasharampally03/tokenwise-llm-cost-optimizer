# TokenWise – System Architecture

## 1. Overview

TokenWise is a web application that helps users understand their LLM API spending through workload-based cost analysis.

The current implementation uses Next.js for the application, a deterministic cost calculation module for estimating expenses, browser local storage for workload persistence, and Supabase as the database foundation.

## 2. Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Cost Calculation | TypeScript |
| Client-side Persistence | Browser localStorage |
| Database | Supabase (PostgreSQL) |
| Version Control | Git and GitHub |

## 3. Current System Architecture

```text
             USER
               |
               v
       Next.js Web Application
               |
       +-------+--------+
       |                |
       v                v
 Landing Page      Workload Form
                         |
                         v
                  Workload Details
                         |
                         v
                   localStorage
                         |
                         v
                  Cost Calculation
                     Engine
                         |
                         v
                  Calculated Results
                         |
                         v
                  Results Dashboard
                         |
                         v
               Monthly Cost Breakdown


             Supabase
                 |
                 v
          PostgreSQL Database
                 |
          Reports and Leads Tables
```

## 4. Application Modules

### 4.1 Landing Page

Provides an introduction to TokenWise and explains its purpose: helping users understand and optimize LLM spending.

### 4.2 Workload Input Module

Allows users to enter multiple AI workloads.

Each workload includes:
- Provider and model
- Monthly request volume
- Average input tokens
- Average output tokens
- Task type
- Quality requirements
- Repeated-prefix input percentage
- Batch-eligible request percentage

Users can add or remove workloads.

### 4.3 Data Persistence Module

Browser localStorage currently preserves workload information across page reloads.

The analyzed result is also temporarily stored in localStorage so that the results page can access it.

### 4.4 Cost Calculation Engine

The cost engine is implemented in TypeScript.

For each workload:

Input Cost:

`(Total Input Tokens / 1,000,000) × Input Price`

Output Cost:

`(Total Output Tokens / 1,000,000) × Output Price`

Total Monthly Cost:

`Input Cost + Output Cost`

The total estimated monthly spending is calculated by adding the costs of all workloads.

The calculation is deterministic for a fixed workload and pricing configuration.

### 4.5 Results Dashboard

Displays:
- Estimated monthly LLM spending
- Total monthly requests
- Total monthly tokens
- Input and output cost breakdown
- Individual workload costs

### 4.6 Database Foundation

Supabase PostgreSQL is configured with two initial tables:

**Reports**
- Report identifier
- Public identifier
- Workload data
- Current and optimized cost fields
- Monthly and annual savings fields
- Creation timestamp

**Leads**
- Email
- Company name
- Role
- Spending category
- Associated report identifier
- Creation timestamp

Database connectivity is verified through a health-check API endpoint. Report and lead persistence workflows are not implemented yet.

## 5. Current Data Flow

1. The user enters workload details.
2. Workload information is maintained in React state.
3. The workload data is saved in browser localStorage.
4. When the user selects Analyze, the cost engine receives the workload data.
5. The engine calculates input cost, output cost and total monthly cost.
6. Calculated results and original workload details are saved in localStorage.
7. The application navigates to the results page.
8. The results dashboard displays the calculated information.

## 6. Security Considerations

- Sensitive credentials are stored in environment variables.
- The Supabase secret key is used only in server-side code.
- `.env.local` is excluded from Git version control.
- Row Level Security is enabled on the initial database tables.
- Public report access and lead capture security are pending implementation.

## 7. Planned Architecture Improvements

The following capabilities are planned:

- LLM-powered natural-language workload extraction.
- Schema validation for AI-generated workload data.
- Model recommendation and downgrade engine.
- Prompt caching and batch processing cost optimization.
- Intelligent model routing.
- Savings comparison and visualization.
- Supabase-backed report persistence.
- Email-based report saving.
- Unique public report links.
- API rate limiting and daily AI usage limits.

## 8. Scalability Considerations

Future improvements will focus on:

- Server-side report persistence.
- Efficient database queries and indexing.
- Rate limiting for public API endpoints.
- Caching frequently accessed report data.
- Controlled LLM API usage and spending limits.
- Separation of workload analysis and report-generation responsibilities.

