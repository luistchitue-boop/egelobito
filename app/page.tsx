import type { Metadata } from "next";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, GraduationCap, Heart } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Complexo Escolar Privado Gustave Eiffel | Escola no Lobito",
  description: "Conheça o Complexo Escolar Privado Gustave Eiffel, no Lobito, Angola: uma comunidade para aprender, crescer e construir o futuro.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main id="inicio">

      <section className="hero" aria-label="Bem-vindo à Gustave Eiffel">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <div className="eyebrow hero-eyebrow"><span /> BEM-VINDOS À GUSTAVE EIFFEL</div>
          <h1>O futuro começa<br /><em>aqui.</em></h1>
          <p>Um lugar para descobrir talentos, cultivar sonhos e crescer com propósito.</p>
          <a className="button button-white" href="#a-nossa-escola">CONHEÇA A NOSSA ESCOLA <ArrowUpRight size={17} /></a>
        </div>
        <div className="hero-bottom wrap"><span>EDUCAR PARA TRANSFORMAR</span><a href="#a-nossa-escola" aria-label="Descer para conhecer a escola"><ArrowDown size={18} /></a><span>GUSTAVE <i /> EIFFEL</span></div>
        <div className="hero-side">APRENDER · CRESCER · TRANSFORMAR</div>
      </section>

      <section className="intro section-pad" id="a-nossa-escola">
        <div className="wrap intro-grid">
          <div><div className="eyebrow blue-eyebrow"><span /> UMA ESCOLA, MUITAS POSSIBILIDADES</div><h2>Um mundo de<br />possibilidades <em>começa<br />com educação.</em></h2></div>
          <div className="intro-copy"><span className="quote-mark">“</span><p>Acreditamos que cada aluno tem algo extraordinário para oferecer ao mundo.</p><p className="body-copy">No Complexo Escolar Privado Gustave Eiffel, aprender vai além da sala de aula. Construímos, juntos, uma comunidade onde a curiosidade é incentivada, os valores ganham vida e cada conquista abre caminho para o futuro.</p><a className="text-link" href="#aprendizagem">DESCUBRA A NOSSA ESSÊNCIA <span><ArrowUpRight size={17} /></span></a></div>
        </div>
        <div className="wrap values-row"><div><span>01</span><strong>Conhecimento</strong><small>Para ir mais longe.</small></div><div><span>02</span><strong>Carácter</strong><small>Para fazer a diferença.</small></div><div><span>03</span><strong>Comunidade</strong><small>Para crescermos juntos.</small></div></div>
      </section>

      <section className="learning section-pad" id="aprendizagem">
        <div className="wrap"><div className="section-heading"><div><div className="eyebrow blue-eyebrow"><span /> APRENDER COM PROPÓSITO</div><h2>Uma educação para<br /><em>toda a vida.</em></h2></div><p>Cada etapa é uma nova oportunidade para explorar, criar e desenvolver o potencial de cada aluno.</p></div>
          <div className="learning-grid">
            <article className="learning-card card-one"><div className="card-overlay" /><div className="card-content"><span>01 / DESCOBRIR</span><BookOpen size={29} strokeWidth={1.4} /><h3>Aprender com<br />curiosidade</h3><p>O primeiro passo para um mundo de descobertas.</p></div><Link href="/aprendizagem#descobrir" aria-label="Saiba mais sobre a aprendizagem"><ArrowUpRight size={20} /></Link></article>
            <article className="learning-card card-two"><div className="card-overlay" /><div className="card-content"><span>02 / CRESCER</span><GraduationCap size={30} strokeWidth={1.4} /><h3>Crescer com<br />confiança</h3><p>Conhecimento e valores para construir novos caminhos.</p></div><Link href="/aprendizagem#crescer" aria-label="Saiba mais sobre o crescimento dos alunos"><ArrowUpRight size={20} /></Link></article>
            <article className="learning-card card-three"><div className="card-overlay" /><div className="card-content"><span>03 / PERTENCER</span><Heart size={28} strokeWidth={1.4} /><h3>Fazer parte de<br />algo maior</h3><p>Uma comunidade que aprende e evolui em conjunto.</p></div><a href="#vida-escolar" aria-label="Saiba mais sobre a comunidade escolar"><ArrowUpRight size={20} /></a></article>
          </div>
          <div className="learning-note"><span>UMA JORNADA FEITA À MEDIDA DE CADA SONHO.</span><a href="#vida-escolar">CONHEÇA A VIDA NA EIFFEL <ArrowRight size={17} /></a></div>
        </div>
      </section>

      <section className="community" id="vida-escolar"><div className="community-image"><div className="image-label"><span>MAIS DO QUE UMA ESCOLA</span><strong>Somos uma<br />comunidade.</strong></div></div><div className="community-copy"><div className="eyebrow light-eyebrow"><span /> A VIDA NA GUSTAVE EIFFEL</div><h2>Aqui, cada<br />história <em>importa.</em></h2><p>É nos encontros, nas descobertas e nas pequenas conquistas de todos os dias que criamos memórias para a vida.</p><p>Juntos, fazemos da escola um lugar de pertença, respeito e inspiração.</p><a className="button button-outline" href="#admissoes">VENHA FAZER PARTE <ArrowUpRight size={17} /></a><div className="community-index">GUSTAVE EIFFEL <span> / </span> UMA COMUNIDADE PARA A VIDA</div></div></section>

      <section className="admissions section-pad" id="admissoes"><div className="wrap admissions-inner"><div><div className="eyebrow blue-eyebrow"><span /> O PRÓXIMO CAPÍTULO COMEÇA AQUI</div><h2>Grandes futuros<br />começam <em>juntos.</em></h2></div><div><p>À procura de uma escola onde o seu educando possa aprender, crescer e pertencer? Estamos prontos para vos receber.</p><a className="button button-blue" href="/admissoes">DESCUBRA AS ADMISSÕES <ArrowUpRight size={17} /></a></div></div></section>

    </main>
  );
}