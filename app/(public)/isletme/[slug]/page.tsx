import { notFound } from "next/navigation";
import Link from "next/link";
import { PageContainer } from "@/components/shared/page-container";
import { Card } from "@/components/ui/card";
import { formatTry } from "@/lib/utils/currency";
import { getBusinessBySlug, getBusinessServices, getBusinessStaff } from "@/lib/db/queries";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const business = await getBusinessBySlug(slug);

  return {
    title: business ? `${business.name} | Randevu360` : "İşletme Bulunamadı",
    description: business?.description
  };
}

export default async function BusinessDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const business = await getBusinessBySlug(slug);
  if (!business) return notFound();

  const [services, staff] = await Promise.all([getBusinessServices(business.id), getBusinessStaff(business.id)]);

  return (
    <PageContainer>
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold">{business.name}</h1>
        <p className="mt-2 text-slate-600">{business.description}</p>
        <p className="mt-2 text-sm">{business.city} / {business.district} • {business.address}</p>
        <Link href={`/randevu/${business.slug}`} className="mt-4 inline-block rounded-lg bg-brand-500 px-4 py-2 text-white">Randevu Al</Link>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="mb-2 font-semibold">Hizmetler</h2>
          {services.map((service) => <p key={service.id} className="text-sm">{service.name} • {service.duration_min} dk • {formatTry(service.price)}</p>)}
        </Card>
        <Card>
          <h2 className="mb-2 font-semibold">Personel</h2>
          {staff.map((member) => <p key={member.id} className="text-sm">{member.full_name} • {member.title}</p>)}
        </Card>
      </section>

      <section className="mt-8 rounded-xl border bg-white p-5">
        <h3 className="font-semibold">Sıkça Sorulan Sorular</h3>
        <p className="mt-2 text-sm">Randevunuzu panelden 12 saat öncesine kadar iptal veya yeniden planlayabilirsiniz.</p>
      </section>
    </PageContainer>
  );
}
