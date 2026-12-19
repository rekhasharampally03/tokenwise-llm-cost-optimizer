
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between px-10 py-6">
        <h1 className="text-2xl font-bold text-blue-400">
          TokenWise
        </h1>

        <Link
          href="/workloads"
          className="rounded-lg bg-blue-600 px-5 py-2 hover:bg-blue-500 transition"
        >
          Get Started
        </Link>
      </nav>

      <section className="mx-auto max-w-4xl px-6 py-32 text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-400">
          LLM Cost Optimizer
        </p>

        <h2 className="text-5xl font-bold leading-tight">
          Stop Overpaying for AI.
          <span className="block text-blue-400">
            Optimize Your LLM Costs.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Analyze your AI workloads, discover cheaper model alternatives,
          and reduce your monthly LLM spending without sacrificing quality.
        </p>

        <Link
          href="/workloads"
          className="mt-10 inline-block rounded-lg bg-blue-600 px-8 py-4 font-semibold hover:bg-blue-500 transition"
        >
          Optimize My AI Costs →
        </Link>
      </section>
    </main>
  );
}
