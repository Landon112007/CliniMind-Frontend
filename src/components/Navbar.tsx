import { SessionLink } from "@/components/clinical/session-link";
import Link from "next/link";
import { clinicalHref, navigation, type ClinicalProfile } from "@/lib/clinical-navigation";

export function HospitalBrand({ href }: { href: string }) {
  return (
    <Link href={href} aria-label="Hospital María Auxiliadora, inicio" className="inline-flex w-fit shrink-0 items-center gap-4">
      <span aria-hidden="true" className="relative grid size-8 shrink-0 place-items-center rounded-full border border-primary bg-soft">
        <span className="absolute h-[7px] w-[19px] rounded-[1px] bg-primary" />
        <span className="absolute h-[19px] w-[7px] rounded-[1px] bg-primary" />
      </span>
      <span>
        <span className="block text-[9px] leading-3 font-medium tracking-wide text-muted uppercase">Hospital</span>
        <span className="block text-base leading-5 font-bold">María Auxiliadora</span>
      </span>
    </Link>
  );
}

export function Navbar({ profile, currentSection }: { profile: ClinicalProfile; currentSection: string }) {
  return (
    <header>
      <div className="bg-hospital text-white">
        <div className="mx-auto flex min-h-9 max-w-[1120px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-8 lg:px-[42px]">
          <p className="text-xs sm:text-[13px]">Sistema de historias clínicas digitales</p>
          <p className="text-[11px] text-[#e4eff0]">Acceso solo para personal autorizado</p>
        </div>
      </div>
      <div className="bg-white">
        <div className="mx-auto flex min-h-16 max-w-[1120px] flex-col items-start gap-x-8 gap-y-2 px-4 pt-3 sm:px-8 md:flex-row md:items-center md:justify-between md:py-0 lg:px-[42px]">
          <HospitalBrand href={clinicalHref(profile)} />
          <nav aria-label={profile === "doctor" ? "Navegación médica" : "Navegación administrativa"} className="w-full md:w-auto lg:mr-16">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-0.5 pb-2 text-[13px] md:pb-0">
              {navigation[profile].map(({ path, label }) => (
                <li key={path}>
                  <Link
                    href={clinicalHref(profile, path)}
                    aria-current={currentSection === path ? "page" : undefined}
                    className="inline-flex min-h-9 items-center rounded-sm whitespace-nowrap transition-colors hover:text-primary hover:underline hover:underline-offset-4 aria-[current=page]:font-semibold aria-[current=page]:text-primary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li><SessionLink profile={profile} /></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
