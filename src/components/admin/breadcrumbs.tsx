import Link from "next/link";

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  const allItems = [{ label: "Admin", href: "/admin" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="text-xs font-medium uppercase tracking-[0.16em] text-brand-moss">
      <ol className="flex flex-wrap items-center gap-2">
        {allItems.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {item.href && index < allItems.length - 1 ? (
              <Link href={item.href} className="hover:text-brand-forest">
                {item.label}
              </Link>
            ) : (
              <span>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
