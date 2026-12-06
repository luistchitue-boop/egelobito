import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SchoolLogo } from "./site-logo";

export function SiteFooter() {
  return <footer id="contactos"><div className="wrap footer-top"><div><SchoolLogo light /><p>Educar hoje.<br />Inspirar o amanhã.</p></div><div className="footer-links"><div><span>EXPLORE</span><Link href="/#a-nossa-escola">A nossa escola</Link><Link href="/aprendizagem">Aprendizagem</Link><Link href="/#vida-escolar">Vida escolar</Link><Link href="/admissoes">Admissões</Link></div><div><span>CONTACTOS</span><p>Telefone: 946 751 154<br />Rua de Sá de Bandeira 23 - Lobito - ANGOLA</p><Link className="footer-link" href="/admissoes">CONHEÇA AS ADMISSÕES <ArrowUpRight size={16} /></Link></div></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} COMPLEXO ESCOLAR PRIVADO GUSTAVE EIFFEL</span><span>FEITO PARA UM FUTURO MELHOR.</span><a href="#inicio">VOLTAR AO TOPO ↑</a></div></footer>;
}