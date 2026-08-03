"use client";

import { useActionState } from "react";
import { verifyTwoFactorAction, type VerifyTwoFactorState } from "@/app/admin/verify-2fa/actions";

const initialState: VerifyTwoFactorState = {};

export function VerifyTwoFactorForm() {
  const [state, formAction, pending] = useActionState(verifyTwoFactorAction, initialState);

  return (
    <form action={formAction} className="mt-8 grid gap-5">
      <label className="grid gap-2 text-sm font-medium text-brand-ink">
        Código TOTP ou código de recuperação
        <input
          className="min-h-12 rounded-md border border-border bg-white px-4 text-center font-mono text-lg tracking-[0.16em]"
          name="code"
          autoComplete="one-time-code"
          required
        />
      </label>
      {state.error ? <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{state.error}</p> : null}
      <button
        className="min-h-12 rounded-md bg-brand-ink px-5 text-sm font-semibold text-white transition hover:bg-brand-cocoa disabled:cursor-not-allowed disabled:opacity-60"
        disabled={pending}
      >
        {pending ? "Verificando..." : "Continuar"}
      </button>
    </form>
  );
}
