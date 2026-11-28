import Link from "next/link";
import { examplePatient, newPatientExample, patients, type Patient } from "@/lib/clinical-demo";
import { clinicalHref, type ClinicalProfile } from "@/lib/clinical-navigation";
import { ActionLink, actionRow, DemoAction, Field, fieldStack, fieldStyle, formWidth, Note, PageIntro, Panel, PanelTitle, Table, twoColumns } from "./ui";

export function PatientsPage({ profile }: { profile: ClinicalProfile }) {
  return (
    <>
      <PageIntro
        label="Pacientes"
        title="Encuentra la historia clínica al instante."
        description="Busca por nombre, DNI o número de historia para revisar su información."
      />
      <div className="max-w-[920px]">
        <div className="mb-[22px] flex max-w-[836px] flex-wrap gap-3">
          <input aria-label="Nombre, DNI o número de historia" type="search" placeholder="Nombre, DNI o N.° de historia" className={fieldStyle + " h-11 min-w-0 sm:flex-1"} />
          <DemoAction>Buscar</DemoAction>
          {profile === "administracion" && (
            <ActionLink href={clinicalHref(profile, "pacientes/registrar")} variant="secondary">Registrar paciente</ActionLink>
          )}
        </div>
        <Table
          label="Historias clínicas de pacientes"
          columns={["N.° historia", "Paciente", "Formato", "Actualización", "Acción"]}
          rows={patients.map((patient) => [
            patient.id,
            <span key="name" className="font-bold">{patient.name}</span>,
            <span key="format" className="text-[11px] font-bold text-primary uppercase">{patient.format}</span>,
            <span key="date" className="text-muted">{patient.updatedAt}</span>,
            <Link
              key="record"
              href={clinicalHref(profile, "historia-clinica/" + patient.id)}
              aria-label={"Abrir historia de " + patient.name}
              className="rounded-sm font-bold text-primary hover:underline hover:underline-offset-4"
            >
              Abrir historia
            </Link>,
          ])}
        />
        <Note className="mt-5">Datos ficticios para probar el prototipo.</Note>
      </div>
    </>
  );
}

export function RegisterPatientPage() {
  return (
    <>
      <PageIntro label="Registro" title="Registrar nuevo paciente" description="Completa los datos principales para crear su registro." />
      <div className={formWidth}>
        <div className={twoColumns + " items-center"}>
          <Panel>
            <PanelTitle>Información personal</PanelTitle>
            <div className={fieldStack}>
              <Field label="Nombres" placeholder="Nombres del paciente" />
              <Field label="Apellidos" placeholder="Apellidos del paciente" />
              <Field label="DNI" placeholder="8 dígitos" inputMode="numeric" maxLength={8} />
              <Field label="Fecha de nacimiento" placeholder="DD / MM / AAAA" inputMode="numeric" />
            </div>
          </Panel>
          <Panel>
            <PanelTitle>Información de contacto</PanelTitle>
            <div className={fieldStack}>
              <Field label="Sexo" options={["Femenino", "Masculino", "No consignado"]} />
              <Field label="Teléfono" placeholder="Número de contacto" type="tel" />
              <Field label="Dirección" placeholder="Dirección de residencia" />
              <Note>El número de historia se asignará al registrar.</Note>
            </div>
          </Panel>
        </div>
        <div className={"mt-[22px] " + actionRow}>
          <ActionLink href="/administracion/pacientes/confirmacion">Guardar paciente</ActionLink>
          <ActionLink href="/administracion/pacientes" variant="secondary">Cancelar</ActionLink>
        </div>
      </div>
    </>
  );
}

export function ConfirmationPage({ profile, patient = examplePatient }: { profile: ClinicalProfile; patient?: Patient }) {
  const isDoctor = profile === "doctor";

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
        <p className="mb-3 text-sm text-muted">Se registró correctamente la información de demostración.</p>
        {!isDoctor && <p className="mb-4 text-sm font-bold">N.° de historia: {newPatientExample.id}</p>}
        <div className={actionRow}>
          <ActionLink href={clinicalHref(profile, "pacientes")}>Ver pacientes</ActionLink>
          <ActionLink href={clinicalHref(profile, "historia-clinica/" + (isDoctor ? patient.id : newPatientExample.id))} variant="secondary">
            Abrir historia clínica
          </ActionLink>
        </div>
      </Panel>
      <Note className="mt-5">Prototipo visual · Los datos ingresados no se guardan.</Note>
    </>
  );
}
