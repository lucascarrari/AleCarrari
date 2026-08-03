"use client";

import { useFormStatus } from "react-dom";

export function ConfirmSubmitButton({
  children,
  message,
  variant = "danger"
}: {
  children: React.ReactNode;
  message: string;
  variant?: "danger" | "secondary";
}) {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      onClick={(event) => {
        if (!window.confirm(message)) {
          event.preventDefault();
        }
      }}
      className={`inline-flex min-h-10 items-center justify-center rounded-md px-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
        variant === "danger"
          ? "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
          : "border border-border bg-white text-brand-forest hover:border-brand-gold"
      }`}
    >
      {pending ? "Processando..." : children}
    </button>
  );
}
