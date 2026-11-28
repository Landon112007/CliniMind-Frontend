export type Patient = {
  id: string;
  name: string;
  age: number;
  sex: string;
  format: "Digital" | "Escaneada";
  updatedAt: string;
  background: string;
  conditions: string;
  allergies: string;
  visits: readonly { date: string; service: string; title: string; note: string }[];
  document?: string;
};

export const patients = [
  {
    id: "000412",
    name: "María Quispe Huamán",
    age: 58,
    sex: "Femenino",
    format: "Digital",
    updatedAt: "12/11/2026",
    background: "Hipertensión arterial desde 2018. Diabetes tipo 2 desde 2021. Apendicectomía en 2005.",
    conditions: "Hipertensión arterial. Diabetes tipo 2.",
    allergies: "Penicilina",
    visits: [
      { date: "12/11/2026", service: "Medicina Interna", title: "Control de hipertensión", note: "Ajuste de dosis. Se solicita perfil lipídico." },
      { date: "20/09/2026", service: "Laboratorio", title: "Hemograma y glucosa", note: "Resultados registrados por el médico." },
      { date: "03/06/2026", service: "Emergencia", title: "Cuadro de mareos", note: "Alta con indicaciones." },
    ],
    document: "Historia física 2019 · PDF",
  },
  {
    id: "000873",
    name: "José Ramírez Torres",
    age: 46,
    sex: "Masculino",
    format: "Escaneada",
    updatedAt: "05/11/2026",
    background: "Sin antecedentes consignados en este ejemplo.",
    conditions: "Sin enfermedades consignadas.",
    allergies: "Sin alergias consignadas.",
    visits: [
      { date: "05/11/2026", service: "Medicina General", title: "Consulta de control", note: "Revisión registrada en el expediente físico." },
    ],
    document: "Historia física 000873 · PDF",
  },
  {
    id: "001205",
    name: "Lucía Flores Paredes",
    age: 32,
    sex: "Femenino",
    format: "Digital",
    updatedAt: "28/10/2026",
    background: "Sin antecedentes consignados en este ejemplo.",
    conditions: "Sin enfermedades consignadas.",
    allergies: "Sin alergias consignadas.",
    visits: [
      { date: "28/10/2026", service: "Medicina General", title: "Control ambulatorio", note: "Consulta registrada en la historia digital." },
    ],
  },
] satisfies readonly [Patient, ...Patient[]];

export const examplePatient = patients[0];

export const newPatientExample: Patient = {
  id: "001206",
  name: "Paciente de demostración",
  age: 30,
  sex: "Femenino",
  format: "Digital",
  updatedAt: "18/11/2026",
  background: "Sin antecedentes consignados en este ejemplo.",
  conditions: "Sin enfermedades consignadas.",
  allergies: "Sin alergias consignadas.",
  visits: [],
};
