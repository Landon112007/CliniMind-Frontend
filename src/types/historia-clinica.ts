export type CampoSimple =
  | { clave: string; etiqueta: string; tipo: "texto" | "textarea"; maxLongitud: number; requerido?: boolean }
  | { clave: string; etiqueta: string; tipo: "numero"; decimales: number; minimo: number; maximo: number; requerido?: boolean }
  | { clave: string; etiqueta: string; tipo: "date" | "time" | "datetime-local" | "booleano"; requerido?: boolean };

export type CampoRepetible = {
  clave: string;
  etiqueta: string;
  tipo: "repetible";
  etiquetaAgregar: string;
  campos: CampoSimple[];
};

export interface FormatoHistoria {
  id: string;
  categoria: string;
  nombre: string;
  version: number;
  secciones: { titulo: string; campos: (CampoSimple | CampoRepetible)[] }[];
}

type Valor = string | number | boolean;
type Datos = Record<string, Valor | Record<string, Valor>[]>;

export interface NuevaHistoria {
  paciente_pg_id: number;
  etapa_vida?: string;
  formato: string;
  version_formato: number;
  datos: Datos;
}

export interface Atencion {
  id_atencion: string;
  formato: string;
  version_formato: number;
  datos: Datos;
}

type Expediente = { etapa_vida: string; fecha_apertura: string };

export interface HistoriaGuardada extends Atencion {
  numero_hc: string;
  expediente: Expediente;
}

export interface ConsultaPaciente {
  paciente: {
    paciente_pg_id: number;
    numero_hc: string;
    dni: string;
    nombres: string;
    apellidos: string;
    fecha_nacimiento: string | null;
  };
  expediente: Expediente | null;
  etapas_vida: { id: string; etiqueta: string }[];
  atenciones: ({ tipo: "formato" } & Atencion | { tipo: "anterior"; fecha: string | null })[];
  tiene_mas: boolean;
}
