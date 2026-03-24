import Link from "next/link";
import { PageContainer } from "@/components/shared/page-container";

export default function BookingSuccessPage() {
  return (
    <PageContainer>
      <div className="rounded-xl bg-emerald-50 p-8 text-center">
        <h1 className="text-2xl font-semibold text-emerald-800">Randevunuz başarıyla alındı</h1>
        <p className="mt-2 text-emerald-700">Detayları müşteri panelinizden takip edebilirsiniz.</p>
        <Link href="/musteri-paneli/randevular" className="mt-4 inline-block text-brand-700">Randevularım</Link>
      </div>
    </PageContainer>
  );
}
