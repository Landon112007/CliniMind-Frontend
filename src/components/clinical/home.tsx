import Link from "next/link";
import { clinicalHref, type ClinicalProfile } from "@/lib/clinical-navigation";
import { ActionLink, actionRow, Note, PageIntro, Panel, PanelTitle } from "./ui";

const cards = [
  { path: "pacientes", title: "Pacientes", description: "Registra y consulta pacientes de forma organizada." },
  { path: "historia-clinica", title: "Historias clínicas", description: "Consulta antecedentes, atenciones y documentos." },
  { path: "digitalizacion", title: "Digitalización", description: "Convierte expedientes físicos a registros digitales." },
] as const;

export function ClinicalHome({ profile }: { profile: ClinicalProfile }) {
  const isDoctor = profile === "doctor";
  const visibleCards = isDoctor ? cards.slice(0, 2) : cards;

  return (
    <>
      <PageIntro
        label="Panel principal"
        title="Historias clínicas digitales"
        description="Accede a las funciones del sistema hospitalario. Información de demostración."
      />
      <div className={isDoctor ? "grid gap-4 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
        {visibleCards.map(({ path, title, description }) => (
          <Link
            key={path}
            href={clinicalHref(profile, path)}
            className="min-h-[126px] rounded-[14px] border border-line bg-white p-5 transition-colors hover:border-primary sm:p-[23px]"
          >
            <h2 className="mb-3 text-xl leading-6 font-bold tracking-[-0.015em]">{title}</h2>
            <Note>{isDoctor && path === "pacientes" ? "Consulta los registros de pacientes." : description}</Note>
          </Link>
        ))}
      </div>
      <Panel className="mt-[22px] max-w-[875px]">
        <PanelTitle>Funciones principales</PanelTitle>
        <div className={actionRow}>
          <ActionLink href={clinicalHref(profile, "pacientes")}>Ver pacientes</ActionLink>
          {isDoctor ? (
            <ActionLink href={clinicalHref(profile, "historia-clinica")} variant="secondary">Ver historia clínica</ActionLink>
          ) : (
            <>
              <ActionLink href={clinicalHref(profile, "pacientes/registrar")} variant="secondary">Registrar paciente</ActionLink>
              <ActionLink href={clinicalHref(profile, "digitalizacion")} variant="secondary">Digitalizar historia</ActionLink>
            </>
          )}
        </div>
        {!isDoctor && (
          <div className="mt-4">
            <h3 className="mb-2 text-base font-bold">Consulta de historias clínicas</h3>
            <Note className="mb-3">Revisa las atenciones y los documentos registrados en el expediente de un paciente.</Note>
            <ActionLink href={clinicalHref(profile, "historia-clinica")}>Ver historia clínica</ActionLink>
          </div>
        )}
      </Panel>
      <Note className="mt-[21px]">Prototipo académico · Sin datos clínicos reales</Note>
    </>
  );
}
