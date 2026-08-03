export function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
        active ? "bg-emerald-50 text-emerald-800" : "bg-zinc-100 text-zinc-700"
      }`}
    >
      {active ? "Ativo" : "Inativo"}
    </span>
  );
}
