import type { AdminUser } from "@prisma/client";
import { getCurrentSessionCsrfToken } from "@/lib/auth/session";
import { getVisibleAdminNavItems } from "@/lib/admin/navigation";
import { logoutAction } from "@/app/admin/logout/actions";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Breadcrumbs } from "@/components/admin/breadcrumbs";

type AdminShellProps = {
  admin: AdminUser;
  currentPath: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  title: string;
  description?: string;
  children: React.ReactNode;
};

export async function AdminShell({
  admin,
  currentPath,
  breadcrumbs = [],
  title,
  description,
  children
}: AdminShellProps) {
  const csrfToken = await getCurrentSessionCsrfToken();
  const navItems = getVisibleAdminNavItems(admin.role);

  return (
    <main className="min-h-screen bg-brand-ivory text-brand-ink">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <AdminSidebar admin={admin} currentPath={currentPath} navItems={navItems} />
        <section className="min-w-0">
          <header className="sticky top-0 z-30 border-b border-border bg-brand-ivory/95 px-5 py-4 backdrop-blur md:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <Breadcrumbs items={breadcrumbs} />
                <h1 className="mt-2 font-display text-4xl font-semibold leading-tight text-brand-forest">{title}</h1>
                {description ? <p className="mt-1 max-w-3xl text-sm leading-6 text-brand-cocoa">{description}</p> : null}
              </div>
              <form action={logoutAction}>
                <input name="csrfToken" type="hidden" value={csrfToken ?? ""} />
                <button className="min-h-11 rounded-md border border-brand-forest px-4 text-sm font-semibold text-brand-forest transition hover:bg-brand-forest hover:text-brand-gold">
                  Sair
                </button>
              </form>
            </div>
          </header>
          <div className="px-5 py-6 md:px-8">{children}</div>
        </section>
      </div>
    </main>
  );
}
