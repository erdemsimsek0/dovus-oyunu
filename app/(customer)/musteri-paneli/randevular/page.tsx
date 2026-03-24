import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/dashboard/data-table";

export default function CustomerAppointmentsPage() {
  return (
    <section>
      <h1 className="mb-4 text-2xl font-semibold">Randevularım</h1>
      <DataTable headers={["Tarih", "İşletme", "Hizmet", "Durum", "İşlem"]} rows={[["25 Mar 2026 14:00", "İstanbul Premium Barber", "Saç Kesimi", <Badge key="b" value="confirmed" />, "Yeniden Planla"]]} />
    </section>
  );
}
