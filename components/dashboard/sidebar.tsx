import Link from "next/link";

export function DashboardSidebar({ links, title }: { links: { href: string; label: string }[]; title: string }) {
  return (
    <aside className="w-full border-b bg-white p-4 md:w-64 md:border-b-0 md:border-r">
      <p className="mb-3 font-semibold">{title}</p>
      <nav className="grid gap-1 text-sm">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="rounded px-2 py-2 hover:bg-slate-100">{link.label}</Link>
        ))}
      </nav>
    </aside>
  );
}
