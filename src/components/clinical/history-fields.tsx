import { useId } from "react";
import type { CampoRepetible, CampoSimple } from "@/types/historia-clinica";
import { ActionButton, fieldStyle } from "./ui";

export type FilaHistoria = { id: number; valores: Record<string, string> };

const control = fieldStyle + " font-normal";
const fieldGrid = "grid gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-3";

export function CampoClinico({ campo, value, onChange }: {
  campo: CampoSimple;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const etiqueta = (
    <label htmlFor={id} className="mb-1 block">
      {campo.etiqueta}{campo.requerido && <span aria-hidden="true" className="text-primary"> *</span>}
    </label>
  );

  if (campo.tipo === "textarea") {
    return (
      <div className="text-[13px] font-bold sm:col-span-full">
        {etiqueta}
        <textarea id={id} rows={2} maxLength={campo.maxLongitud} required={campo.requerido} value={value}
          onChange={(event) => onChange(event.target.value)} className={control + " min-h-16 resize-y"} />
      </div>
    );
  }

  return (
    <div className="min-w-0 text-[13px] font-bold">
      {etiqueta}
      {campo.tipo === "booleano" ? (
        <select id={id} value={value} onChange={(event) => onChange(event.target.value)}
          required={campo.requerido} className={control + " h-11"}>
          <option value="">Sin consignar</option>
          <option value="true">Sí</option>
          <option value="false">No</option>
        </select>
      ) : (
        <input
          id={id}
          type={campo.tipo === "numero" ? "number" : campo.tipo === "texto" ? "text" : campo.tipo}
          step={campo.tipo === "numero" ? 10 ** -campo.decimales : undefined}
          min={campo.tipo === "numero" ? campo.minimo : undefined}
          max={campo.tipo === "numero" ? campo.maximo : undefined}
          maxLength={campo.tipo === "texto" ? campo.maxLongitud : undefined}
          required={campo.requerido}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={control + " h-11"}
        />
      )}
    </div>
  );
}

export function CamposRepetibles({ campo, filas, agregar, onChange }: {
  campo: CampoRepetible;
  filas: FilaHistoria[];
  agregar: () => void;
  onChange: (filas: FilaHistoria[]) => void;
}) {
  return (
    <fieldset className="min-w-0 space-y-3 rounded-lg border border-line bg-soft/40 px-3 pb-3 sm:col-span-full sm:px-4">
      <legend className="px-1.5 text-sm font-bold">{campo.etiqueta}</legend>
      {filas.map((fila, index) => (
        <div key={fila.id} role="group" aria-label={`${campo.etiqueta} — fila ${index + 1}`}
          className="rounded-md border border-line bg-white p-3">
          <div className={fieldGrid}>
            {campo.campos.map((item) => (
              <CampoClinico key={item.clave} campo={item} value={fila.valores[item.clave] ?? ""}
                onChange={(valor) => onChange(filas.map((current) => current.id === fila.id
                  ? { ...current, valores: { ...current.valores, [item.clave]: valor } }
                  : current))} />
            ))}
          </div>
          <button type="button" className="mt-3 text-xs font-semibold text-allergy hover:underline"
            aria-label={`Quitar fila ${index + 1} de ${campo.etiqueta}`}
            onClick={() => onChange(filas.filter((current) => current.id !== fila.id))}>Quitar fila</button>
        </div>
      ))}
      <ActionButton type="button" variant="secondary" onClick={agregar} disabled={filas.length >= 100}>
        + {campo.etiquetaAgregar}
      </ActionButton>
    </fieldset>
  );
}
