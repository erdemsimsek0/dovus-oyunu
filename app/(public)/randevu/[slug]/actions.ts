"use server";

import { createBookingTransaction } from "@/lib/booking/booking-service";
import { BookingRequestInput } from "@/lib/validations/booking";

export async function submitBookingAction(input: BookingRequestInput) {
  return createBookingTransaction(input);
}
