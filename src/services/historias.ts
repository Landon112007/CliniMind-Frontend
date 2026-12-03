import { request } from "@/services/api";
import type { ConsultaPaciente, FormatoHistoria, HistoriaGuardada, NuevaHistoria } from "@/types/historia-clinica";

export const historias = {
  formatos(signal: AbortSignal) {
    return request<FormatoHistoria[]>("/historias", { method: "GET", signal }, "/api");
  },

  paciente(busqueda: { referencia: string } | { paciente_pg_id: number; page: number }) {
    return request<ConsultaPaciente>("/historias/paciente", {
      method: "POST", body: JSON.stringify(busqueda),
    }, "/api");
  },

  guardar(historia: NuevaHistoria, claveSolicitud: string) {
    return request<HistoriaGuardada>("/historias", {
      method: "POST",
      headers: { "Idempotency-Key": claveSolicitud },
      body: JSON.stringify(historia),
    }, "/api");
  },
};
