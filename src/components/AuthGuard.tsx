"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { ClinicalProfile } from "@/lib/clinical-navigation";
import {
  clearSession,
  fetchCurrentUser,
  getStoredToken,
  getStoredUser,
  isDoctorRole,
  roleToProfile,
} from "@/services/auth";

interface AuthGuardProps {
  profile: ClinicalProfile;
  children: React.ReactNode;
}

export function AuthGuard({ profile, children }: AuthGuardProps) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let active = true;

    async function verifyAccess() {
      const token = getStoredToken();
      const storedUser = getStoredUser();

      if (!token || !storedUser) {
        clearSession();
        router.replace("/login");
        return;
      }

      try {
        const currentUser = await fetchCurrentUser();
        if (!active) return;

        const allowedProfile = roleToProfile(currentUser.rol);
        if (isDoctorRole(currentUser.rol) && profile !== "doctor") {
          router.replace(`/${allowedProfile}`);
          return;
        }

        setAuthorized(true);
      } catch {
        if (!active) return;
        clearSession();
        router.replace("/login");
      }
    }

    verifyAccess();
    return () => {
      active = false;
    };
  }, [profile, router]);

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="rounded-[14px] border border-line bg-white px-6 py-5 text-sm text-muted">
          Verificando sesión...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
