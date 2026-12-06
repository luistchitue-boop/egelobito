import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MessageCircle, School, UsersRound } from "lucide-react";

export const metadata: Metadata = {
  title: "Admissões | Complexo Escolar Privado Gustave Eiffel",
  description: "Saiba mais sobre admissões no Complexo Escolar Privado Gustave Eiffel, no Lobito, Angola, e descubra como conhecer a escola.",
  alternates: {
    canonical: "/admissoes",
  },
};

const questions = [
  { question: "Como posso obter informações sobre as admissões?", answer: "Os contactos da escola serão disponibilizados nesta página. Poderá então esclarecer as suas dúvidas diretamente com a equipa responsável." },
  { question: "Quais são os documentos necessários?", answer: "A escola informará os documentos necessários para cada candidatura. Os requisitos podem variar consoante o percurso do aluno." },
  { question: "Quando decorrem as inscrições?", answer: "Os prazos e a disponibilidade de vagas serão comunicados pela escola. Consulte esta página para futuras atualizações." },
  { question: "Posso conhecer a escola antes de me candidatar?", answer: "A informação sobre visitas e oportunidades para conhecer a escola será disponibilizada pela equipa de admissões." },
];

export default function AdmissionsPage() {
  return <main id="inicio" className="admissions-page">
    <nav className="admissions-subnav" aria-label="Nesta página"><div className="wrap"><span>ADMISSÕES</span><div><a href="#bem-vindos">Boas-vindas</a><a href="#caminho">O seu caminho</a><a href="#perguntas">Perguntas frequentes</a><a href="#contactos">Contactos <ArrowUpRight size={14} /></a></div></div></nav>

    <section className="admissions-welcome section-pad" id="bem-vindos"><div className="wrap admissions-welcome-grid">
      <div><div className="eyebrow blue-eyebrow"><span /> SEJAM BEM-VINDOS</div><h1>O próximo capítulo<br />começa <em>aqui.</em></h1></div>
      <div className="admissions-welcome-copy"><p className="admissions-lead">Uma escola é mais do que um lugar para aprender. É um lugar para pertencer.</p><p>Escolher uma escola é uma decisão importante para toda a família. Na Gustave Eiffel, acreditamos no potencial de cada aluno e no poder de uma comunidade que cresce em conjunto.</p><p>Queremos ajudá-lo a conhecer a nossa escola e a encontrar as informações de que precisa para dar o próximo passo com confiança.</p><a className="text-link" href="#caminho">DESCUBRA O CAMINHO <span><ArrowDown size={17} /></span></a></div>
    </div></section>

    <section className="admissions-path section-pad" id="caminho"><div className="wrap"><div className="section-heading"><div><div className="eyebrow blue-eyebrow"><span /> ESTAMOS AQUI PARA AJUDAR</div><h2>Uma jornada que<br />fazemos <em>em conjunto.</em></h2></div><p>Conheça a escola, esclareça as suas dúvidas e descubra como fazer parte da nossa comunidade.</p></div>
      <div className="path-grid"><article><span className="path-number">01</span><School size={30} strokeWidth={1.4} /><h3>Conheça a escola</h3><p>Descubra a nossa forma de ensinar, os nossos valores e a vida na Gustave Eiffel.</p><Link href="/#a-nossa-escola">A NOSSA ESCOLA <ArrowUpRight size={16} /></Link></article><article><span className="path-number">02</span><MessageCircle size={30} strokeWidth={1.4} /><h3>Esclareça as suas dúvidas</h3><p>Consulte as informações disponíveis e as respostas às perguntas mais frequentes.</p><a href="#perguntas">PERGUNTAS FREQUENTES <ArrowUpRight size={16} /></a></article><article><span className="path-number">03</span><UsersRound size={30} strokeWidth={1.4} /><h3>Prepare o próximo passo</h3><p>Os detalhes sobre candidaturas, vagas e documentação serão comunicados pela escola.</p><a href="#contactos">INFORMAÇÕES DE CONTACTO <ArrowUpRight size={16} /></a></article></div>
    </div></section>

    <section className="admissions-personal"><div className="admissions-personal-image" role="img" aria-label="Alunos a aprender em conjunto" /><div className="admissions-personal-copy"><div className="eyebrow light-eyebrow"><span /> UMA COMUNIDADE PARA A VIDA</div><h2>Há um lugar para<br />cada <em>sonho.</em></h2><p>Sabemos que cada aluno tem a sua própria história. É por isso que valorizamos uma educação próxima, feita de atenção, descoberta e oportunidades para crescer.</p><Link className="button button-outline" href="/#vida-escolar">DESCUBRA A VIDA ESCOLAR <ArrowUpRight size={17} /></Link></div></section>

    <section className="admissions-faq section-pad" id="perguntas"><div className="wrap faq-grid"><div><div className="eyebrow blue-eyebrow"><span /> INFORMAÇÕES ÚTEIS</div><h2>As suas perguntas,<br /><em>o nosso cuidado.</em></h2><p>Reunimos algumas orientações para ajudar a começar.</p></div><div className="faq-list">{questions.map(({ question, answer }) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div></section>

    <section className="admissions-closing"><div className="wrap admissions-closing-inner"><div><div className="eyebrow light-eyebrow"><span /> VAMOS COMEÇAR?</div><h2>O futuro constrói-se<br /><em>em comunidade.</em></h2></div><div><p>As informações oficiais de contacto e candidatura serão disponibilizadas pela escola em breve.</p><a href="#contactos">VER CONTACTOS <ArrowRight size={18} /></a></div></div></section>
  </main>;
}