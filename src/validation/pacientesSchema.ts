import { z } from "zod";

export const pacienteSchema = z.object({
    nombres: z.string().min(2, "Nombres muy cortos").max(100, "Nombres muy largos"),
    apellidos: z.string().min(2, "Apellidos muy cortos").max(100, "Apellidos muy largos"),
    dni: z.string().regex(/^\d{8}$/, "El DNI debe tener 8 dígitos"),
    fecha_nacimiento: z.string().min(10, "Ingresa fecha DD/MM/AAAA"),
    sexo: z.string().refine(
        (v) => ["Femenino", "Masculino", "No consignado"].includes(v),
        { message: "Selecciona el sexo" }
    ),
    telefono: z.string().regex(/^\d{9}$/, "El teléfono debe tener 9 dígitos").optional().or(z.literal("")),
    direccion: z.string().min(5, "Ingresa dirección completa"),
});

export type PacienteForm = z.infer<typeof pacienteSchema>;