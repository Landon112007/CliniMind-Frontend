"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ClinicalProfile } from "@/lib/clinical-navigation";

const estilo = "inline-flex min-h-9 items-center rounded-sm font-semibold text-primary hover:underline hover:underline-offset-4";

export function SessionLink({ profile }: { profile: ClinicalProfile }) {
  const [activa, setActiva] = useState(false);
  const [cerrando, setCerrando] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/sesion", { cache: "no-store", signal: controller.signal }).then((response) => {
      if (!controller.signal.aborted) setActiva(response.ok);
    }).catch(() => {});
    return () => controller.abort();
  }, []);

  async function cerrar() {
    setCerrando(true);
    setError(false);
    try {
      const response = await fetch("/api/sesion", { method: "DELETE" });
      if (!response.ok) throw new Error("No se pudo cerrar la sesión.");
      window.location.replace(`/login?perfil=${profile}`);
    } catch {
      setError(true);
      setCerrando(false);
    }
  }

  if (!activa) return <Link className={estilo} href={`/login?perfil=${profile}`}>Iniciar sesión</Link>;

  return (
    <>
      <button className={estilo} type="button" onClick={cerrar} disabled={cerrando}>
        {cerrando ? "Cerrando…" : "Cerrar sesión"}
      </button>
      {error && <span role="alert" className="ml-2 text-allergy">Intenta cerrar sesión de nuevo.</span>}
    </>
  );
}
