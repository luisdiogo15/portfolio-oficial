import { BrandMark } from "./BrandMark";
import { links } from "../data/siteContent";
import { tr, type Language } from "../data/language";

const areas = [
  { id: "web", pt: "Web", en: "Web" },
  { id: "games", pt: "Jogos", en: "Games" },
  { id: "apps", pt: "Aplicações", en: "Apps" },
  { id: "algorithms", pt: "Algoritmos", en: "Algorithms" },
  { id: "data", pt: "Dados", en: "Data" },
] as const;

function Ecosystem({ language }: { language: Language }) {
  return (
    <div className="ecosystem" role="img" aria-label={tr(language, "O meu ecossistema: Web, jogos, aplicações, algoritmos e dados, áreas interligadas dos meus projetos.", "My ecosystem: web, games, apps, algorithms and data, interconnected areas of my projects.")}>
      <p className="ecosystem-heading"><span /> {tr(language, "O meu ecossistema", "My ecosystem")}</p>
      <div className="ecosystem-graph" aria-hidden="true">
        <div className="ecosystem-orbit" />
        {areas.map((area) => (
          <div className={`ecosystem-link area-${area.id}`} key={area.id}><i /></div>
        ))}
        <div className="ecosystem-core"><BrandMark /></div>
        {areas.map((area) => (
          <div className={`ecosystem-node area-${area.id}`} key={area.id}>
            <span className={`ecosystem-icon icon-${area.id}`}>
              {area.id === "web" && <span>&lt;/&gt;</span>}
              {area.id === "games" && <><b>+</b><i /></>}
              {area.id === "apps" && <i />}
              {area.id === "algorithms" && <><i /><i /><i /></>}
              {area.id === "data" && <><i /><i /></>}
            </span>
            <strong>{area[language]}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero({ language }: { language: Language }) {
  return (
    <section id="home" className="wrap hero ecosystem-hero" aria-labelledby="home-title">
      <div className="hero-copy">
        <p className="intro"><span className="identity-rule" /> Madeira, Portugal</p>
        <h1 id="home-title">Luís Diogo<span className="hero-dot">.</span></h1>
        <p className="hero-role">{tr(language, "Estudante de Engenharia Informática", "Computer Engineering student")}</p>
        <p className="hero-description">{tr(language, "Estudo na Universidade da Madeira. Gosto de tecnologia, programação e de criar aplicações úteis.", "I study at the University of Madeira. I enjoy technology, programming and building useful applications.")}</p>
        <div className="hero-actions">
          <a className="button primary" href="#projetos">{tr(language, "Explorar projetos", "Explore projects")} <span aria-hidden="true">↓</span></a>
          <a className="button secondary" href={links.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <Ecosystem language={language} />
    </section>
  );
}
