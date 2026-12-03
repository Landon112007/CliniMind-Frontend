"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { clinicalHref, type ClinicalProfile } from "@/lib/clinical-navigation";
import { HttpError } from "@/services/api";
import { historias } from "@/services/historias";
import type { CampoSimple, ConsultaPaciente, FormatoHistoria, HistoriaGuardada, NuevaHistoria } from "@/types/historia-clinica";
import { AtencionesPaciente, PacienteSeleccionado } from "./patient-history";
import { CampoClinico, CamposRepetibles, type FilaHistoria } from "./history-fields";
import { ActionButton, ActionLink, actionRow, fieldStyle, formWidth, Note, PageIntro, Panel } from "./ui";

type Borrador = Record<string, string | FilaHistoria[]>;
type EstadoCatalogo = { formatos: FormatoHistoria[] } | { error: string };

function valorSimple(campo: CampoSimple, raw: string) {
  if (campo.tipo === "numero") return Number(raw);
  if (campo.tipo === "booleano") return raw === "true";
  return raw;
}

function serializar(formato: FormatoHistoria, borrador: Borrador): Pick<NuevaHistoria, "formato" | "version_formato" | "datos"> {
  const datos: NuevaHistoria["datos"] = {};
  for (const { campos } of formato.secciones) {
    for (const campo of campos) {
      const valor = borrador[campo.clave];
      if (campo.tipo === "repetible" && Array.isArray(valor) && valor.length > 0) {
        datos[campo.clave] = valor.map(({ valores }) => Object.fromEntries(campo.campos.flatMap((item) => {
          const raw = valores[item.clave]?.trim();
          return raw ? [[item.clave, valorSimple(item, raw)]] : [];
        })));
      } else if (campo.tipo !== "repetible" && typeof valor === "string" && valor.trim()) {
        datos[campo.clave] = valorSimple(campo, valor.trim());
      }
    }
  }
  return { formato: formato.id, version_formato: formato.version, datos };
}

export function CreateHistoryPage({ profile }: { profile: ClinicalProfile }) {
  const router = useRouter();
  const [intentoCatalogo, setIntentoCatalogo] = useState(0);
  const [catalogo, setCatalogo] = useState<EstadoCatalogo | null>(null);
  const [categoria, setCategoria] = useState("");
  const [seleccion, setSeleccion] = useState("");
  const [borradores, setBorradores] = useState<Record<string, Borrador>>({});
  const [referencia, setReferencia] = useState("");
  const [consulta, setConsulta] = useState<ConsultaPaciente | null>(null);
  const [pagina, setPagina] = useState(1);
  const [etapa, setEtapa] = useState("");
  const [buscando, setBuscando] = useState(false);
  const [errorBusqueda, setErrorBusqueda] = useState("");

  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [guardada, setGuardada] = useState<HistoriaGuardada | null>(null);
  const referenciaId = useId();
  const etapaId = useId();
  const categoriaId = useId();
  const formatoId = useId();
  const filaId = useRef(0);
  const solicitud = useRef<{ contenido: string; id: string } | null>(null);
  const enCurso = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    historias.formatos(controller.signal).then(({ data }) => {
      if (!controller.signal.aborted) setCatalogo({ formatos: data });
    }).catch((error: unknown) => {
      if (!controller.signal.aborted) {
        setCatalogo({ error: error instanceof Error ? error.message : "No se pudieron cargar los formatos." });
      }
    });
    return () => controller.abort();
  }, [intentoCatalogo]);

  const formatos = catalogo && "formatos" in catalogo ? catalogo.formatos : [];
  const categorias = [...new Set(formatos.map((item) => item.categoria))];
  const opciones = formatos.filter((item) => item.categoria === categoria);
  const formato = opciones.find((item) => item.id === seleccion);
  const borrador = borradores[seleccion] ?? {};
  const volver = clinicalHref(profile, "pacientes");

  async function buscar(nuevaPagina: number, pacienteId?: number) {
    setBuscando(true);
    setErrorBusqueda("");
    try {
      const { data } = await historias.paciente(pacienteId === undefined
        ? { referencia: referencia.trim() }
        : { paciente_pg_id: pacienteId, page: nuevaPagina });
      setConsulta(data);
      setPagina(nuevaPagina);
    } catch (error) {
      if (error instanceof HttpError && error.status === 401) {
        router.push("/login?perfil=" + profile);
        return;
      }
      setErrorBusqueda(error instanceof Error ? error.message : "No se pudo consultar al paciente.");
    } finally {
      setBuscando(false);
    }
  }

  function reiniciarPaciente() {
    setConsulta(null);
    setReferencia("");
    setPagina(1);
    setEtapa("");
    setCategoria("");
    setSeleccion("");
    setBorradores({});
    setGuardada(null);
    setError("");
    setErrorBusqueda("");
    solicitud.current = null;
  }

  function editar(clave: string, valor: Borrador[string]) {
    setBorradores((previous) => ({
      ...previous,
      [seleccion]: { ...previous[seleccion], [clave]: valor },
    }));
  }

  async function guardar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!consulta || !formato || enCurso.current) return;
    enCurso.current = true;
    setGuardando(true);
    setError("");
    try {
      const payload: NuevaHistoria = {
        ...serializar(formato, borrador),
        paciente_pg_id: consulta.paciente.paciente_pg_id,
        etapa_vida: consulta.expediente ? undefined : etapa,
      };
      const contenido = JSON.stringify(payload);
      if (solicitud.current?.contenido !== contenido) {
        solicitud.current = { contenido, id: crypto.randomUUID() };
      }
      const { data } = await historias.guardar(payload, solicitud.current.id);
      setBorradores((previous) => ({ ...previous, [seleccion]: {} }));
      setGuardada(data);
      const guardadaEnLista: ConsultaPaciente["atenciones"][number] = { ...data, tipo: "formato" };
      setConsulta({
        ...consulta,
        expediente: data.expediente,
        atenciones: pagina === 1
          ? [
            guardadaEnLista,
            ...consulta.atenciones.filter((item) => item.tipo !== "formato" || item.id_atencion !== data.id_atencion),
          ].slice(0, 10)
          : consulta.atenciones,
      });
      await buscar(1, consulta.paciente.paciente_pg_id);
      solicitud.current = null;
    } catch (error) {
      setError(error instanceof Error ? error.message : "No se pudo guardar la historia clínica.");
    } finally {
      enCurso.current = false;
      setGuardando(false);
    }
  }

  return (
    <>
      <PageIntro label="Expediente clínico" title="Historia clínica"
        description="Busca al paciente para consultar su expediente o registrar una atención." />
      <div className={formWidth + " space-y-5"}>
        {consulta ? (
          <>
            <PacienteSeleccionado consulta={consulta} ocupado={guardando || buscando} cambiar={reiniciarPaciente} />
            <AtencionesPaciente consulta={consulta} formatos={formatos} pagina={pagina} ocupado={guardando || buscando}
              cambiarPagina={(nuevaPagina) => void buscar(nuevaPagina, consulta.paciente.paciente_pg_id)} />
          </>
        ) : (
          <Panel>
            <form className="max-w-xl" onSubmit={(event) => {
              event.preventDefault();
              if (!buscando && referencia.trim()) void buscar(1);
            }}>
              <label htmlFor={referenciaId} className="mb-1.5 block text-sm font-bold">DNI o número de historia</label>
              <div className="flex flex-wrap gap-2">
                <input id={referenciaId} value={referencia} onChange={(event) => setReferencia(event.target.value)}
                  className={fieldStyle + " h-11 min-w-0 sm:flex-1"} placeholder="Ej. HC-2026-000001"
                  maxLength={20} disabled={buscando} autoComplete="off" required />
                <ActionButton type="submit" disabled={buscando}>{buscando ? "Buscando…" : "Buscar paciente"}</ActionButton>
              </div>
            </form>
          </Panel>
        )}
        {errorBusqueda && <p role="alert" className="text-sm text-allergy">{errorBusqueda}</p>}
        {consulta && (guardada ? (
          <Panel>
            <div role="status">
              <h2 className="text-xl font-bold text-primary">Atención guardada</h2>
              <p className="mt-2 text-sm">La atención se agregó a la historia <strong>{guardada.numero_hc}</strong>.</p>
            </div>
            <div className={actionRow + " mt-5"}>
              <ActionButton type="button" onClick={() => setGuardada(null)}>Registrar otra atención</ActionButton>
              <ActionLink href={volver} variant="secondary">Volver a pacientes</ActionLink>
            </div>
          </Panel>
        ) : (
          <form onSubmit={guardar} className="space-y-5">
            <fieldset disabled={guardando || buscando} className="min-w-0 space-y-5">
              <Panel>
                {catalogo === null && <p role="status" className="text-sm text-muted">Cargando formatos…</p>}
                {catalogo && "error" in catalogo && (
                  <div className="space-y-3">
                    <p role="alert" className="text-sm text-allergy">{catalogo.error}</p>
                    <ActionButton type="button" variant="secondary" onClick={() => {
                      setCatalogo(null);
                      setIntentoCatalogo((value) => value + 1);
                    }}>Volver a cargar</ActionButton>
                  </div>
                )}
                {formatos.length > 0 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={categoriaId} className="mb-1.5 block text-sm font-bold">Categoría</label>
                      <select id={categoriaId} value={categoria} onChange={(event) => {
                        setCategoria(event.target.value);
                        setSeleccion("");
                        setError("");
                      }} className={fieldStyle + " h-11 font-normal"}>
                        <option value="">Selecciona la especialidad</option>
                        {categorias.map((item) => <option key={item}>{item}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={formatoId} className="mb-1.5 block text-sm font-bold">Formato</label>
                      <select id={formatoId} value={seleccion} disabled={!categoria} onChange={(event) => {
                        setSeleccion(event.target.value);
                        setError("");
                      }} className={fieldStyle + " h-11 font-normal disabled:bg-soft disabled:text-muted"}>
                        <option value="">Selecciona el formato</option>
                        {opciones.map((item) => <option key={item.id} value={item.id}>{item.nombre}</option>)}
                      </select>
                    </div>
                  </div>
                )}
              </Panel>
              {!consulta.expediente && (
                <Panel>
                  <label htmlFor={etapaId} className="mb-1.5 block text-sm font-bold">Etapa de vida al abrir el expediente</label>
                  <select id={etapaId} value={etapa} onChange={(event) => setEtapa(event.target.value)}
                    required className={fieldStyle + " h-11 max-w-sm"}>
                    <option value="">Selecciona una etapa</option>
                    {consulta.etapas_vida.map(({ id, etiqueta }) => <option key={id} value={id}>{etiqueta}</option>)}
                  </select>
                </Panel>
              )}
              {formato && (
                <article className="overflow-hidden rounded-xl border border-line bg-white" aria-label={formato.nombre}>
                  <header className="border-b border-line bg-hospital px-5 py-4 text-white sm:px-6">
                    <h2 className="text-xl font-bold">{formato.nombre}</h2>
                  </header>
                  <div className="px-5 py-3 sm:px-6">
                    <Note>Los campos con * son obligatorios.</Note>
                  </div>
                  {formato.secciones.map((seccion) => (
                    <section key={seccion.titulo} className="border-t border-line">
                      <h3 className="bg-soft px-5 py-2.5 text-sm font-bold sm:px-6">{seccion.titulo}</h3>
                      <div className="grid gap-x-4 gap-y-3 px-5 py-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
                        {seccion.campos.map((campo) => {
                          const valor = borrador[campo.clave];
                          if (campo.tipo === "repetible") {
                            const filas = Array.isArray(valor) ? valor : [];
                            return <CamposRepetibles key={campo.clave} campo={campo} filas={filas}
                              onChange={(value) => editar(campo.clave, value)}
                              agregar={() => editar(campo.clave, [...filas, { id: ++filaId.current, valores: {} }])} />;
                          }
                          return <CampoClinico key={campo.clave} campo={campo} value={typeof valor === "string" ? valor : ""}
                            onChange={(value) => editar(campo.clave, value)} />;
                        })}
                      </div>
                    </section>
                  ))}
                </article>
              )}
            </fieldset>
            {error && <p role="alert" className="rounded-lg border border-allergy/30 bg-white px-4 py-3 text-sm text-allergy">{error}</p>}
            <div className={actionRow}>
              <ActionButton type="submit" disabled={!formato || guardando || buscando}>
                {guardando ? "Guardando…" : "Guardar atención"}
              </ActionButton>
              <ActionLink href={volver} variant="secondary">Cancelar</ActionLink>
            </div>
          </form>
        ))}
      </div>
    </>
  );
}
