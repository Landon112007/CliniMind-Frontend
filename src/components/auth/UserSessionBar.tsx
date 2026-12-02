"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { clearSession, getStoredUser, roleLabel, type AuthUsuario } from "@/services/auth";

export function UserSessionBar() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUsuario | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
  }, []);

  function handleLogout() {
    clearSession();
    router.replace("/login");
  }

  return (
    <div className="flex items-center gap-3 text-[11px] text-[#e4eff0]">
      {user ? (
        <span>
          {user.nombres} {user.apellidos} · <strong className="font-semibold text-white">{roleLabel(user.rol)}</strong>
        </span>
      ) : (
        <span>Acceso solo para personal autorizado</span>
      )}
      <button
        type="button"
        onClick={handleLogout}
        className="cursor-pointer rounded border border-white/25 px-2 py-0.5 text-[11px] font-medium text-white transition-colors hover:bg-white/15"
      >
        Cerrar sesión
      </button>
    </div>
  );
}
