"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { examplePatient, newPatientExample, type Patient } from "@/lib/clinical-demo";
import { clinicalHref, type ClinicalProfile } from "@/lib/clinical-navigation";
import { ActionLink, actionRow, DemoAction, Field, fieldStack, fieldStyle, formWidth, Note, PageIntro, Panel, PanelTitle, Table, twoColumns } from "./ui";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { pacienteSchema, type PacienteForm } from "@/validation/pacientesSchema";

type PacienteReal = {
  id_paciente: number;
  numero_hc: string;
  dni: string;
  nombres: string;
  apellidos: string;
  actualizado_en?: string;
};

export function PatientsPage({ profile }: { profile: ClinicalProfile }) {
  const [pacientes, setPacientes] = useState<PacienteReal[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);

  async function cargar() {
    setCargando(true);
    try {
      const res = await fetch("http://localhost:3001/api/v1/pacientes", {
        headers: { Authorization: "Bearer dev-1-ADMIN" },
      });
      const json = await res.json();
      const raw = json?.data ?? json;
      const lista = Array.isArray(raw) ? raw : raw?.items ?? raw?.pacientes ?? [];
      setPacientes(Array.isArray(lista) ? lista : [lista]);
    } catch (e) {
      console.error(e);
    }
    setCargando(false);
  }

  useEffect(() => { cargar(); }, []);

  const filtrados = pacientes.filter((p) => {
    const texto = `${p.nombres} ${p.apellidos} ${p.dni} ${p.numero_hc}`.toLowerCase();
    return texto.includes(busqueda.toLowerCase());
  });

  return (
    <>
      <PageIntro
        label="Pacientes"
        title="Encuentra la historia clínica al instante."
        description="Busca por nombre, DNI o número de historia para revisar su información."
      />
      <div className="max-w-[920px]">
        <div className="mb-[22px] flex max-w-[836px] flex-wrap gap-3">
          <input
            aria-label="Nombre, DNI o número de historia"
            type="search"
            placeholder="Nombre, DNI o N.° de historia"
            className={fieldStyle + " h-11 min-w-0 sm:flex-1"}
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <button type="button" onClick={cargar} className="h-11 rounded-md bg-primary px-5 text-sm font-bold text-white">Buscar</button>
          {profile === "administracion" && (
            <ActionLink href={clinicalHref(profile, "pacientes/registrar")} variant="secondary">Registrar paciente</ActionLink>
          )}
        </div>
        <Table
          label="Historias clínicas de pacientes"
          columns={["N.° historia", "Paciente", "Formato", "Actualización", "Acción"]}
          rows={filtrados.map((patient) => [
            patient.numero_hc,
            <span key="name" className="font-bold">{patient.nombres} {patient.apellidos}</span>,
            <span key="format" className="text-[11px] font-bold text-primary uppercase">DIGITAL</span>,
            <span key="date" className="text-muted">{patient.actualizado_en ? new Date(patient.actualizado_en).toLocaleDateString("es-PE") : "—"}</span>,
            <Link
              key="record"
              href={clinicalHref(profile, "historia-clinica/" + patient.id_paciente)}
              aria-label={"Abrir historia de " + patient.nombres}
              className="rounded-sm font-bold text-primary hover:underline hover:underline-offset-4"
            >
              Abrir historia
            </Link>,
          ])}
        />
        <Note className="mt-5">{cargando ? "Cargando pacientes reales de CliniMind_DB..." : `Conectado a API real - ${filtrados.length} pacientes encontrados.`}</Note>
      </div>
    </>
  );
}

// ---------------- RegisterPatientPage ----------------

export function RegisterPatientPage() {
  const router = useRouter();
  const [pacienteCreado, setPacienteCreado] = useState<any>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<PacienteForm>({
    resolver: zodResolver(pacienteSchema),
    defaultValues: { sexo: "" },
  });

  async function onSubmit(data: PacienteForm) {
    const [dd, mm, yyyy] = data.fecha_nacimiento.split("/");

    const body: any = {
      dni: data.dni,
      nombres: data.nombres,
      apellidos: data.apellidos,
      fecha_nacimiento: `${yyyy}-${mm}-${dd}`,
      sexo: data.sexo === "Masculino" ? "M" : data.sexo === "Femenino" ? "F" : null,
      telefono: data.telefono,
      direccion: data.direccion,
      grupo_sanguineo: null,
      factor_rh: null,
    };

    console.log("DATA DEL FORM:", data);
    console.log("BODY QUE MANDO:", body);

    const res = await fetch("http://localhost:3001/api/v1/pacientes", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer dev-1-ADMIN" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      console.log("ERROR API:", err);
      alert("Error: " + JSON.stringify(err));
      return;
    }

    const creado = await res.json();
    const pacienteReal = creado.data ?? creado;
    sessionStorage.setItem("pacienteConfirmacion", JSON.stringify(pacienteReal));
    setPacienteCreado(pacienteReal);
  }

  if (pacienteCreado) {
    return <ConfirmationPage profile="administracion" patient={pacienteCreado} />;
  }

  return (
    <>
      <PageIntro label="Registro" title="Registrar nuevo paciente" description="Completa los datos principales para crear su registro." />
      <form onSubmit={handleSubmit(onSubmit)} className={formWidth}>
        <div className={twoColumns + " items-start"}>
          <Panel>
            <PanelTitle>Información personal</PanelTitle>
            <div className={fieldStack}>
              <Field label="Nombres" placeholder="Nombres del paciente" {...register("nombres")} error={errors.nombres?.message} />
              <Field label="Apellidos" placeholder="Apellidos del paciente" {...register("apellidos")} error={errors.apellidos?.message} />
              <Field label="DNI" placeholder="8 dígitos" inputMode="numeric" maxLength={8} {...register("dni")} error={errors.dni?.message} />
              <Field
                label="Fecha de nacimiento"
                placeholder="DD / MM / AAAA"
                inputMode="numeric"
                maxLength={10}
                {...register("fecha_nacimiento")}
                onChange={(e: any) => {
                  let v = e.target.value.replace(/\D/g, "").slice(0, 8);
                  if (v.length >= 5) v = v.slice(0, 2) + "/" + v.slice(2, 4) + "/" + v.slice(4);
                  else if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
                  e.target.value = v;
                  register("fecha_nacimiento").onChange(e);
                }}
                error={errors.fecha_nacimiento?.message}
              />
            </div>
          </Panel>
          <Panel>
            <PanelTitle>Información de contacto</PanelTitle>
            <div className={fieldStack}>
              <Field label="Sexo" options={["Femenino", "Masculino", "No consignado"]}  {...register("sexo")} error={errors.sexo?.message} />
              <Field label="Teléfono" placeholder="Número de contacto" type="tel" {...register("telefono")} error={errors.telefono?.message} />
              <Field label="Dirección" placeholder="Dirección de residencia" {...register("direccion")} error={errors.direccion?.message} />
              <Note>El número de historia se asignará al registrar.</Note>
            </div>
          </Panel>
        </div>
        <div className={"mt-[22px] " + actionRow}>
          <button type="submit" disabled={isSubmitting} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-primary bg-primary px-4 py-2 text-[13px] font-bold text-white">
            {isSubmitting ? "Guardando..." : "Guardar paciente"}
          </button>
          <ActionLink href="/administracion/pacientes" variant="secondary">Cancelar</ActionLink>
        </div>
      </form>
    </>
  );
}

// ---------------- ConfirmationPage ----------------

export function ConfirmationPage({ profile, patient = examplePatient }: { profile: ClinicalProfile; patient?: any }) {
  const isDoctor = profile === "doctor";
  const [pacienteGuardado, setPacienteGuardado] = useState<any>(null);

  useEffect(() => {
    const guardado = sessionStorage.getItem("pacienteConfirmacion");
    if (guardado) setPacienteGuardado(JSON.parse(guardado));
  }, []);

  const pacienteAMostrar = patient && patient !== examplePatient ? patient : pacienteGuardado ?? patient;
  const idHistoria = pacienteAMostrar.id_paciente ?? pacienteAMostrar.id;

  return (
    <>
      <PageIntro
        label="Confirmación"
        title={isDoctor ? "Atención guardada correctamente" : "Historia guardada correctamente"}
        description={isDoctor ? "Ejemplo de confirmación tras registrar una atención." : "Ejemplo de confirmación tras registrar un paciente o su historia clínica."}
      />
      <Panel className="max-w-[650px]">
        <h2 className="mb-3 flex items-center gap-3 text-2xl font-bold text-primary">
          <span aria-hidden="true">✓</span> Operación realizada
        </h2>
        <p className="mb-3 text-sm text-muted">Se registró correctamente al paciente {pacienteAMostrar.nombres} {pacienteAMostrar.apellidos}.</p>
        {!isDoctor && <p className="mb-4 text-sm font-bold">N.° de historia: {pacienteAMostrar.numero_hc}</p>}
        <div className={actionRow}>
          <ActionLink href={clinicalHref(profile, "pacientes")}>Ver pacientes</ActionLink>
          <ActionLink href={clinicalHref(profile, "historia-clinica/" + idHistoria)} variant="secondary">
            Abrir historia clínica
          </ActionLink>
        </div>
      </Panel>
      <Note className="mt-5">Prototipo visual · Los datos ingresados no se guardan.</Note>
    </>
  );
}