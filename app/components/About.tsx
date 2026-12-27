import { Skills } from "./Skills";
export function About() {
  return (
    <section id="sobre" className="wrap section about-section" aria-labelledby="about-title">
      <div className="about-grid reveal">
        <div>
          <p className="eyebrow">Sobre mim</p>
          <h2 id="about-title">Aprender.<br />Construir.<br /><span>Melhorar.</span></h2>
        </div>
        <div className="about-copy">
          <p className="about-lead">Sou estudante de Engenharia Informática na Universidade da Madeira.</p>
          <p>Tenho interesse em desenvolvimento full-stack, inteligência artificial e na criação de produtos digitais. Gosto de compreender o que acontece por trás de cada aplicação, desde a interface à API e à base de dados.</p>
          <p>Fora do código, gosto de treinar e de me desafiar a evoluir. O meu objetivo é continuar a aprender através de projetos reais, que resolvam problemas e sejam úteis para as pessoas.</p>
          <div className="education"><span className="education-dot" aria-hidden="true">↳</span><div><strong>Licenciatura em Engenharia Informática</strong><span>Universidade da Madeira · Em curso</span></div></div>
        </div>
      </div>
      <Skills />
    </section>
  );
}
