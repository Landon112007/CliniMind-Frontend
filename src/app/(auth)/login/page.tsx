import type { Metadata } from "next";
import { HospitalBrand } from "@/components/Navbar";
import { LoginForm } from "@/components/clinical/login-form";

export const metadata: Metadata = {
  title: "Iniciar sesión | CliniMind",
  description: "Acceso del personal al sistema de historias clínicas.",
};

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col justify-center gap-5 px-4 py-16 sm:px-6">
      <HospitalBrand href="/" />
      <section className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight">Iniciar sesión</h1>
        <p className="mt-2 text-sm text-muted">Accede a las historias clínicas con tu cuenta del personal.</p>
        <LoginForm />
      </section>
    </main>
  );
}
