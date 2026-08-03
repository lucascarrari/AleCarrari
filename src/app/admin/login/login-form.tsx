"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/app/admin/login/actions";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="mt-8 grid gap-5">
      <label className="grid gap-2 text-sm font-medium text-brand-ink">
        E-mail
        <input
          className="min-h-12 rounded-md border border-border bg-white px-4 text-base"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </label>
      <label className="grid gap-2 text-sm font-medium text-brand-ink">
        Senha
        <input
          className="min-h-12 rounded-md border border-border bg-white px-4 text-base"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </label>
      {state.error ? <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{state.error}</p> : null}
      <button
        className="min-h-12 rounded-md bg-brand-ink px-5 text-sm font-semibold text-white transition hover:bg-brand-cocoa disabled:cursor-not-allowed disabled:opacity-60"
        disabled={pending}
      >
        {pending ? "Verificando..." : "Entrar"}
      </button>
    </form>
  );
}
