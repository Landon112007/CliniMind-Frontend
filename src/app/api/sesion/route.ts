import { NextResponse, type NextRequest } from "next/server";
import { cookieSegura, cookieSesion, enviarHistoria, mismoOrigen } from "@/services/historias-proxy";

const sinCache = { "Cache-Control": "no-store" };

function errorSesion(message: string, status: number) {
  return NextResponse.json({ message }, { status, headers: sinCache });
}

export async function POST(request: NextRequest) {
  if (!mismoOrigen(request)) return errorSesion("Origen de la solicitud inválido.", 403);
  const response = await enviarHistoria("/api/v1/auth/login", request);
  if (!response.ok) return response;

  const json = await response.json().catch(() => null);
  const { token, usuario, expires_in } = json?.data ?? {};
  if (typeof token !== "string" || !usuario || typeof expires_in !== "number" || expires_in <= 0) {
    return errorSesion("El backend no devolvió una sesión válida.", 502);
  }

  const entrada = NextResponse.json({ data: usuario }, { headers: sinCache });
  entrada.cookies.set(cookieSesion, token, {
    httpOnly: true, sameSite: "lax", secure: cookieSegura(request), maxAge: expires_in, path: "/",
  });
  return entrada;
}

export function GET(request: NextRequest) {
  if (!request.cookies.has(cookieSesion)) return errorSesion("Inicia sesión para continuar.", 401);
  return enviarHistoria("/api/v1/auth/me", request);
}

export function DELETE(request: NextRequest) {
  if (!mismoOrigen(request)) return errorSesion("Origen de la solicitud inválido.", 403);
  const response = new NextResponse(null, { status: 204, headers: sinCache });
  response.cookies.set(cookieSesion, "", {
    httpOnly: true, sameSite: "lax", secure: cookieSegura(request), maxAge: 0, path: "/",
  });
  return response;
}
