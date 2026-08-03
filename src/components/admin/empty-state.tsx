export function EmptyState({
  title,
  description,
  action
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-md border border-dashed border-border bg-white p-10 text-center shadow-soft">
      <h2 className="font-display text-3xl font-semibold text-brand-forest">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-brand-cocoa">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
