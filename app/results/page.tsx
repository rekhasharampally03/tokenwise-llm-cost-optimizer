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
  meterlineCommitmentSavings?: number;
  optimizedBeforeCommitmentCost?: number;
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
  workloadId: number;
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
  meterlineCommitmentSavings?: number;
  breakdown: WorkloadResult[];
  optimizedBreakdown: OptimizedWorkloadResult[];
  workloads: Workload[];
  recommendations?: Recommendation[];
  routingRecommendations?: RoutingRecommendation[];
  publicId?: string;
};

function formatCurrency(value: number) {
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function SavingsBar({
  label,
  amount,
  total,
}: {
  label: string;
  amount: number;
  total: number;
}) {
  const percentage =
    total > 0 ? Math.max(0, (amount / total) * 100) : 0;

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-medium text-slate-300">
          {label}
        </span>
        <span className="text-sm font-semibold text-emerald-400">
          {formatCurrency(amount)}
        </span>
      </div>

      <div className="h-3 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-emerald-400 transition-all duration-500"
          style={{ width: `${Math.min(100, percentage)}%` }}
        />
      </div>

      <p className="mt-1 text-xs text-slate-500">
        {percentage.toFixed(1)}% of total estimated savings
      </p>
    </div>
  );
}

export default function ResultsPage() {
  const [results, setResults] = useState<Results | null>(null);
  const [shareStatus, setShareStatus] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [role, setRole] = useState("");
  const [spendBand, setSpendBand] = useState("");
  const [leadStatus, setLeadStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  async function handleLeadSubmit(
    leadType: "price_alert" | "meterline_contact"
  ) {
    if (!email.trim()) {
      setLeadStatus("Please enter your email address.");
      return;
    }

    setIsSubmitting(true);
    setLeadStatus("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          companyName,
          role,
          spendBand,
          publicId: results?.publicId,
          leadType,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Submission failed.");
      }

      setLeadStatus(data.message || "Submission successful!");
    } catch (error) {
      setLeadStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function LeadFields({
    simple = false,
  }: {
    simple?: boolean;
  }) {
    return (
      <div className="mt-6 max-w-xl space-y-4">
        <input
          type="email"
          required
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
        />

        {!simple && (
          <>
            <input
              placeholder="Company name (optional)"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
            />

            <input
              placeholder="Your role (optional)"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
            />

            <select
              value={spendBand}
              onChange={(e) => setSpendBand(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
            >
              <option value="">
                Monthly AI spend (optional)
              </option>
              <option value="Under $1,000">Under $1,000</option>
              <option value="$1,000 - $5,000">
                $1,000 - $5,000
              </option>
              <option value="$5,000 - $10,000">
                $5,000 - $10,000
              </option>
              <option value="Above $10,000">
                Above $10,000
              </option>
            </select>
          </>
        )}

        <button
          onClick={() =>
            handleLeadSubmit(
              simple ? "price_alert" : "meterline_contact"
            )
          }
          disabled={isSubmitting}
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
        >
          {isSubmitting
            ? "Submitting..."
            : simple
              ? "Sign Up for Price Alerts"
              : "Contact Meterline"}
        </button>
      </div>
    );
  }

  if (!results) {
    return (
      <main className="min-h-screen bg-slate-950 p-8 text-white">
        <h1 className="text-2xl font-bold">
          No results found
        </h1>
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
  const routingRecommendations =
    results.routingRecommendations ?? [];

  const annualSavings = results.totalMonthlySavings * 12;

  const meterlineSavings =
    results.meterlineCommitmentSavings ??
    results.optimizedBreakdown.reduce(
      (sum, item) =>
        sum + (item.meterlineCommitmentSavings ?? 0),
      0
    );

  const savingsLevers = [
    {
      label: "Model routing / downgrade",
      amount: results.modelDowngradeSavings,
    },
    {
      label: "Prompt caching",
      amount: results.cachingSavings,
    },
    {
      label: "Batch processing",
      amount: results.batchSavings,
    },
    {
      label: "Meterline commitment assumption",
      amount: meterlineSavings,
    },
  ];

  const savingsTotal = savingsLevers.reduce(
    (sum, item) => sum + item.amount,
    0
  );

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
          Understand your current AI spending and identify
          potential optimization opportunities.
        </p>

        {/* Public Report Sharing */}
        <div className="mt-6">
          <button
            onClick={async () => {
              if (!results.publicId) {
                setShareStatus(
                  "Public report link is unavailable. Please analyze again."
                );
                return;
              }

              const reportUrl =
                `${window.location.origin}/report/${results.publicId}`;

              try {
                await navigator.clipboard.writeText(reportUrl);
                setShareStatus("Report link copied successfully!");
              } catch {
                setShareStatus(
                  "Unable to copy link. Please copy the URL from your browser."
                );
              }
            }}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-500"
          >
            Copy Public Report Link
          </button>

          {shareStatus && (
            <p className="mt-2 text-sm text-emerald-400">
              {shareStatus}
            </p>
          )}
        </div>

        {/* Spending Overview */}
        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Current Monthly Spend
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue-400">
              {formatCurrency(results.currentMonthlyCost)}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Optimized Monthly Spend
            </p>
            <h2 className="mt-3 text-3xl font-bold text-emerald-400">
              {formatCurrency(results.optimizedMonthlyCost)}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Monthly Savings
            </p>
            <h2 className="mt-3 text-3xl font-bold text-emerald-400">
              {formatCurrency(results.totalMonthlySavings)}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Potential Annual Savings
            </p>
            <h2 className="mt-3 text-3xl font-bold text-emerald-400">
              {formatCurrency(annualSavings)}
            </h2>
          </div>
        </section>

        {/* Savings Visualization */}
        <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
          <div>
            <h2 className="text-2xl font-bold">
              Where Your Savings Come From
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Estimated monthly contribution from each optimization lever.
            </p>
          </div>

          <div className="mt-8 space-y-7">
            {savingsLevers.map((lever) => (
              <SavingsBar
                key={lever.label}
                label={lever.label}
                amount={lever.amount}
                total={savingsTotal}
              />
            ))}
          </div>

          <div className="mt-8 border-t border-slate-800 pt-5">
            <div className="flex flex-wrap justify-between gap-3">
              <span className="font-semibold text-slate-300">
                Total estimated monthly savings
              </span>
              <span className="text-xl font-bold text-emerald-400">
                {formatCurrency(savingsTotal)}
              </span>
            </div>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              Meterline's 20% committed-use discount is an illustrative
              assumption, not a guaranteed contract rate. Actual savings
              depend on eligibility, usage, provider pricing and workload
              performance. Model alternatives are price-based estimates,
              not verified quality equivalents.
            </p>
          </div>
        </section>

        {/* Usage Overview */}
        <section className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Monthly Requests
            </p>
            <h2 className="mt-3 text-2xl font-bold">
              {totalRequests.toLocaleString()}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Monthly Tokens
            </p>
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
                      {formatCurrency(item.inputCost)}
                    </td>
                    <td className="p-4">
                      {formatCurrency(item.outputCost)}
                    </td>
                    <td className="p-4 font-semibold text-blue-400">
                      {formatCurrency(item.totalCost)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Optimized Model Routing */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold">
            Optimized Model Routing
          </h2>

          <p className="mt-2 text-slate-400">
            See how TokenWise estimates traffic distribution between models.
          </p>

          <div className="mt-5 space-y-5">
            {results.optimizedBreakdown.map((item) => {
              const workload = results.workloads.find(
                (w) => w.id === item.workloadId
              );

              const routing = routingRecommendations.find(
                (recommendation) =>
                  recommendation.workloadId === item.workloadId
              );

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
                      {routing?.strategy ??
                        "Task and quality-based routing"}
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
                    Optimized monthly cost:{" "}
                    {formatCurrency(item.optimizedTotalCost)}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Model Recommendations */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold">
            Model Downgrade Recommendations
          </h2>

          <p className="mt-2 text-slate-400">
            Compare lower-cost alternatives based on your selected
            quality preference and model tier.
          </p>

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
                                  {alternative.provider} ·{" "}
                                  {alternative.tier}
                                </p>
                              </div>

                              <p className="font-semibold text-emerald-400">
                                Save{" "}
                                {formatCurrency(
                                  alternative.monthlySavings
                                )}
                                /mo
                              </p>
                            </div>

                            <p className="mt-3 text-sm text-slate-300">
                              Estimated monthly cost:{" "}
                              {formatCurrency(
                                alternative.estimatedMonthlyCost
                              )}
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

       
{/* Lead Capture */}
<section className="mt-12 rounded-2xl border border-slate-800 bg-slate-900 p-8">
  <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
    Stay Connected
  </p>

  <h2 className="mt-3 text-3xl font-bold">
    Get AI Cost Optimization Updates
  </h2>

  <p className="mt-3 text-slate-400">
    Share your email to receive your lead confirmation and
    updates about AI cost optimization opportunities.
  </p>

  <div className="mt-6 max-w-xl space-y-4">
    <input
      type="email"
      required
      placeholder="Your email address"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
    />

    <input
      placeholder="Company name (optional)"
      value={companyName}
      onChange={(e) => setCompanyName(e.target.value)}
      className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
    />

    <input
      placeholder="Your role (optional)"
      value={role}
      onChange={(e) => setRole(e.target.value)}
      className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
    />

    <select
      value={spendBand}
      onChange={(e) => setSpendBand(e.target.value)}
      className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white"
    >
      <option value="">Monthly AI spend (optional)</option>
      <option value="Under $1,000">Under $1,000</option>
      <option value="$1,000 - $5,000">$1,000 - $5,000</option>
      <option value="$5,000 - $10,000">$5,000 - $10,000</option>
      <option value="Above $10,000">Above $10,000</option>
    </select>

    <button
      onClick={() => handleLeadSubmit("meterline_contact")}
      disabled={isSubmitting}
      className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
    >
      {isSubmitting ? "Submitting..." : "Submit"}
    </button>

    {leadStatus && (
      <p className="text-sm text-emerald-400">
        {leadStatus}
      </p>
    )}
  </div>
</section>
      </div>
    </main>
  );
}
