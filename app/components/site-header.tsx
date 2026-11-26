"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SchoolLogo } from "./site-logo";

const navigation = [
  { label: "A nossa escola", href: "/#a-nossa-escola" },
  { label: "Aprendizagem", href: "/#aprendizagem" },
  { label: "Vida escolar", href: "/#vida-escolar" },
  { label: "Admissões", href: "/admissoes" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return <>
    <div className="utility-bar"><div className="utility-inner"><span>UM LUGAR PARA CRESCER, UM MUNDO PARA DESCOBRIR.</span><div><Link href="/#vida-escolar">Comunidade</Link><a href="#contactos">Contactos</a><span className="language">PT</span></div></div></div>
    <header className="header"><div className="header-inner">
      <SchoolLogo />
      <nav className="desktop-nav" aria-label="Navegação principal">{navigation.map((item) => <Link href={item.href} key={item.label}>{item.label}</Link>)}</nav>
      <Link className="header-cta" href="/admissoes">FAÇA PARTE <ArrowUpRight size={16} /></Link>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </div>
    {menuOpen && <nav className="mobile-nav" id="mobile-menu" aria-label="Navegação móvel">{navigation.map((item) => <Link href={item.href} key={item.label} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={17} /></Link>)}<Link href="/admissoes" onClick={() => setMenuOpen(false)}>Faça parte <ArrowUpRight size={17} /></Link></nav>}
    </header>
  </>;
}