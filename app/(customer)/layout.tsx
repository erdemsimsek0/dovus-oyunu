import { ReactNode } from "react";
import { DashboardSidebar } from "@/components/dashboard/sidebar";

const links = [
  { href: "/musteri-paneli/randevular", label: "Randevularım" },
  { href: "/musteri-paneli/profil", label: "Profil Ayarları" }
];

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen md:flex"><DashboardSidebar title="Müşteri Paneli" links={links} /><main className="flex-1 p-4">{children}</main></div>;
}
