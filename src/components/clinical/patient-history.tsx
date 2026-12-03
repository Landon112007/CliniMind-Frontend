import type { Atencion, ConsultaPaciente, FormatoHistoria } from "@/types/historia-clinica";
import { ActionButton, actionRow, Note, Panel, PanelTitle } from "./ui";

function mostrarFecha(fecha: string) {
  const date = new Date(fecha.slice(0, 10) + "T00:00:00Z");
  if (!Number.isFinite(date.getTime())) return fecha;
  return new Intl.DateTimeFormat("es-PE", { timeZone: "UTC", dateStyle: "medium" }).format(date);
}

function mostrarApertura(fecha: string) {
  const date = new Date(fecha);
  if (!Number.isFinite(date.getTime())) return fecha;
  return new Intl.DateTimeFormat("es-PE", { timeZone: "America/Lima", dateStyle: "medium" }).format(date);
}

export function PacienteSeleccionado({ consulta, ocupado, cambiar }: {
  consulta: ConsultaPaciente;
  ocupado: boolean;
  cambiar: () => void;
}) {
  const { paciente, expediente, etapas_vida } = consulta;
  const etapa = etapas_vida.find(({ id }) => id === expediente?.etapa_vida)?.etiqueta ?? expediente?.etapa_vida;

  return (
    <Panel className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <PanelTitle>{paciente.nombres} {paciente.apellidos}</PanelTitle>
        <p className="text-sm">HC <strong>{paciente.numero_hc}</strong> · DNI {paciente.dni}</p>
        {expediente && <Note className="mt-2">{etapa} · Apertura {mostrarApertura(expediente.fecha_apertura)}</Note>}
        {!expediente && <Note className="mt-2">El expediente se abrirá al registrar la primera atención.</Note>}
      </div>
      <ActionButton type="button" variant="secondary" onClick={cambiar} disabled={ocupado}>Cambiar paciente</ActionButton>
    </Panel>
  );
}

function mostrarValor(valor: string | number | boolean) {
  return typeof valor === "boolean" ? (valor ? "Sí" : "No") : valor;
}

function DetalleAtencion({ atencion, formato }: { atencion: Atencion; formato?: FormatoHistoria }) {
  const fecha = atencion.datos.fecha_atencion;
  const campos = formato?.secciones.flatMap((seccion) => seccion.campos) ?? [];

  return (
    <details className="rounded-lg border border-line">
      <summary className="cursor-pointer px-4 py-3 text-sm font-bold">
        {formato?.nombre ?? atencion.formato}
        {typeof fecha === "string" && <span className="ml-2 font-normal text-muted">{mostrarFecha(fecha)}</span>}
      </summary>
      <dl className="space-y-3 border-t border-line px-4 py-3 text-sm">
        {campos.map((campo) => {
          const valor = atencion.datos[campo.clave];
          if (valor === undefined) return null;
          return (
            <div key={campo.clave}>
              <dt className="font-semibold">{campo.etiqueta}</dt>
              <dd className="whitespace-pre-wrap break-words text-muted">
                {campo.tipo === "repetible" && Array.isArray(valor) ? (
                  <ul className="list-disc pl-5">
                    {valor.map((fila, index) => (
                      <li key={index}>
                        {campo.campos.flatMap((item) => {
                          const dato = fila[item.clave];
                          return dato === undefined ? [] : [`${item.etiqueta} ${mostrarValor(dato)}`];
                        }).join(" · ")}
                      </li>
                    ))}
                  </ul>
                ) : !Array.isArray(valor) ? mostrarValor(valor) : null}
              </dd>
            </div>
          );
        })}
      </dl>
    </details>
  );
}

export function AtencionesPaciente({ consulta, formatos, pagina, ocupado, cambiarPagina }: {
  consulta: ConsultaPaciente;
  formatos: FormatoHistoria[];
  pagina: number;
  ocupado: boolean;
  cambiarPagina: (pagina: number) => void;
}) {
  return (
    <Panel>
      <PanelTitle>Atenciones del paciente</PanelTitle>
      {consulta.atenciones.length === 0 && <Note>Aún no hay atenciones registradas.</Note>}
      <div className="space-y-2">
        {consulta.atenciones.map((atencion, index) => atencion.tipo === "formato" ? (
          <DetalleAtencion key={atencion.id_atencion} atencion={atencion}
            formato={formatos.find(({ id, version }) => id === atencion.formato && version === atencion.version_formato)} />
        ) : (
          <p key={index} className="rounded-lg border border-line px-4 py-3 text-sm">
            Atención anterior{atencion.fecha && ` · ${mostrarFecha(atencion.fecha)}`}
          </p>
        ))}
      </div>
      {(pagina > 1 || consulta.tiene_mas) && (
        <div className={actionRow + " mt-4"}>
          <ActionButton type="button" variant="secondary" disabled={ocupado || pagina === 1}
            onClick={() => cambiarPagina(pagina - 1)}>Anteriores</ActionButton>
          <Note>Página {pagina}</Note>
          <ActionButton type="button" variant="secondary" disabled={ocupado || !consulta.tiene_mas}
            onClick={() => cambiarPagina(pagina + 1)}>Siguientes</ActionButton>
        </div>
      )}
    </Panel>
  );
}
