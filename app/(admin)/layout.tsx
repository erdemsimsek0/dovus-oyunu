import { ReactNode } from "react";
import { DashboardSidebar } from "@/components/dashboard/sidebar";

const links = [
  { href: "/admin/dashboard", label: "Platform Dashboard" },
  { href: "/admin/isletmeler", label: "İşletmeler" },
  { href: "/admin/abonelikler", label: "Abonelikler" },
  { href: "/admin/destek", label: "Destek Talepleri" },
  { href: "/admin/metrikler", label: "Sistem Metrikleri" }
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen md:flex"><DashboardSidebar title="Süper Admin" links={links} /><main className="flex-1 p-4">{children}</main></div>;
}
