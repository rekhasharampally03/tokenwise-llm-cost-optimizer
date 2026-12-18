
import { NextResponse } from "next/server";
import { supabase } from "../../../../lib/supabase/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ publicId: string }> }
) {
  try {
    const { publicId } = await params;

    const { data, error } = await supabase
      .from("reports")
      .select(
        "public_id, workloads, current_monthly_cost, optimized_monthly_cost, monthly_savings, annual_savings, created_at"
      )
      .eq("public_id", publicId)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: "Report not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      report: data,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to retrieve report." },
      { status: 500 }
    );
  }
}
