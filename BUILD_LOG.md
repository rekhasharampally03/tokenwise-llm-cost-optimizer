## Day 1 — 2026-12-15

Hours worked:2

**Shipped today:**
- Initialized Next.js application using TypeScript.
- Configured Tailwind CSS.
- Created initial TokenWise landing page.
- Created public GitHub repository.
- Pushed initial project code to GitHub.

**Learned:**
- Understood the basic Next.js project structure.
- Learned how Next.js supports frontend pages and backend API routes.

**Stuck on:**
- Supabase dashboard temporarily unavailable due to scheduled maintenance.

**Tomorrow:**
- Build the workload input form.
- Define workload and model data structures.
- Implement local form persistence.



## Day 2 – December 16, 2026

### Work Completed

- Developed the workload input interface using Next.js, React and TypeScript.
- Added support for entering multiple LLM workloads.
- Added provider and model selection.
- Implemented workload configuration for monthly requests, input tokens, output tokens, task type and quality requirements.
- Implemented browser local storage to preserve workload inputs across page reloads.
- Developed a basic deterministic cost calculation engine using configured model pricing.
- Created a results dashboard displaying estimated monthly spending, total requests, total tokens and workload-wise cost breakdown.
- Integrated Supabase and verified database connectivity.
- Updated project documentation and README.

### Technical Challenges

- Resolved a Google Fonts connection issue during initial setup.
- Fixed Supabase connection and database permission issues.
- Debugged local storage data persistence between the workload form and results dashboard.
- Corrected data structure handling to ensure workload details were available on the results page.

### Current Status

The workload input, basic cost calculation and results dashboard are working. The optimization engine and remaining MVP features are still under development.

### Time Spent

[Enter your actual development hours here.]

### Next Steps

- Implement model downgrade recommendations.
- Add caching and batch processing cost calculations.
- Develop intelligent workload routing.
- Add optimization comparisons and savings visualization.