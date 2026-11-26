import Link from "next/link";

export function SchoolLogo({ light = false }: { light?: boolean }) {
  return (
    <Link className={`school-logo ${light ? "school-logo-light" : ""}`} href="/" aria-label="Gustave Eiffel — início">
      <span className="logo-mark" aria-hidden="true"><span>GE</span><i /></span>
      <span className="logo-copy"><strong>GUSTAVE<br />EIFFEL</strong><small>COMPLEXO ESCOLAR PRIVADO</small></span>
    </Link>
  );
}