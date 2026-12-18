
import { Suspense } from "react";
import type { Metadata } from "next";
import PublicReportClient from "./PublicReportClient";
import { supabase } from "../../../lib/supabase/server";

type Props = {
  params: Promise<{ publicId: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { publicId } = await params;

  const { data } = await supabase
    .from("reports")
    .select(
      "current_monthly_cost, optimized_monthly_cost, monthly_savings"
    )
    .eq("public_id", publicId)
    .single();

  const savings = Number(data?.monthly_savings ?? 0);

  const formatCurrency = (value: number) =>
    `$${value.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const title = data
    ? `Save ${formatCurrency(savings)}/Month on LLM Costs | TokenWise`
    : "LLM Cost Optimization Report | TokenWise";

  const description = data
    ? `Explore your LLM cost report. Current monthly spend: ${formatCurrency(
        Number(data.current_monthly_cost)
      )}. Optimized monthly spend: ${formatCurrency(
        Number(data.optimized_monthly_cost)
      )}. Estimated monthly savings: ${formatCurrency(savings)}.`
    : "Explore your LLM cost optimization report with TokenWise.";

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const imageUrl = `${baseUrl}/report/${publicId}/opengraph-image`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `${baseUrl}/report/${publicId}`,
      siteName: "TokenWise",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: "TokenWise LLM Cost Optimization Report",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

async function ReportContent({ params }: Props) {
  const { publicId } = await params;

  return <PublicReportClient publicId={publicId} />;
}

export default function PublicReportPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-950 p-10 text-center text-white">
          Loading report...
        </main>
      }
    >
      <ReportContent params={params} />
    </Suspense>
  );
}
