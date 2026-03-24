import { ReactNode } from "react";
import { DashboardSidebar } from "@/components/dashboard/sidebar";

const links = [
  ["/isletme-paneli/dashboard", "Dashboard"],
  ["/isletme-paneli/takvim", "Takvim"],
  ["/isletme-paneli/hizmetler", "Hizmetler"],
  ["/isletme-paneli/personel", "Personel"],
  ["/isletme-paneli/musteriler", "Müşteriler"],
  ["/isletme-paneli/yorumlar", "Yorumlar"],
  ["/isletme-paneli/kuponlar", "Kuponlar"],
  ["/isletme-paneli/raporlar", "Raporlar"],
  ["/isletme-paneli/ayarlar", "Ayarlar"],
  ["/isletme-paneli/abonelik", "Abonelik"],
  ["/isletme-paneli/onboarding", "Onboarding"]
].map(([href, label]) => ({ href, label }));

export default function BusinessLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen md:flex"><DashboardSidebar title="İşletme Paneli" links={links} /><main className="flex-1 p-4">{children}</main></div>;
}
