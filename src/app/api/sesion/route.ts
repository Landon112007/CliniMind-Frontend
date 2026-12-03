import { NextResponse, type NextRequest } from "next/server";
import type { AuthUsuario } from "@/services/auth";
import { cookieSegura, cookieSesion, enviarHistoria, mismoOrigen } from "@/services/historias-proxy";

const sinCache = { "Cache-Control": "no-store" };

function errorSesion(message: string, status: number) {
  return NextResponse.json({ message }, { status, headers: sinCache });
}

function datosUsuario(value: unknown): AuthUsuario | null {
  if (!value || typeof value !== "object") return null;
  const { id_usuario, username, nombre, nombres, apellidos, rol } = value as Record<string, unknown>;
  if (typeof id_usuario !== "number" || typeof username !== "string" || typeof rol !== "string") return null;

  const nombreCompleto = typeof nombre === "string" ? nombre : [nombres, apellidos]
    .filter((part): part is string => typeof part === "string").join(" ");
  return { id_usuario, username, rol, nombre: nombreCompleto.trim() || username };
}

export async function POST(request: NextRequest) {
  if (!mismoOrigen(request)) return errorSesion("Origen de la solicitud inválido.", 403);
  const response = await enviarHistoria("/api/v1/auth/login", request);
  if (!response.ok) return response;

  const json = await response.json().catch(() => null);
  const { token, usuario, expires_in } = json?.data ?? {};
  const data = datosUsuario(usuario);
  if (typeof token !== "string" || !token || !data) {
    return errorSesion("El backend no devolvió una sesión válida.", 502);
  }

  const entrada = NextResponse.json({ data }, { headers: sinCache });
  entrada.cookies.set(cookieSesion, token, {
    httpOnly: true, sameSite: "lax", secure: cookieSegura(request), path: "/",
    ...(Number.isSafeInteger(expires_in) && expires_in > 0 ? { maxAge: expires_in } : {}),
  });
  return entrada;
}

export async function GET(request: NextRequest) {
  if (!request.cookies.has(cookieSesion)) return errorSesion("Inicia sesión para continuar.", 401);
  const response = await enviarHistoria("/api/v1/auth/me", request);
  if (!response.ok) return response;

  const json = await response.json().catch(() => null);
  const data = datosUsuario(json?.data);
  if (!data) return errorSesion("El backend no devolvió un perfil válido.", 502);
  return NextResponse.json({ data }, { headers: sinCache });
}

export function DELETE(request: NextRequest) {
  if (!mismoOrigen(request)) return errorSesion("Origen de la solicitud inválido.", 403);
  const response = new NextResponse(null, { status: 204, headers: sinCache });
  response.cookies.set(cookieSesion, "", {
    httpOnly: true, sameSite: "lax", secure: cookieSegura(request), maxAge: 0, path: "/",
  });
  return response;
}
