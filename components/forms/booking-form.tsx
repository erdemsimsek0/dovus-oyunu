"use client";

import { useMemo, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Service, Staff } from "@/types/database";
import { bookingRequestSchema, BookingRequestInput } from "@/lib/validations/booking";
import { Button } from "@/components/ui/button";
import { formatTry } from "@/lib/utils/currency";
import { submitBookingAction } from "@/app/(public)/randevu/[slug]/actions";

export function BookingForm({ businessSlug, services, staff, slots }: { businessSlug: string; services: Service[]; staff: Staff[]; slots: string[] }) {
  const [step, setStep] = useState(1);
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<string | null>(null);

  const form = useForm<BookingRequestInput>({
    resolver: zodResolver(bookingRequestSchema),
    defaultValues: {
      businessSlug,
      branchId: "br1",
      serviceId: services[0]?.id,
      staffId: staff[0]?.id,
      startAt: slots[0],
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      couponCode: ""
    }
  });

  const selectedService = useMemo(() => services.find((item) => item.id === form.watch("serviceId")), [services, form]);

  const onSubmit = form.handleSubmit((values) => {
    startTransition(async () => {
      const response = await submitBookingAction(values);
      setResult(response.appointmentId);
      setStep(7);
    });
  });

  if (step === 7 && result) {
    return <div className="rounded-xl border bg-emerald-50 p-4 text-emerald-800">Randevunuz alındı. Kod: {result}</div>;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border bg-white p-4">
      <p className="text-sm text-slate-500">Adım {step} / 7</p>

      <label className="block text-sm">Hizmet
        <select className="mt-1 w-full rounded border p-2" {...form.register("serviceId")}>{services.map((s) => <option key={s.id} value={s.id}>{s.name} ({formatTry(s.price)})</option>)}</select>
      </label>

      <label className="block text-sm">Personel
        <select className="mt-1 w-full rounded border p-2" {...form.register("staffId")}>
          <option value={staff[0]?.id}>Uygun Personel</option>
          {staff.map((s) => <option key={s.id} value={s.id}>{s.full_name}</option>)}
        </select>
      </label>

      <label className="block text-sm">Saat
        <select className="mt-1 w-full rounded border p-2" {...form.register("startAt")}>{slots.map((slot) => <option key={slot} value={slot}>{new Date(slot).toLocaleString("tr-TR")}</option>)}</select>
      </label>

      <div className="grid gap-3 md:grid-cols-2">
        <label className="block text-sm">Ad Soyad<input className="mt-1 w-full rounded border p-2" {...form.register("customerName")} /></label>
        <label className="block text-sm">Telefon<input className="mt-1 w-full rounded border p-2" {...form.register("customerPhone")} /></label>
      </div>

      <label className="block text-sm">E-posta<input className="mt-1 w-full rounded border p-2" {...form.register("customerEmail")} /></label>
      <label className="block text-sm">Kupon Kodu (Opsiyonel)<input className="mt-1 w-full rounded border p-2" {...form.register("couponCode")} /></label>

      <div className="rounded-lg bg-slate-50 p-3 text-sm">
        <p>Seçilen hizmet: {selectedService?.name}</p>
        <p>Süre: {selectedService?.duration_min} dk</p>
        <p>Ücret: {selectedService ? formatTry(selectedService.price) : "-"}</p>
      </div>

      <Button disabled={isPending} type="submit">{isPending ? "Kaydediliyor..." : "Randevuyu Onayla"}</Button>
    </form>
  );
}
