export type Role = "patient" | "psychologist" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  psychologistId: string;
  scheduledAt: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  notes?: string;
}

/** Respuesta estándar del backend. */
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

/** Error estándar del backend. */
export interface ApiError {
  message: string;
  statusCode: number;
  details?: Record<string, string[]>;
}
