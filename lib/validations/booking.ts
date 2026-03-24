import { z } from "zod";

export const bookingRequestSchema = z.object({
  businessSlug: z.string().min(2),
  branchId: z.string().min(2),
  serviceId: z.string().min(2),
  staffId: z.string().min(2),
  startAt: z.string().datetime(),
  customerName: z.string().min(2),
  customerPhone: z.string().min(10),
  customerEmail: z.string().email().optional(),
  notes: z.string().optional(),
  couponCode: z.string().optional()
});

export type BookingRequestInput = z.infer<typeof bookingRequestSchema>;
