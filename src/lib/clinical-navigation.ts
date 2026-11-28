export type ClinicalProfile = "doctor" | "administracion";

export const profiles: ClinicalProfile[] = ["doctor", "administracion"];

const mainLinks = [
  { path: "", label: "Inicio" },
  { path: "pacientes", label: "Pacientes" },
  { path: "historia-clinica", label: "Historia clínica" },
] as const;

export const navigation = {
  doctor: mainLinks,
  administracion: [
    ...mainLinks,
    { path: "digitalizacion", label: "Digitalización" },
    { path: "derivacion", label: "Derivación" },
    { path: "personal-de-salud", label: "Personal de salud" },
  ],
} as const;

export function clinicalHref(profile: ClinicalProfile, path = "") {
  return path ? "/" + profile + "/" + path : "/" + profile;
}
