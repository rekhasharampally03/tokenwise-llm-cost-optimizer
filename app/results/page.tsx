
"use client";

import { useEffect, useState } from "react";

type WorkloadResult = {
  id: number;
  provider: string;
  model: string;
  inputCost: number;
  outputCost: number;
  totalCost: number;
};

type Workload = {
  id: number;
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: string;
  quality: string;
  cacheShare: number;
  batchShare: number;
};

type Results = {
  currentMonthlyCost: number;
  breakdown: WorkloadResult[];
  workloads: Workload[];
};

export default function ResultsPage() {
  const [results, setResults] = useState<Results | null>(null);

  useEffect(() => {
    const savedResults = localStorage.getItem("tokenwise-results");

    if (savedResults) {
      setResults(JSON.parse(savedResults));
    }
  }, []);

  if (!results) {
    return (
      <main className="min-h-screen bg-slate-950 p-8 text-white">
        <h1 className="text-2xl font-bold">No results found</h1>
        <p className="mt-2 text-slate-400">
          Please analyze your workloads first.
        </p>
      </main>
    );
  }

  const totalRequests = results.workloads.reduce(
    (sum, workload) => sum + workload.requests,
    0
  );

  const totalTokens = results.workloads.reduce(
    (sum, workload) =>
      sum +
      workload.requests *
        (workload.inputTokens + workload.outputTokens),
    0
  );

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
          TokenWise Analysis
        </p>

        <h1 className="mt-3 text-4xl font-bold">
          Your LLM Spending Overview
        </h1>

        <p className="mt-3 text-slate-400">
          Here's what your current AI workload is costing you.
        </p>

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Current Monthly Spend
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-400">
              ${results.currentMonthlyCost.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Monthly Requests
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              {totalRequests.toLocaleString()}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Monthly Tokens
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              {totalTokens.toLocaleString()}
            </h2>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">
            Workload Cost Breakdown
          </h2>

          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left">
              <thead className="bg-slate-900 text-sm text-slate-400">
                <tr>
                  <th className="p-4">Provider / Model</th>
                  <th className="p-4">Input Cost</th>
                  <th className="p-4">Output Cost</th>
                  <th className="p-4">Total Cost</th>
                </tr>
              </thead>

              <tbody>
                {results.breakdown.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-800"
                  >
                    <td className="p-4">
                      <p className="font-semibold">{item.model}</p>
                      <p className="text-sm text-slate-400">
                        {item.provider}
                      </p>
                    </td>
                    <td className="p-4">
                      ${item.inputCost.toFixed(2)}
                    </td>
                    <td className="p-4">
                      ${item.outputCost.toFixed(2)}
                    </td>
                    <td className="p-4 font-semibold text-blue-400">
                      ${item.totalCost.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-bold">
            Optimization Recommendations
          </h2>
          <p className="mt-2 text-slate-400">
            We're calculating your current spending first. Model
            recommendations, caching, batching, and routing savings
            will be added next.
          </p>
        </section>
      </div>
    </main>
  );
}
