import Link from "next/link";

export function SchoolLogo({ light = false }: { light?: boolean }) {
  return (
    <Link className={`school-logo ${light ? "school-logo-light" : ""}`} href="/" aria-label="Gustave Eiffel — início">
      <span className="logo-mark" aria-hidden="true"><img src="/logo.svg" alt="" /></span>
      <span className="logo-copy"><strong>COMPLEXO ESCOLAR PRIVADO</strong><small>GUSTAVE EIFFEL</small></span>
    </Link>
  );
}