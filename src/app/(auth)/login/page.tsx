import type { Metadata } from "next";
import { HospitalBrand } from "@/components/Navbar";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Iniciar sesión | CliniMind",
  description: "Acceso al sistema de historias clínicas digitales.",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="bg-hospital text-white">
        <div className="mx-auto flex min-h-9 max-w-[1120px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-8 lg:px-[42px]">
          <p className="text-xs sm:text-[13px]">Sistema de historias clínicas digitales</p>
          <p className="text-[11px] text-[#e4eff0]">Acceso solo para personal autorizado</p>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12 sm:px-6">
        <div className="rounded-[14px] border border-line bg-white p-6 sm:p-8">
          <HospitalBrand href="/login" />

          <h1 className="mt-6 text-2xl font-bold tracking-tight text-foreground">
            Iniciar sesión
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Ingresa tus credenciales asignadas para acceder al sistema.
          </p>

          <LoginForm />

          <p className="mt-6 border-t border-line pt-4 text-xs text-muted">
            Acceso exclusivo para personal autorizado. Las cuentas son habilitadas desde la base de datos del sistema.
          </p>
        </div>
      </main>
    </div>
  );
}
