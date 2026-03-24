import Link from "next/link";
import { PageContainer } from "@/components/shared/page-container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getFeaturedBusinesses } from "@/lib/db/queries";

const categories = ["Berber", "Güzellik Salonu", "Nail Studio", "Klinik"];

export default async function HomePage() {
  const featured = await getFeaturedBusinesses();

  return (
    <PageContainer>
      <section className="grid gap-6 rounded-2xl bg-gradient-to-br from-brand-900 to-brand-700 p-8 text-white md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold md:text-4xl">Türkiye’nin premium randevu platformu</h1>
          <p className="mt-3 text-sm text-indigo-100">Berber, güzellik salonu, klinik ve tüm hizmet işletmeleri için hızlı online rezervasyon.</p>
          <div className="mt-4 flex gap-3">
            <Link href="/isletmeler"><Button variant="secondary">Hemen Randevu Al</Button></Link>
            <Link href="/kayit"><Button>İşletmeni Büyüt</Button></Link>
          </div>
        </div>
        <div className="rounded-xl bg-white/10 p-4">
          <p className="text-sm">Şehir, ilçe veya kategoriye göre ara</p>
          <form action="/isletmeler" className="mt-3 flex gap-2">
            <input name="city" className="w-full rounded-lg p-2 text-slate-900" placeholder="Örn: İstanbul" />
            <Button type="submit">Ara</Button>
          </form>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-semibold">Kategoriler</h2>
        <div className="grid gap-3 md:grid-cols-4">{categories.map((cat) => <Card key={cat} className="font-medium">{cat}</Card>)}</div>
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-semibold">Öne çıkan işletmeler</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {featured.map((biz) => (
            <Card key={biz.id}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{biz.name}</h3>
                  <p className="text-sm text-slate-500">{biz.city} / {biz.district}</p>
                </div>
                <Link href={`/isletme/${biz.slug}`} className="text-sm text-brand-700">Detay</Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </PageContainer>
  );
}
