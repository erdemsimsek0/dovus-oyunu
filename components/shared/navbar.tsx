import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/anasayfa" className="text-lg font-bold text-brand-700">Randevu360</Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/isletmeler">İşletmeler</Link>
          <Link href="/giris">Giriş</Link>
          <Link href="/kayit"><Button>İşletmeni Ekle</Button></Link>
        </nav>
      </div>
    </header>
  );
}
