"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { clinicalHref, profiles } from "@/lib/clinical-navigation";
import { fetchCurrentUser, isDoctorRole, login, roleToProfile } from "@/services/auth";
import { ActionButton, fieldStyle } from "@/components/clinical/ui";

function destino(rol: string) {
  const seleccionado = new URLSearchParams(window.location.search).get("perfil");
  const perfil = profiles.find((item) => item === seleccionado);
  return clinicalHref(isDoctorRole(rol) ? "doctor" : perfil ?? roleToProfile(rol), "historia-clinica");
}

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchCurrentUser(controller.signal).then((usuario) => {
      if (!controller.signal.aborted) router.replace(destino(usuario.rol));
    }).catch(() => {});
    return () => controller.abort();
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const form = new FormData(event.currentTarget);
    setError("");
    setLoading(true);
    try {
      const usuario = await login(String(form.get("username") ?? ""), String(form.get("password") ?? ""));
      router.replace(destino(usuario.rol));
    } catch (error) {
      setError(error instanceof Error ? error.message : "No se pudo iniciar sesión.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="username" className="mb-1 block text-sm font-bold">Usuario</label>
        <input id="username" name="username" autoComplete="username" required maxLength={50}
          className={fieldStyle + " h-11"} />
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-bold">Contraseña</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required
          className={fieldStyle + " h-11"} />
      </div>
      {error && <p role="alert" className="text-sm text-allergy">{error}</p>}
      <ActionButton type="submit" disabled={loading} className="w-full">
        {loading ? "Ingresando…" : "Iniciar sesión"}
      </ActionButton>
    </form>
  );
}
