"use client";

import { useFormStatus } from "react-dom";

export function FormSubmitButton({
  children,
  pendingLabel = "Salvando..."
}: {
  children: React.ReactNode;
  pendingLabel?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      className="inline-flex min-h-11 items-center justify-center rounded-md bg-brand-forest px-5 text-sm font-semibold text-brand-gold transition hover:bg-brand-ink disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
