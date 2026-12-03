"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { clinicalHref, type ClinicalProfile } from "@/lib/clinical-navigation";
import { HttpError } from "@/services/api";
import { fetchCurrentUser, isDoctorRole, type AuthUsuario } from "@/services/auth";
import { ActionButton } from "@/components/clinical/ui";

const UsuarioContext = createContext<AuthUsuario | null>(null);

export function useAuthUser() {
  return useContext(UsuarioContext);
}

export function AuthGuard({ profile, children }: { profile: ClinicalProfile; children: ReactNode }) {
  const router = useRouter();
  const [sesion, setSesion] = useState<{ profile: ClinicalProfile; usuario: AuthUsuario } | null>(null);
  const [intento, setIntento] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetchCurrentUser(controller.signal).then((usuario) => {
      if (controller.signal.aborted) return;
      if (isDoctorRole(usuario.rol) && profile !== "doctor") {
        router.replace(clinicalHref("doctor", "historia-clinica"));
        return;
      }
      setSesion({ profile, usuario });
    }).catch((error: unknown) => {
      if (controller.signal.aborted) return;
      if (error instanceof HttpError && error.status === 401) {
        router.replace(`/login?perfil=${profile}`);
      } else {
        setError("No se pudo verificar tu sesión.");
      }
    });
    return () => controller.abort();
  }, [intento, profile, router]);

  if (sesion?.profile === profile && !error) {
    return <UsuarioContext.Provider value={sesion.usuario}>{children}</UsuarioContext.Provider>;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="space-y-3 rounded-[14px] border border-line bg-white px-6 py-5 text-sm text-muted">
        <p role="status">{error || "Verificando sesión…"}</p>
        {error && <ActionButton type="button" onClick={() => {
          setError("");
          setIntento(intento + 1);
        }}>Reintentar</ActionButton>}
      </div>
    </div>
  );
}
