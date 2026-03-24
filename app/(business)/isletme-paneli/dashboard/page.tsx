import { Card } from "@/components/ui/card";

export default function BusinessDashboardPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Günlük Özet</h1>
      <div className="grid gap-3 md:grid-cols-4">
        <Card>Bugün Randevu: 18</Card><Card>Ciro: ₺8.450</Card><Card>Doluluk: %76</Card><Card>İptal: 2</Card>
      </div>
      <Card>Son müşteriler ve hızlı işlemler burada listelenir.</Card>
    </div>
  );
}
