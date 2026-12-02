import type { ClinicalProfile } from "@/lib/clinical-navigation";
import { api } from "@/services/api";

export interface AuthUsuario {
  id_usuario: number;
  id_rol: number;
  id_especialidad: number | null;
  dni: string;
  nombres: string;
  apellidos: string;
  colegiatura: string | null;
  username: string;
  rol: string;
  activo: boolean;
}

export interface LoginResponse {
  token: string;
  usuario: AuthUsuario;
}

const TOKEN_KEY = "clinimind_token";
const USER_KEY = "clinimind_user";

export function isDoctorRole(rol: string): boolean {
  const upper = rol.trim().toUpperCase();
  return upper === "MEDICO" || upper === "DOCTOR";
}

export function roleToProfile(rol: string): ClinicalProfile {
  return isDoctorRole(rol) ? "doctor" : "administracion";
}

export function roleLabel(rol: string): string {
  return isDoctorRole(rol) ? "Doctor" : "Administración";
}

export function saveSession(session: LoginResponse): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, session.token);
  localStorage.setItem(USER_KEY, JSON.stringify(session.usuario));
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): AuthUsuario | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUsuario;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>("/v1/auth/login", {
    username,
    password,
  });
  saveSession(response.data);
  return response.data;
}

export async function fetchCurrentUser(): Promise<AuthUsuario> {
  const response = await api.get<AuthUsuario>("/v1/auth/me");
  if (typeof window !== "undefined") {
    localStorage.setItem(USER_KEY, JSON.stringify(response.data));
  }
  return response.data;
}
