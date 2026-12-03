import { notFound } from "next/navigation";
import { AuthGuard } from "@/components/AuthGuard";
import { Navbar } from "@/components/Navbar";
import { DigitizationPage, ReferralPage, StaffPage } from "@/components/clinical/administration";
import { CreateHistoryPage } from "@/components/clinical/create-history";
import { HistoryPage } from "@/components/clinical/history";
import { ClinicalHome } from "@/components/clinical/home";
import { ConfirmationPage, PatientsPage, RegisterPatientPage } from "@/components/clinical/patients";
import { AddVisitPage, ReviewVisitPage } from "@/components/clinical/visits";
import { examplePatient, newPatientExample, patients } from "@/lib/clinical-demo";
import { navigation, profiles, type ClinicalProfile } from "@/lib/clinical-navigation";

export const instant = false;

const historyCreationPages = ["historia-clinica/nueva", "historia-clinica/nueva/ejemplo"];

const administrationPages = [
  "pacientes/registrar",
  "pacientes/confirmacion",
  "historia-clinica/confirmacion",
  "historia-clinica/" + newPatientExample.id,
];

const visitPages = ["atencion", "atencion/revisar", "atencion/confirmacion"];

function profilePages(profile: ClinicalProfile) {
  const mainPaths = [...navigation[profile].map(({ path }) => path), ...historyCreationPages];
  const histories = patients.map(({ id }) => "historia-clinica/" + id);

  return profile === "doctor"
    ? [...mainPaths, ...histories, ...histories.flatMap((history) => visitPages.map((visit) => history + "/" + visit))]
    : [...mainPaths, ...histories, ...administrationPages, ...patients.map(({ id }) => "derivacion/" + id), "derivacion/" + newPatientExample.id];
}

export function generateStaticParams() {
  return profiles.flatMap((perfil) => profilePages(perfil).map((path) => ({
    perfil,
    seccion: path ? path.split("/") : [],
  })));
}

function renderScreen(profile: ClinicalProfile, path: string, segments: string[]) {
  const [section, patientId, ...visit] = segments;

  switch (path) {
    case "":
      return <ClinicalHome profile={profile} />;
    case "pacientes":
      return <PatientsPage profile={profile} />;
    case "pacientes/registrar":
      return <RegisterPatientPage />;
    case "pacientes/confirmacion":
    case "historia-clinica/confirmacion":
      return <ConfirmationPage profile={profile} />;
    case "historia-clinica":
    case "historia-clinica/nueva":
    case "historia-clinica/nueva/ejemplo":
      return <CreateHistoryPage key={path} profile={profile} />;
    case "digitalizacion":
      return <DigitizationPage />;
    case "personal-de-salud":
      return <StaffPage />;
  }

  const patient = patientId
    ? [...patients, newPatientExample].find(({ id }) => id === patientId)
    : examplePatient;

  if (!patient) notFound();
  if (section === "derivacion") return <ReferralPage patient={patient} />;

  switch (visit.join("/")) {
    case "":
      return <HistoryPage patient={patient} profile={profile} />;
    case "atencion":
      return <AddVisitPage patient={patient} />;
    case "atencion/revisar":
      return <ReviewVisitPage patient={patient} />;
    case "atencion/confirmacion":
      return <ConfirmationPage profile={profile} patient={patient} />;
    default:
      return notFound();
  }
}

export default async function ClinicalPage({ params }: PageProps<"/[perfil]/[[...seccion]]">) {
  const { perfil, seccion = [] } = await params;
  const profile = profiles.find((item) => item === perfil);
  const path = seccion.join("/");

  if (!profile || !profilePages(profile).includes(path)) notFound();

  return (
    <AuthGuard profile={profile}>
      <Navbar profile={profile} currentSection={seccion[0] ?? ""} />
      <main className="mx-auto w-full max-w-[1120px] px-4 pt-8 pb-12 sm:px-8 lg:pt-[42px] lg:pr-7 lg:pl-[76px]">
        {renderScreen(profile, path, seccion)}
      </main>
    </AuthGuard>
  );
}
