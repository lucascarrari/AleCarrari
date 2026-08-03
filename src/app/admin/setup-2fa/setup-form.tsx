"use client";

import { useActionState } from "react";
import { confirmTwoFactorSetupAction, type SetupTwoFactorState } from "@/app/admin/setup-2fa/actions";

const initialState: SetupTwoFactorState = {};

export function SetupTwoFactorForm() {
  const [state, formAction, pending] = useActionState(confirmTwoFactorSetupAction, initialState);

  if (state.recoveryCodes) {
    return (
      <div className="mt-8 rounded-md border border-border bg-brand-ivory p-5">
        <h2 className="font-display text-2xl font-semibold text-brand-ink">Códigos de recuperação</h2>
        <p className="mt-2 text-sm leading-6 text-brand-cocoa">
          Guarde estes códigos em um local seguro. Eles serão exibidos apenas agora.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {state.recoveryCodes.map((code) => (
            <li key={code} className="rounded-md border border-border bg-white px-3 py-2 font-mono text-sm">
              {code}
            </li>
          ))}
        </ul>
        <a
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-brand-ink px-5 text-sm font-semibold text-white"
          href="/admin"
        >
          Ir para o painel
        </a>
      </div>
    );
  }

  return (
    <form action={formAction} className="mt-8 grid gap-5">
      <label className="grid gap-2 text-sm font-medium text-brand-ink">
        Código do aplicativo
        <input
          className="min-h-12 rounded-md border border-border bg-white px-4 text-center font-mono text-xl tracking-[0.2em]"
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]{6}"
          required
        />
      </label>
      {state.error ? <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{state.error}</p> : null}
      <button
        className="min-h-12 rounded-md bg-brand-ink px-5 text-sm font-semibold text-white transition hover:bg-brand-cocoa disabled:cursor-not-allowed disabled:opacity-60"
        disabled={pending}
      >
        {pending ? "Confirmando..." : "Ativar 2FA"}
      </button>
    </form>
  );
}
