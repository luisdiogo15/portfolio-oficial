import { Skills } from "./Skills";
import { tr, type Language } from "../data/language";

export function About({ language }: { language: Language }) {
  return (
    <section id="sobre" className="wrap section about-section" aria-labelledby="about-title">
      <div className="about-grid reveal">
        <div>
          <p className="eyebrow">{tr(language, "Sobre mim", "About me")}</p>
          <h2 id="about-title">{tr(language, "Aprender.", "Learn.")}<br />{tr(language, "Construir.", "Build.")}<br /><span>{tr(language, "Melhorar.", "Improve.")}</span></h2>
        </div>
        <div className="about-copy">
          <p className="about-lead">{tr(language, "Sou estudante de Engenharia Informática na Universidade da Madeira.", "I am a Computer Engineering student at the University of Madeira.")}</p>
          <p>{tr(language, "Tenho interesse em desenvolvimento full-stack, inteligência artificial e na criação de produtos digitais. Gosto de compreender o que acontece por trás de cada aplicação, desde a interface à API e à base de dados.", "I am interested in full-stack development, artificial intelligence and building digital products. I enjoy understanding how applications work, from the interface to the API and database.")}</p>
          <p>{tr(language, "Fora do código, gosto de treinar e de me desafiar a evoluir. O meu objetivo é continuar a aprender através de projetos reais, que resolvam problemas e sejam úteis para as pessoas.", "Outside of coding, I enjoy strength training and challenging myself to improve. My goal is to keep learning through real projects that solve problems and help people.")}</p>
          <div className="education"><span className="education-dot" aria-hidden="true">↳</span><div><strong>{tr(language, "Licenciatura em Engenharia Informática", "Bachelor's degree in Computer Engineering")}</strong><span>{tr(language, "Universidade da Madeira · Em curso", "University of Madeira · Ongoing")}</span></div></div>
        </div>
      </div>
      <Skills language={language} />
    </section>
  );
}
