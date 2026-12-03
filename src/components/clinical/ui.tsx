import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";

const actionBase = "inline-flex min-h-11 items-center justify-center rounded-lg border px-4 py-2 text-center text-[13px] leading-5 font-bold transition-colors";

const actionVariants = {
  primary: "border-primary bg-primary text-white",
  secondary: "border-line bg-white text-foreground",
};

const actionHover = {
  primary: "hover:border-primary-hover hover:bg-primary-hover",
  secondary: "hover:border-field-line hover:bg-soft",
};

type ActionProps = { children: ReactNode; variant?: keyof typeof actionVariants };

export function ActionLink({ children, href, variant = "primary" }: ActionProps & { href: string }) {
  return <Link href={href} className={actionBase + " " + actionVariants[variant] + " " + actionHover[variant]}>{children}</Link>;
}

export function ActionButton({ variant = "primary", className = "", ...props }: ActionProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button {...props} className={actionBase + " " + actionVariants[variant] + " " + actionHover[variant] +
      " disabled:cursor-not-allowed disabled:opacity-50 " + className} />
  );
}

export function DemoAction({ children, variant = "primary" }: ActionProps) {
  return <button type="button" disabled className={actionBase + " " + actionVariants[variant]}>{children}</button>;
}

export const actionRow = "flex flex-wrap items-center gap-3";
export const twoColumns = "grid gap-5 md:grid-cols-2";
export const formWidth = "max-w-[900px]";
export const fieldStack = "space-y-3.5";
export const fieldStyle = "w-full rounded-md border border-field-line bg-white px-3.5 py-2.5 text-[13px] leading-5 text-foreground placeholder:text-muted/85";

export function PageIntro({ label, title, description, actions }: {
  label: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <header className="mb-5">
      <p className="mb-3 flex items-center gap-1.5 text-[11px] leading-4 font-bold uppercase text-primary">
        <span aria-hidden="true" className="h-px w-3 bg-current" />{label}
      </p>
      <div className="flex flex-wrap items-center gap-x-12 gap-y-3">
        <h1 className="text-[28px] leading-[1.18] font-bold tracking-[-0.025em] sm:text-[32px]">{title}</h1>
        {actions && <div className={actionRow}>{actions}</div>}
      </div>
      <p className="mt-3.5 text-sm leading-6 text-muted">{description}</p>
    </header>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={"rounded-[14px] border border-line bg-white p-5 sm:p-[23px] " + className}>{children}</section>;
}

export function PanelTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-3 text-[19px] leading-6 font-bold tracking-[-0.015em]">{children}</h2>;
}

export function Note({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={"text-xs leading-5 text-muted " + className}>{children}</p>;
}

export function Field({ label, options, multiline, error, ...props }: {
  label: string;
  options?: readonly string[];
  multiline?: boolean;
  error?: string;
  [key: string]: any;
}) {
  const errorStyle = error ? " border-red-500" : "";
  return (
    <label className="block text-[13px] leading-5 font-bold">
      <span className="mb-1 block">{label}</span>
      {options ? (
        <select className={fieldStyle + " h-11 font-normal" + errorStyle} {...props}>
          <option value="" disabled hidden>Seleccionar</option>
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      ) : multiline ? (
        <textarea rows={2} className={fieldStyle + " min-h-16 resize-y font-normal" + errorStyle} {...props} />
      ) : (
        <input className={fieldStyle + " h-11 font-normal" + errorStyle} {...props} />
      )}
      {error && <span className="mt-1 block text-xs font-normal text-red-600">{error}</span>}
    </label>
  );
}

export function Table({ label, columns, rows }: {
  label: string;
  columns: readonly string[];
  rows: readonly (readonly ReactNode[])[];
}) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="overflow-x-auto rounded-[10px] border border-line bg-white focus-visible:outline-2 focus-visible:outline-primary">
      <table className="w-full min-w-[630px] text-left text-[13px]">
        <caption className="sr-only">{label}</caption>
        <thead className="bg-soft text-[11px] font-bold uppercase text-muted">
          <tr>{columns.map((column) => <th key={column} scope="col" className="px-[18px] py-3">{column}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-line align-top md:h-[102px]">
              {row.map((cell, index) => <td key={index} className="px-[18px] py-4">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
