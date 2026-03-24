import { NextRequest, NextResponse } from "next/server";
import { getDemoSlots } from "@/lib/booking/booking-service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const serviceId = searchParams.get("serviceId") || "";
  const date = searchParams.get("date") || "2026-03-25";

  const slots = getDemoSlots(serviceId, date);
  return NextResponse.json({ slots });
}
