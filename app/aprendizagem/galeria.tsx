"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

// Acrescente aqui as fotografias da galeria, com a respetiva descrição.
const photos = [
  { src: "/aprendizagem.jpeg", alt: "Grupo de alunos e professores reunidos ao ar livre" },
  { src: "/aprendizagem1.jpeg", alt: "Alunos a observar materiais numa sala de atividades" },
  { src: "/aprendizagem2.jpeg", alt: "Alunos a observar um modelo de anatomia humana" },
  { src: "/aprendizagem3.jpeg", alt: "Alunos e profissionais reunidos numa sala de aprendizagem" },
  { src: "/aprendizagem4.jpeg", alt: "Alunos a acompanhar uma explicação junto de equipamentos de laboratório" },
  { src: "/aprendizagem5.jpeg", alt: "Alunos reunidos numa sala de atividades" },
];

export function Galeria() {
  const [current, setCurrent] = useState(0);
  const hasMultiplePhotos = photos.length > 1;

  function move(direction: number) {
    setCurrent((index) => (index + direction + photos.length) % photos.length);
  }

  return (
    <section className="program-banner" aria-label="Galeria de aprendizagem" aria-roledescription="carrossel">
      <div className="program-banner-image" role="img" aria-label={photos[current].alt} style={{ backgroundImage: `linear-gradient(0deg, rgba(10,33,74,.65), transparent 65%), url("${photos[current].src}")` }} />
      <div className="wrap program-banner-caption"><span>APRENDER · CRESCER · TRANSFORMAR</span></div>
      <button className="gallery-arrow gallery-arrow-previous" type="button" aria-label="Fotografia anterior" disabled={!hasMultiplePhotos} onClick={() => move(-1)}><ArrowLeft size={22} aria-hidden="true" /></button>
      <button className="gallery-arrow gallery-arrow-next" type="button" aria-label="Fotografia seguinte" disabled={!hasMultiplePhotos} onClick={() => move(1)}><ArrowRight size={22} aria-hidden="true" /></button>
      <span className="gallery-status" aria-live="polite">Fotografia {current + 1} de {photos.length}: {photos[current].alt}</span>
    </section>
  );
}