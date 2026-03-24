import { NextRequest, NextResponse } from "next/server";
import { createBookingTransaction } from "@/lib/booking/booking-service";

export async function POST(request: NextRequest) {
  const payload = await request.json();
  try {
    const result = createBookingTransaction(payload);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error instanceof Error ? error.message : "Randevu kaydedilemedi" }, { status: 400 });
  }
}
