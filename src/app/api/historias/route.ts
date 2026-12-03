import type { NextRequest } from "next/server";
import { enviarHistoria } from "@/services/historias-proxy";

export function GET() {
  return enviarHistoria("/api/v1/historias/formatos");
}

export function POST(request: NextRequest) {
  return enviarHistoria("/api/v1/historias", request);
}
