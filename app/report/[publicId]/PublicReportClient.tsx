
"use client";

import { useEffect, useState } from "react";

type Report = {
  public_id: string;
  workloads: {
    provider: string;
    model: string;
    requests: number;
    task: string;
    quality: string;
  }[];
  current_monthly_cost: number;
  optimized_monthly_cost: number;
  monthly_savings: number;
  annual_savings: number;
  created_at: string;
};

export default function PublicReportClient({
  publicId,
}: {
  publicId: string;
}) {
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchReport() {
      try {
        const response = await fetch(`/api/reports/${publicId}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Report not found.");
        }

        setReport(data.report);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load report."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchReport();
  }, [publicId]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 p-10 text-center text-white">
        Loading report...
      </main>
    );
  }

  if (error || !report) {
    return (
      <main className="min-h-screen bg-slate-950 p-10 text-center text-white">
        <h1 className="text-2xl font-bold">Report not found</h1>
        <p className="mt-3 text-slate-400">
          {error || "This report may not exist."}
        </p>
      </main>
    );
  }

  const formatCurrency = (value: number) =>
    `$${value.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="font-semibold uppercase tracking-widest text-blue-400">
          TokenWise
        </p>

        <h1 className="mt-4 text-3xl font-bold">
          Shared LLM Cost Optimization Report
        </h1>

        <p className="mt-2 text-slate-400">
          A snapshot of AI workload costs and potential savings.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-slate-700 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Current monthly spend</p>
            <h2 className="mt-3 text-3xl font-bold">
              {formatCurrency(Number(report.current_monthly_cost))}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Optimized monthly spend</p>
            <h2 className="mt-3 text-3xl font-bold text-blue-400">
              {formatCurrency(Number(report.optimized_monthly_cost))}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Monthly savings</p>
            <h2 className="mt-3 text-3xl font-bold text-green-400">
              {formatCurrency(Number(report.monthly_savings))}
            </h2>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-700 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">Potential annual savings</p>
          <h2 className="mt-2 text-3xl font-bold text-green-400">
            {formatCurrency(Number(report.annual_savings))}
          </h2>
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Analyzed workloads</h2>

          <div className="mt-4 space-y-4">
            {report.workloads.map((workload, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-700 bg-slate-900 p-5"
              >
                <h3 className="font-semibold">
                  Workload {index + 1}
                </h3>

                <p className="mt-2 text-slate-300">
                  {workload.provider} · {workload.model}
                </p>

                <div className="mt-3 grid gap-2 text-sm text-slate-400 md:grid-cols-2">
                  <p>
                    Monthly requests: {workload.requests.toLocaleString()}
                  </p>
                  <p>Task: {workload.task}</p>
                  <p>Quality: {workload.quality}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-10 text-sm text-slate-500">
          Report ID: {report.public_id}
        </p>

        <p className="mt-2 text-sm text-slate-500">
          Generated on {new Date(report.created_at).toLocaleString()}
        </p>
      </div>
    </main>
  );
}
