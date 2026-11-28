import { type Patient } from "@/lib/clinical-demo";
import { ActionLink, actionRow, DemoAction, Field, fieldStack, fieldStyle, formWidth, Note, PageIntro, Panel, PanelTitle, Table, twoColumns } from "./ui";

export function DigitizationPage() {
  return (
    <>
      <PageIntro
        label="Digitalización"
        title="Pasa del papel a lo digital."
        description="Adjunta documentos físicos escaneados e ingresa datos relevantes manualmente."
      />
      <div className={formWidth}>
        <div className={twoColumns}>
          <Panel className={fieldStack}>
            <Field label="Paciente" placeholder="Buscar paciente registrado" />
            <Field label="Diagnósticos y enfermedades" placeholder="Ej. [ENFERMEDAD]" />
            <Field label="Alergias" placeholder="Ej. [ALERGIA]" />
            <Field label="Antecedentes médicos" placeholder="Ej. [ANTECEDENTE]" />
          </Panel>
          <Panel className="md:min-h-[394px]">
            <PanelTitle>Copia escaneada</PanelTitle>
            <div className="rounded-lg border border-field-line bg-background px-4 py-7 text-center">
              <p className="mb-3 text-[15px] font-bold">Selecciona el archivo escaneado</p>
              <Note className="mb-3">PDF, JPG o PNG</Note>
              <input
                aria-label="Elegir archivo escaneado"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                className="max-w-full rounded-lg text-xs text-muted file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-lg file:border file:border-line file:bg-white file:px-3.5 file:text-[13px] file:font-bold file:text-foreground"
              />
            </div>
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span>historia_fisica_000873.pdf</span>
              <span className="text-[11px] font-bold text-primary uppercase">Ejemplo de adjunto</span>
            </div>
            <Note className="mt-3">La información se verifica antes de almacenarse.</Note>
          </Panel>
        </div>
        <div className={"mt-[22px] " + actionRow}>
          <ActionLink href="/administracion/historia-clinica/confirmacion">Guardar historia digitalizada</ActionLink>
          <ActionLink href="/administracion" variant="secondary">Cancelar</ActionLink>
        </div>
      </div>
    </>
  );
}

export function ReferralPage({ patient }: { patient: Patient }) {
  return (
    <>
      <PageIntro
        label="Derivación"
        title="Exporta la historia para el hospital receptor."
        description="Genera una copia digital o impresa para su entrega por personal autorizado."
      />
      <div className={formWidth + " " + twoColumns}>
        <Panel>
          <PanelTitle>Contenido de la copia</PanelTitle>
          <fieldset className="mb-4 space-y-3 text-[13px]">
            <legend className="sr-only">Información incluida en la copia</legend>
            <label className="flex w-fit items-center gap-3">
              <input type="checkbox" defaultChecked className="size-4 accent-primary" />
              Historia completa
            </label>
            <label className="flex w-fit items-center gap-3">
              <input type="checkbox" defaultChecked className="size-4 accent-primary" />
              Documentos escaneados
            </label>
          </fieldset>
          <Field label="Hospital receptor" placeholder="Nombre del hospital" />
          <div className={"mt-4 " + actionRow}>
            <DemoAction>Exportar PDF</DemoAction>
            <DemoAction variant="secondary">Imprimir copia</DemoAction>
          </div>
          <Note className="mt-3.5">Solo el personal autorizado entrega estas copias al paciente o al hospital receptor.</Note>
        </Panel>
        <section aria-label="Vista previa de la copia" className="flex items-center rounded-[26px] bg-soft p-5 sm:p-7">
          <div className="w-full bg-white p-5 sm:p-6">
            <p className="mb-3 text-xs font-bold text-primary uppercase">— Hospital María Auxiliadora</p>
            <h2 className="mb-3 text-xl font-bold tracking-[-0.015em]">Historia clínica {patient.id}</h2>
            <p className="text-sm text-muted">{patient.name} · {patient.age} años</p>
            <div className="mt-6 border-t border-line pt-4">
              <p className="text-[13px] font-bold">Formato del expediente</p>
              <p className="mt-1 text-sm text-muted">{patient.format}</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

const healthStaff = [
  ["Dra. Elena Vargas", "Medicina Interna", "Médico", "Activo"],
  ["Dr. Andrés Salazar", "Medicina General", "Médico", "Activo"],
  ["Lic. Camila Rojas", "Admisión", "Administración", "Activo"],
];

export function StaffPage() {
  return (
    <>
      <PageIntro
        label="Personal de salud"
        title="Personal de salud"
        description="Consulta el directorio del personal del hospital."
      />
      <div className="max-w-[920px]">
        <div className="mb-[22px] flex max-w-[710px] flex-wrap gap-3">
          <input aria-label="Nombre o servicio del personal" type="search" placeholder="Nombre o servicio" className={fieldStyle + " h-11 sm:flex-1"} />
          <DemoAction>Buscar</DemoAction>
        </div>
        <Table
          label="Directorio del personal de salud"
          columns={["Nombre", "Servicio", "Perfil", "Estado"]}
          rows={healthStaff.map(([name, service, role, status]) => [
            <span key="name" className="font-bold">{name}</span>,
            service,
            role,
            <span key="status" className="text-[11px] font-bold text-primary uppercase">{status}</span>,
          ])}
        />
        <Note className="mt-5">Datos ficticios para probar el prototipo.</Note>
      </div>
    </>
  );
}
