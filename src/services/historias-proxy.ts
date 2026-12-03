import type { NextRequest } from "next/server";

const loopback = /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i;
export const cookieSesion = "clinimind_sesion";

export function mismoOrigen(request: NextRequest) {
  const host = request.headers.get("host");
  const origin = request.headers.get("origin");
  return Boolean(host && (origin === `http://${host}` || origin === `https://${host}`));
}

export function cookieSegura(request: NextRequest) {
  return request.headers.get("origin")?.startsWith("https://") ||
    !loopback.test(request.headers.get("host") ?? "");
}

function autorizacion(request: NextRequest) {
  const bearer = request.headers.get("authorization");
  if (bearer) return bearer;

  const origenPermitido = request.method === "GET" || mismoOrigen(request);
  if (!origenPermitido) return undefined;

  const sesion = request.cookies.get(cookieSesion)?.value;
  if (sesion) return `Bearer ${sesion}`;

  const tokenDemo = process.env.HISTORIAS_DEMO_TOKEN;
  const host = request.headers.get("host");
  if (tokenDemo && host && loopback.test(host) && mismoOrigen(request)) {
    return `Bearer ${tokenDemo}`;
  }
}

export async function enviarHistoria(path: string, request?: NextRequest) {
  const base = process.env.CLINIMIND_BACKEND_URL || "http://127.0.0.1:3001";
  const headers = new Headers({ "Content-Type": "application/json" });
  const bearer = request && autorizacion(request);
  const clave = request?.headers.get("idempotency-key");
  if (bearer) headers.set("Authorization", bearer);
  if (clave) headers.set("Idempotency-Key", clave);

  try {
    const response = await fetch(new URL(path, base), {
      method: request?.method ?? "GET",
      headers,
      body: request?.method === "POST" ? await request.text() : undefined,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });
    return new Response(response.body, {
      status: response.status,
      headers: {
        "Content-Type": response.headers.get("content-type") || "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return Response.json(
      { message: "El servicio de historias clínicas no respondió. Intenta de nuevo." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
