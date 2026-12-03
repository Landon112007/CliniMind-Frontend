"use client";

import { useState } from "react";
import { useAuthUser } from "@/components/AuthGuard";
import { logout, roleLabel } from "@/services/auth";

export function UserSessionBar() {
  const user = useAuthUser();
  const [cerrando, setCerrando] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setCerrando(true);
    setError("");
    try {
      await logout();
      window.location.replace("/login");
    } catch {
      setError("No se pudo cerrar la sesión. Intenta de nuevo.");
      setCerrando(false);
    }
  }

  if (!user) return <span className="text-[11px] text-[#e4eff0]">Acceso solo para personal autorizado</span>;

  return (
    <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#e4eff0]">
      <span>{user.nombre} · <strong className="font-semibold text-white">{roleLabel(user.rol)}</strong></span>
      <button
        type="button"
        onClick={handleLogout}
        disabled={cerrando}
        className="cursor-pointer rounded border border-white/25 px-2 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-white/15 disabled:opacity-60"
      >
        {cerrando ? "Cerrando…" : "Cerrar sesión"}
      </button>
      {error && <span role="alert">{error}</span>}
    </div>
  );
}
