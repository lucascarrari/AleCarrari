import { LoginForm } from "@/app/admin/login/login-form";

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-ivory px-6 py-12">
      <section className="w-full max-w-md rounded-md border border-border bg-white p-8 shadow-soft">
        <p className="text-sm uppercase tracking-[0.22em] text-brand-caramel">Ale Carrari</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-brand-ink">Acesso administrativo</h1>
        <p className="mt-3 text-sm leading-6 text-brand-cocoa">
          Entre com sua conta de proprietário ou administrador para continuar.
        </p>
        <LoginForm />
      </section>
    </main>
  );
}
