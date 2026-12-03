import type { ClinicalProfile } from "@/lib/clinical-navigation";
import { HttpError, request } from "@/services/api";

export interface AuthUsuario {
  id_usuario: number;
  username: string;
  nombre: string;
  rol: string;
}

export function isDoctorRole(rol: string): boolean {
  return ["MEDICO", "DOCTOR"].includes(rol.trim().toUpperCase());
}

export function roleToProfile(rol: string): ClinicalProfile {
  return isDoctorRole(rol) ? "doctor" : "administracion";
}

export function roleLabel(rol: string): string {
  return isDoctorRole(rol) ? "Doctor" : "Administración";
}

export async function login(username: string, password: string): Promise<AuthUsuario> {
  const { data } = await request<AuthUsuario>("/sesion", {
    method: "POST",
    body: JSON.stringify({ username, contrasena: password }),
  }, "/api");
  return data;
}

export async function fetchCurrentUser(signal: AbortSignal): Promise<AuthUsuario> {
  const { data } = await request<AuthUsuario>("/sesion", { cache: "no-store", signal }, "/api");
  return data;
}

export async function logout(): Promise<void> {
  const response = await fetch("/api/sesion", { method: "DELETE" });
  if (!response.ok) throw new HttpError("No se pudo cerrar la sesión.", response.status);
}
