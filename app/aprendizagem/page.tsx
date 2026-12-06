import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Compass, Lightbulb } from "lucide-react";
import { Galeria } from "./galeria";
import "./aprendizagem.css";

export const metadata: Metadata = {
  title: "Aprendizagem | Complexo Escolar Privado Gustave Eiffel",
  description: "Conheça a abordagem de aprendizagem do Complexo Escolar Privado Gustave Eiffel, no Lobito: descobrir, crescer e transformar.",
  alternates: {
    canonical: "/aprendizagem",
  },
};

const pillars = [
  { number: "01", id: "descobrir", icon: BookOpen, title: "Descobrir", subtitle: "A curiosidade abre caminhos.", description: "Aprender começa com perguntas, experiências e a vontade de conhecer o mundo." },
  { number: "02", id: "crescer", icon: Lightbulb, title: "Crescer", subtitle: "Conhecimento ganha significado.", description: "Desenvolver ideias, enfrentar desafios e construir confiança em cada nova conquista." },
  { number: "03", id: "transformar", icon: Compass, title: "Transformar", subtitle: "Preparar o futuro com propósito.", description: "Cultivar autonomia, responsabilidade e competências para seguir novos caminhos." },
];

export default function AprendizagemPage() {
  return <main id="inicio" className="program-page">
    <Galeria />
    <nav className="program-subnav" aria-label="Navegação da aprendizagem"><div className="wrap"><strong>Aprendizagem</strong><div><a href="#percurso">O nosso percurso</a><a href="#abordagem">A nossa abordagem</a><a href="#principios">Princípios de aprendizagem</a></div></div></nav>

    <section className="program-intro section-pad" id="percurso"><div className="wrap">
      <div className="program-breadcrumb"><Link href="/">Início</Link><span>/</span><span>Aprendizagem</span></div>
      <div className="eyebrow blue-eyebrow"><span /> APRENDER PARA A VIDA</div>
      <h1>Uma escola. Infinitas<br /><em>possibilidades de aprender.</em></h1>
      <p className="program-intro-text">Cada caminho começa com a vontade de descobrir. Acreditamos numa aprendizagem que inspira os alunos a pensar, crescer e participar no mundo à sua volta.</p>
      <div className="program-pillar-grid">{pillars.map(({ number, id, icon: Icon, title, subtitle, description }) => <article className="program-pillar" id={id} key={id}><div className="program-pillar-top"><span>{number} / {title.toUpperCase()}</span><Icon size={28} strokeWidth={1.4} /></div><div className="program-pillar-body"><h2>{title}</h2><p className="program-pillar-subtitle">{subtitle}</p><p>{description}</p><a href="#abordagem">SAIBA MAIS <ArrowUpRight size={16} /></a></div></article>)}</div>
    </div></section>

    <section className="program-approach section-pad" id="abordagem"><div className="wrap program-approach-grid"><div><div className="eyebrow blue-eyebrow"><span /> A NOSSA ABORDAGEM</div><h2>Aprender é muito<br />mais do que <em>saber.</em></h2></div><div><p className="program-lead">Uma educação com propósito prepara para a escola e para a vida.</p><p>Na Gustave Eiffel, valorizamos a curiosidade, o pensamento crítico e a criatividade. Cada experiência é uma oportunidade para desenvolver conhecimentos, descobrir capacidades e aprender com os outros.</p><p>Ao longo do percurso, incentivamos os alunos a fazer perguntas, a enfrentar desafios com confiança e a reconhecer o valor de cada conquista.</p><a className="text-link" href="#principios">O QUE VALORIZAMOS <span><ArrowDown size={17} /></span></a></div></div></section>

    <section className="program-beliefs section-pad" id="principios"><div className="wrap program-beliefs-grid"><div><div className="eyebrow light-eyebrow"><span /> O QUE NOS MOVE</div><h2>Acreditamos numa<br />aprendizagem <em>que transforma.</em></h2><p>Uma comunidade que aprende em conjunto cria espaço para cada aluno descobrir o seu potencial.</p></div><div className="program-beliefs-list"><h3>Aprender é...</h3><ul><li><span>01</span> Fazer perguntas e procurar respostas.</li><li><span>02</span> Criar, experimentar e encontrar soluções.</li><li><span>03</span> Crescer com confiança e perseverança.</li><li><span>04</span> Colaborar, respeitar e partilhar.</li><li><span>05</span> Levar o conhecimento para além da sala de aula.</li></ul></div></div></section>

    <section className="program-closing"><div className="wrap program-closing-grid"><div><div className="eyebrow blue-eyebrow"><span /> O FUTURO COMEÇA AQUI</div><h2>Vamos construir<br />esse caminho <em>juntos.</em></h2></div><div><p>Descubra a nossa comunidade e saiba mais sobre o próximo passo para fazer parte da Gustave Eiffel.</p><Link className="button button-blue" href="/admissoes">CONHEÇA AS ADMISSÕES <ArrowRight size={17} /></Link></div></div></section>
  </main>;
}