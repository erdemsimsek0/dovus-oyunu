import { notFound } from "next/navigation";
import { PageContainer } from "@/components/shared/page-container";
import { BookingForm } from "@/components/forms/booking-form";
import { getBusinessBySlug, getBusinessServices, getBusinessStaff } from "@/lib/db/queries";
import { getDemoSlots } from "@/lib/booking/booking-service";

export default async function BookingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const business = await getBusinessBySlug(slug);
  if (!business) return notFound();

  const services = await getBusinessServices(business.id);
  const staff = await getBusinessStaff(business.id);
  const slots = getDemoSlots(services[0]?.id || "", "2026-03-25");

  return (
    <PageContainer>
      <h1 className="mb-4 text-2xl font-semibold">{business.name} için randevu oluştur</h1>
      <BookingForm businessSlug={slug} services={services} staff={staff} slots={slots} />
    </PageContainer>
  );
}
