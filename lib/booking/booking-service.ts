import { addMinutes } from "date-fns";
import { DEMO_SERVICES } from "@/lib/db/demo-data";
import { generateAvailableSlots } from "@/lib/booking/availability";
import { bookingRequestSchema, BookingRequestInput } from "@/lib/validations/booking";

const inMemoryAppointments: { serviceId: string; staffId: string; start: Date; end: Date }[] = [];

export function getDemoSlots(serviceId: string, dateISO: string) {
  const service = DEMO_SERVICES.find((item) => item.id === serviceId);
  if (!service) return [];

  const dayStart = new Date(`${dateISO}T09:00:00+03:00`);
  const dayEnd = new Date(`${dateISO}T20:00:00+03:00`);

  return generateAvailableSlots({
    start: dayStart,
    end: dayEnd,
    durationMin: service.duration_min,
    existing: inMemoryAppointments.filter((a) => a.serviceId === serviceId).map((a) => ({ start: a.start, end: a.end })),
    blocks: [{ start: new Date(`${dateISO}T13:00:00+03:00`), end: new Date(`${dateISO}T14:00:00+03:00`) }],
    bufferMin: 5
  });
}

export function createBookingTransaction(payload: BookingRequestInput) {
  const parsed = bookingRequestSchema.safeParse(payload);
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message || "Randevu bilgisi hatalı.");

  const service = DEMO_SERVICES.find((item) => item.id === payload.serviceId);
  if (!service) throw new Error("Hizmet bulunamadı.");

  const start = new Date(payload.startAt);
  const end = addMinutes(start, service.duration_min);

  const hasConflict = inMemoryAppointments.some((a) => a.staffId === payload.staffId && a.start < end && start < a.end);
  if (hasConflict) throw new Error("Seçilen saat artık dolu.");

  inMemoryAppointments.push({ serviceId: payload.serviceId, staffId: payload.staffId, start, end });

  return {
    appointmentId: `apt_${Date.now()}`,
    status: "confirmed",
    startAt: start.toISOString(),
    endAt: end.toISOString()
  };
}
