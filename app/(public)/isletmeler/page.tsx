import Link from "next/link";
import { PageContainer } from "@/components/shared/page-container";
import { Card } from "@/components/ui/card";
import { searchBusinesses } from "@/lib/db/queries";

export default async function ListingPage({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const params = await searchParams;
  const businesses = await searchBusinesses({ city: params.city, district: params.district, category: params.category });

  return (
    <PageContainer>
      <h1 className="text-2xl font-semibold">İşletmeler</h1>
      <form className="mt-4 grid gap-2 md:grid-cols-5">
        <input name="city" defaultValue={params.city} placeholder="Şehir" className="rounded border p-2" />
        <input name="district" defaultValue={params.district} placeholder="İlçe" className="rounded border p-2" />
        <input name="category" defaultValue={params.category} placeholder="Kategori" className="rounded border p-2" />
        <select className="rounded border p-2"><option>Sıralama: Önerilen</option><option>Puan yüksek</option></select>
        <button className="rounded bg-brand-500 px-3 py-2 text-white">Filtrele</button>
      </form>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {businesses.map((biz) => (
          <Card key={biz.id}>
            <h3 className="font-semibold">{biz.name}</h3>
            <p className="text-sm text-slate-500">{biz.category} • {biz.city}/{biz.district}</p>
            <Link href={`/isletme/${biz.slug}`} className="mt-2 inline-block text-sm text-brand-700">İncele ve Randevu Al</Link>
          </Card>
        ))}
      </div>
    </PageContainer>
  );
}
