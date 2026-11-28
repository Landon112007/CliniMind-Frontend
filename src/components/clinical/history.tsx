import { examplePatient, type Patient } from "@/lib/clinical-demo";
import { clinicalHref, type ClinicalProfile } from "@/lib/clinical-navigation";
import { ActionLink, actionRow, DemoAction, Field, fieldStack, formWidth, Note, PageIntro, Panel, PanelTitle, twoColumns } from "./ui";

export function HistoryPage({ patient, profile }: { patient: Patient; profile: ClinicalProfile }) {
  const isDoctor = profile === "doctor";

  return (
    <>
      <PageIntro
        label={"Historia " + patient.id + " · " + patient.format}
        title={patient.name}
        description={patient.age + " años · " + patient.sex + " · DNI [00000000]"}
        actions={isDoctor ? (
          <ActionLink href={clinicalHref(profile, "historia-clinica/" + patient.id + "/atencion")}>Agregar atención</ActionLink>
        ) : (
          <>
            <DemoAction variant="secondary">Imprimir</DemoAction>
            <DemoAction>Exportar PDF</DemoAction>
          </>
        )}
      />
      <div className="grid gap-5 md:grid-cols-[47fr_53fr] lg:mr-12">
        <Panel className="min-h-[455px]">
          <PanelTitle>Historia completa</PanelTitle>
          <div className="space-y-2.5 text-sm">
            <section>
              <h3 className="mb-2 font-bold">Antecedentes</h3>
              <p className="text-xs leading-[1.4] text-muted">{patient.background}</p>
            </section>
            <section>
              <h3 className="mb-2 font-bold">Atenciones</h3>
              {patient.visits.length === 0 ? (
                <Note>Sin atenciones registradas.</Note>
              ) : (
                <ul className="space-y-2 pl-3.5">
                  {patient.visits.map(({ date, service, title, note }) => (
                    <li key={date + service}>
                      <p className="text-xs leading-[1.4] text-muted">{date} · {service}</p>
                      <h4 className="font-bold">{title}</h4>
                      <p className="text-xs leading-[1.4] text-muted">{note}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
            <section>
              <h3 className="mb-2 font-bold">Documentos escaneados</h3>
              {patient.document ? (
                <p className="text-[11px] font-bold text-[#785a24] uppercase">{patient.document}</p>
              ) : <Note>Sin documentos adjuntos.</Note>}
            </section>
          </div>
        </Panel>
        <section className="rounded-[26px] bg-hospital p-6 text-white sm:p-7">
          <p className="mb-3 text-[11px] font-bold text-[#c6e0e2] uppercase">— Historia clínica</p>
          <h2 className="mb-3.5 text-xl font-bold tracking-[-0.01em]">Información clínica registrada</h2>
          <dl className="space-y-3.5 text-sm">
            <div>
              <dt className="mb-2 font-bold">Enfermedades</dt>
              <dd className="text-[#d5e7e8]">{patient.conditions}</dd>
            </div>
            <div>
              <dt className="mb-2 font-bold">Alergias</dt>
              <dd className="font-semibold text-[#ffd1cb]">{patient.allergies}</dd>
            </div>
          </dl>
        </section>
      </div>
      {!isDoctor && (
        <div className={"mt-5 " + actionRow}>
          <ActionLink href="/administracion/historia-clinica/nueva" variant="secondary">Crear historia clínica</ActionLink>
          <ActionLink href={clinicalHref(profile, "derivacion/" + patient.id)} variant="secondary">Ir a derivación</ActionLink>
        </div>
      )}
    </>
  );
}

export function CreateHistoryPage({ filled }: { filled: boolean }) {
  return (
    <>
      <PageIntro label="Nueva historia" title="Crear historia clínica" description="Registra información médica de un paciente existente." />
      <div className={formWidth}>
        <div className={twoColumns}>
          <Panel className={fieldStack}>
            <Field label="Paciente registrado" placeholder="Buscar paciente por DNI" defaultValue={filled ? examplePatient.name + " · Historia " + examplePatient.id : undefined} />
            <Field label="Fecha de atención" placeholder="DD / MM / AAAA" defaultValue={filled ? "18/11/2026" : undefined} />
            <Field label="Servicio" placeholder="Ej. Medicina Interna" defaultValue={filled ? "Medicina Interna" : undefined} />
            <Field label="Motivo de atención" placeholder="Descripción breve" defaultValue={filled ? "Consulta de control" : undefined} />
          </Panel>
          <Panel className={fieldStack}>
            <Field label="Enfermedades registradas" placeholder="Ej. [ENFERMEDAD]" defaultValue={filled ? examplePatient.conditions : undefined} />
            <Field label="Alergias" placeholder="Ej. [ALERGIA]" defaultValue={filled ? examplePatient.allergies : undefined} />
            <Field label="Antecedentes médicos" placeholder="Ej. [ANTECEDENTE]" defaultValue={filled ? "Apendicectomía (2005)" : undefined} />
            <Field label="Observaciones de la atención" placeholder="Datos registrados por personal médico" defaultValue={filled ? "Observaciones registradas por el doctor" : undefined} />
          </Panel>
        </div>
        <div className={"mt-[22px] " + actionRow}>
          <ActionLink href="/administracion/historia-clinica/confirmacion">Guardar historia</ActionLink>
          <ActionLink href="/administracion/historia-clinica" variant="secondary">Cancelar</ActionLink>
        </div>
        <Note className="mt-5 mb-2">Puedes ver un ejemplo con los campos completados.</Note>
        {filled ? (
          <ActionLink href="/administracion/historia-clinica/nueva" variant="secondary">Volver al formulario vacío</ActionLink>
        ) : (
          <ActionLink href="/administracion/historia-clinica/nueva/ejemplo">Completar datos de ejemplo</ActionLink>
        )}
      </div>
    </>
  );
}
