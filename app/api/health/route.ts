import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase/server";
import { randomUUID } from "crypto";

export async function GET() {
  const { error } = await supabase
    .from("reports")
    .select("id")
    .limit(1);

  if (error) {
    return NextResponse.json(
      { status: "error", message: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({ status: "connected" });
}
