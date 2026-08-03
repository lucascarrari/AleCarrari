import Image from "next/image";
import Link from "next/link";
import type { AdminUser } from "@prisma/client";
import type { AdminNavItem } from "@/lib/admin/navigation";

type AdminSidebarProps = {
  admin: AdminUser;
  currentPath: string;
  navItems: AdminNavItem[];
};

export function AdminSidebar({ admin, currentPath, navItems }: AdminSidebarProps) {
  return (
    <aside className="border-b border-brand-gold/20 bg-brand-forest text-brand-ivory lg:min-h-screen lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between gap-4 px-5 py-5 lg:block lg:px-6">
        <Link href="/admin" className="flex items-center gap-3">
          <Image
            src="/assets/ale-carrari/brand/monogram-ac.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-full border border-brand-gold/40 object-cover"
          />
          <span className="font-display text-2xl font-semibold text-brand-gold">Ale Carrari</span>
        </Link>
        <div className="rounded-md border border-brand-gold/35 px-3 py-2 text-right lg:mt-6 lg:text-left">
          <p className="max-w-[170px] truncate text-sm font-semibold text-brand-ivory">{admin.name}</p>
          <p className="text-xs uppercase tracking-[0.18em] text-brand-gold">{admin.role}</p>
        </div>
      </div>

      <nav className="flex gap-2 overflow-x-auto px-5 pb-5 lg:grid lg:px-4">
        {navItems.map((item) => {
          const active = item.href === "/admin" ? currentPath === item.href : currentPath.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-md px-3 text-sm font-semibold transition lg:w-full ${
                active
                  ? "bg-brand-gold text-brand-forest"
                  : "text-brand-sand hover:bg-white/10 hover:text-brand-gold"
              }`}
            >
              <span>{item.label}</span>
              {item.soon ? <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase">Em breve</span> : null}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
