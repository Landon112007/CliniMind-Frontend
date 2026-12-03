import type { NextRequest } from "next/server";
import { enviarHistoria } from "@/services/historias-proxy";

export function POST(request: NextRequest) {
  return enviarHistoria("/api/v1/historias/paciente", request);
}
