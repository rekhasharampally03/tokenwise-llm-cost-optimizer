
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

type OptimizedWorkloadResult = {
  workloadId: number;
  selectedProvider: string;
  selectedModel: string;
  routingShare: number;
  modelDowngradeSavings: number;
  cachingSavings: number;
  batchSavings: number;
  optimizedTotalCost: number;
};

type Alternative = {
  provider: string;
  model: string;
  tier: string;
  estimatedMonthlyCost: number;
  monthlySavings: number;
};

type Recommendation = {
  workloadId: number;
  currentModel: string;
  alternatives: Alternative[];
};

type RoutingRecommendation = {
  workloadId?: number;
  strategy: string;
  recommendedTier: string;
  suggestedRoutingShare: number;
  reason: string;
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
  routingShare: number;
  useAutomaticRouting: boolean;
};

type Results = {
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  totalMonthlySavings: number;
  modelDowngradeSavings: number;
  cachingSavings: number;
  batchSavings: number;
  breakdown: WorkloadResult[];
  optimizedBreakdown: OptimizedWorkloadResult[];
  workloads: Workload[];
  recommendations?: Recommendation[];
  routingRecommendations?: RoutingRecommendation[];
};

export default function ResultsPage() {
  const [results, setResults] = useState<Results | null>(null);

  useEffect(() => {
    const savedResults = localStorage.getItem("tokenwise-results");

    if (savedResults) {
      try {
        setResults(JSON.parse(savedResults));
      } catch {
        console.error("Unable to read saved results.");
      }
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

  const recommendations = results.recommendations ?? [];
  const routingRecommendations = results.routingRecommendations ?? [];
  const annualSavings = results.totalMonthlySavings * 12;

  const recommendationCount = recommendations.reduce(
    (sum, item) => sum + item.alternatives.length,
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

        {/* Spending Overview */}
        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Current Monthly Spend</p>
            <h2 className="mt-3 text-3xl font-bold text-blue-400">
              ${results.currentMonthlyCost.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Optimized Monthly Spend</p>
            <h2 className="mt-3 text-3xl font-bold text-emerald-400">
              ${results.optimizedMonthlyCost.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Monthly Savings</p>
            <h2 className="mt-3 text-3xl font-bold text-emerald-400">
              ${results.totalMonthlySavings.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Potential Annual Savings</p>
            <h2 className="mt-3 text-3xl font-bold text-emerald-400">
              ${annualSavings.toFixed(2)}
            </h2>
          </div>
        </section>

        {/* Optimization Savings */}
        <section className="mt-5 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Model Downgrade Savings</p>
            <h2 className="mt-3 text-2xl font-bold text-emerald-400">
              ${results.modelDowngradeSavings.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Caching Savings</p>
            <h2 className="mt-3 text-2xl font-bold text-emerald-400">
              ${results.cachingSavings.toFixed(2)}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Batch Savings</p>
            <h2 className="mt-3 text-2xl font-bold text-emerald-400">
              ${results.batchSavings.toFixed(2)}
            </h2>
          </div>
        </section>

        {/* Usage Overview */}
        <section className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Monthly Requests</p>
            <h2 className="mt-3 text-2xl font-bold">
              {totalRequests.toLocaleString()}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Monthly Tokens</p>
            <h2 className="mt-3 text-2xl font-bold">
              {totalTokens.toLocaleString()}
            </h2>
          </div>
        </section>

        {/* Cost Breakdown */}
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
                  <tr key={item.id} className="border-t border-slate-800">
                    <td className="p-4">
                      <p className="font-semibold">{item.model}</p>
                      <p className="text-sm text-slate-400">
                        {item.provider}
                      </p>
                    </td>
                    <td className="p-4">${item.inputCost.toFixed(2)}</td>
                    <td className="p-4">${item.outputCost.toFixed(2)}</td>
                    <td className="p-4 font-semibold text-blue-400">
                      ${item.totalCost.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Optimized Model Selection and Routing */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold">
            Optimized Model Routing
          </h2>

          <p className="mt-2 text-slate-400">
            See how TokenWise distributes your workload between models.
          </p>

          <div className="mt-5 space-y-5">
            {results.optimizedBreakdown.map((item) => {
              const workload = results.workloads.find(
                (w) => w.id === item.workloadId
              );

              const routing = routingRecommendations[item.workloadId - 1];

              const routingShare = item.routingShare ?? 0;
              const originalShare = 100 - routingShare;

              return (
                <div
                  key={item.workloadId}
                  className="rounded-xl border border-slate-800 bg-slate-900 p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold">
                      Workload {item.workloadId}
                    </h3>

                    <span className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-400">
                      {workload?.useAutomaticRouting
                        ? "Automatic routing"
                        : "Manual routing"}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-slate-400">
                    Original model
                  </p>

                  <h4 className="mt-1 font-semibold">
                    {workload?.model}
                  </h4>

                  <p className="text-sm text-slate-400">
                    {workload?.provider}
                  </p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-lg border border-slate-700 p-4">
                      <p className="text-sm text-slate-400">
                        Original model traffic
                      </p>
                      <p className="mt-2 text-2xl font-bold">
                        {originalShare}%
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        {workload?.model}
                      </p>
                    </div>

                    <div className="rounded-lg border border-slate-700 p-4">
                      <p className="text-sm text-slate-400">
                        Cheaper model traffic
                      </p>
                      <p className="mt-2 text-2xl font-bold text-emerald-400">
                        {routingShare}%
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        {routingShare > 0
                          ? `${item.selectedModel} · ${item.selectedProvider}`
                          : "No traffic routed"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-700">
                    <div className="flex h-full w-full">
                      <div
                        className="h-full bg-blue-500"
                        style={{ width: `${originalShare}%` }}
                      />
                      <div
                        className="h-full bg-emerald-400"
                        style={{ width: `${routingShare}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-5 rounded-lg bg-slate-800/70 p-4">
                    <p className="text-sm font-semibold text-slate-300">
                      Routing strategy
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      {routing?.strategy ?? "Task and quality-based routing"}
                    </p>

                    <p className="mt-3 text-sm font-semibold text-slate-300">
                      Why this routing?
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      {routing?.reason ??
                        "Routing recommendation details are unavailable."}
                    </p>

                    {workload?.useAutomaticRouting && routing && (
                      <p className="mt-3 text-xs text-blue-400">
                        Recommended routing share:{" "}
                        {routing.suggestedRoutingShare}%
                      </p>
                    )}
                  </div>

                  <p className="mt-4 text-sm text-emerald-400">
                    Optimized monthly cost: $
                    {item.optimizedTotalCost.toFixed(2)}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Model Recommendations */}
        <section className="mt-10">
          <div>
            <h2 className="text-2xl font-bold">
              Model Downgrade Recommendations
            </h2>
            <p className="mt-2 text-slate-400">
              Cheaper model alternatives based on your selected quality
              requirements.
            </p>
          </div>

          {recommendationCount === 0 ? (
            <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900 p-6">
              <p className="font-semibold">
                No cheaper alternatives found.
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Your current model may already be among the cheapest
                eligible options, or your quality requirement may
                prevent downgrading.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-5">
              {recommendations.map((item) => {
                const workload = results.workloads.find(
                  (w) => w.id === item.workloadId
                );

                return (
                  <div
                    key={item.workloadId}
                    className="rounded-xl border border-slate-800 bg-slate-900 p-6"
                  >
                    <p className="text-sm text-slate-400">
                      Current model
                    </p>

                    <h3 className="mt-1 text-lg font-semibold">
                      {item.currentModel}
                    </h3>

                    <p className="text-sm text-slate-400">
                      {workload?.provider} · {workload?.task}
                    </p>

                    <div className="mt-5 space-y-3">
                      {item.alternatives.slice(0, 3).map(
                        (alternative) => (
                          <div
                            key={`${alternative.provider}-${alternative.model}`}
                            className="rounded-lg border border-slate-700 p-4"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div>
                                <p className="font-semibold">
                                  {alternative.model}
                                </p>
                                <p className="text-sm text-slate-400">
                                  {alternative.provider} · {alternative.tier}
                                </p>
                              </div>

                              <p className="font-semibold text-emerald-400">
                                Save ${alternative.monthlySavings.toFixed(2)}/mo
                              </p>
                            </div>

                            <p className="mt-3 text-sm text-slate-300">
                              Estimated monthly cost: $
                              {alternative.estimatedMonthlyCost.toFixed(2)}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <p className="mt-4 text-xs text-slate-500">
            These are price-based alternatives, not verified quality
            equivalents. Validate model performance on your own tasks
            before switching.
          </p>
        </section>
      </div>
    </main>
  );
}
