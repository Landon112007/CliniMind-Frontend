import type { Patient } from "@/lib/clinical-demo";
import { clinicalHref } from "@/lib/clinical-navigation";
import { ActionLink, actionRow, Field, fieldStack, Note, PageIntro, Panel, PanelTitle, twoColumns } from "./ui";

export function AddVisitPage({ patient }: { patient: Patient }) {
  const historyPath = clinicalHref("doctor", "historia-clinica/" + patient.id);

  return (
    <>
      <PageIntro label="Registro médico" title="Agregar una nueva atención" description="El personal médico registra la consulta en el historial del paciente." />
      <div className="max-w-[950px]">
        <div className={twoColumns}>
          <Panel>
            <p className="mb-2.5 text-sm font-bold">Paciente</p>
            <PanelTitle>{patient.name}</PanelTitle>
            <Note>Historia N.° {patient.id} · DNI [00000000]</Note>
            <p className="mt-2 text-xs font-bold text-primary">Estado: {patient.format === "Digital" ? "historia digital activa" : "historia escaneada"}</p>
          </Panel>
          <Panel className={fieldStack}>
            <Field label="Médico responsable" placeholder="Dr. [NOMBRE]" />
            <Field label="Fecha de la atención" placeholder="DD / MM / AAAA" defaultValue="18/11/2026" />
          </Panel>
          <Panel className={fieldStack}>
            <Field label="Servicio médico" defaultValue="Medicina Interna" />
            <Field label="Motivo de consulta" multiline placeholder="Escribe el motivo de atención" />
            <Field label="Síntomas / hallazgos" multiline placeholder="Escribe los síntomas observados" />
          </Panel>
          <Panel className={fieldStack}>
            <Field label="Diagnóstico registrado" multiline placeholder="Escribe el diagnóstico del médico" />
            <Field label="Evolución y observaciones" multiline placeholder="Escribe las observaciones" />
            <Field label="Alergias relevantes" defaultValue={patient.allergies} />
          </Panel>
        </div>
        <div className={"mt-5 " + actionRow}>
          <ActionLink href={historyPath + "/atencion/revisar"}>Revisar información</ActionLink>
          <ActionLink href={historyPath} variant="secondary">Cancelar</ActionLink>
          <Note>Solo personal médico autorizado</Note>
        </div>
      </div>
    </>
  );
}

export function ReviewVisitPage({ patient }: { patient: Patient }) {
  const historyPath = clinicalHref("doctor", "historia-clinica/" + patient.id);

  return (
    <>
      <PageIntro label="Verificación de historia" title="Revisar atención registrada" description="Ejemplo con datos ficticios. Verifica la información antes de guardar." />
      <div className="max-w-[950px]">
        <div className={twoColumns}>
          <Panel className="md:min-h-[340px]">
            <p className="mb-2.5 text-sm font-bold">Paciente</p>
            <PanelTitle>{patient.name}</PanelTitle>
            <Note className="mb-3">Historia clínica N.° {patient.id}</Note>
            <dl className="space-y-2.5 text-sm">
              <div>
                <dt className="mb-1 font-bold">Médico responsable</dt>
                <dd>Dr. [NOMBRE]</dd>
              </div>
              <div>
                <dt className="mb-1 font-bold">Fecha de atención</dt>
                <dd>18/11/2026</dd>
              </div>
            </dl>
          </Panel>
          <Panel>
            <PanelTitle>Medicina Interna</PanelTitle>
            <dl className="space-y-2.5 text-sm">
              <div>
                <dt className="mb-1 font-bold">Motivo de consulta</dt>
                <dd className="text-muted">Consulta de control (ejemplo)</dd>
              </div>
              <div>
                <dt className="mb-1 font-bold">Observaciones clínicas</dt>
                <dd className="text-muted">Registro de observaciones elaborado por el médico.</dd>
              </div>
              <div>
                <dt className="mb-1 font-bold">Diagnóstico registrado</dt>
                <dd className="text-muted">Pendiente de registro médico definitivo.</dd>
              </div>
              <div>
                <dt className="mb-1 font-bold">Alergias</dt>
                <dd className="font-semibold text-allergy">{patient.allergies}</dd>
              </div>
            </dl>
          </Panel>
        </div>
        <Panel className="mt-5">
          <p className="mb-1.5 text-sm font-bold">Esta pantalla muestra una atención de demostración.</p>
          <Note>Los datos del formulario anterior no se transfieren ni se guardan en esta maqueta.</Note>
        </Panel>
        <div className={"mt-5 " + actionRow}>
          <ActionLink href={historyPath + "/atencion/confirmacion"}>Guardar atención</ActionLink>
          <ActionLink href={historyPath + "/atencion"} variant="secondary">Volver a editar</ActionLink>
          <ActionLink href={historyPath} variant="secondary">Ir al historial</ActionLink>
        </div>
      </div>
    </>
  );
}
