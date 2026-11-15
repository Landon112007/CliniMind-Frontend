/**
 * Une clases condicionales descartando valores falsy.
 * Uso: cn("px-4", isActive && "bg-blue-600")
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Formatea una fecha ISO a `dd/mm/aaaa`. */
export function formatDate(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);

  return new Intl.DateTimeFormat("es-PE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}
