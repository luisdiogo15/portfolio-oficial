import { links } from "../data/siteContent";

const areas = [
  { key: "web", label: "Web", tech: "React · Next.js", x: 50, y: 15, angle: -90, reach: 35, color: "#d2bcff" },
  { key: "apps", label: "Aplicações", tech: "TypeScript · PWA", x: 81, y: 37, angle: -23, reach: 34, color: "#9cbbff" },
  { key: "data", label: "Dados", tech: "PostgreSQL · MariaDB", x: 72, y: 79, angle: 53, reach: 36.4, color: "#86decb" },
  { key: "algorithms", label: "Algoritmos", tech: "C++ · BST", x: 28, y: 79, angle: 127, reach: 36.4, color: "#f4c77c" },
  { key: "games", label: "Jogos", tech: "Java · Greenfoot", x: 19, y: 37, angle: 203, reach: 34, color: "#ffa0b2" },
] as const;

function Ecosystem() {
  return (
    <div className="hero-art ecosystem-art" role="group" aria-label="O meu ecossistema de desenvolvimento">
      <div className="art-grid" aria-hidden="true" />
      <div className="ecosystem-heading"><span className="ecosystem-indicator" aria-hidden="true" />O meu ecossistema</div>
      <div className="ecosystem-map">
        <div className="ecosystem-ring" aria-hidden="true" />
        {areas.map((area, index) => (
          <span key={area.key} className="ecosystem-connection" aria-hidden="true" style={{ "--angle": `${area.angle}deg`, "--reach": `${area.reach}%`, "--node-color": area.color, "--delay": `${index * -.67}s` } as React.CSSProperties} />
        ))}
        <div className="ecosystem-core" aria-hidden="true"><strong>ld<span>.</span></strong></div>
        <ul className="ecosystem-nodes" aria-label="Áreas e tecnologias">
          {areas.map(area => (
            <li key={area.key} className="ecosystem-node" data-area={area.key} tabIndex={0} aria-label={`${area.label}: ${area.tech}`} style={{ "--node-x": `${area.x}%`, "--node-y": `${area.y}%`, "--node-color": area.color } as React.CSSProperties}>
              <span className={`ecosystem-icon ecosystem-icon-${area.key}`} aria-hidden="true">{area.key === "web" ? "</>" : area.key === "games" ? <><b>+</b><i>••</i></> : area.key === "algorithms" ? <><i /><i /><i /></> : <i />}</span>
              <strong>{area.label}</strong>
              <span className="ecosystem-tech" aria-hidden="true">{area.tech}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="ecosystem-caption">Da interface à lógica e aos dados.</div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="wrap hero" aria-labelledby="home-title">
      <div className="hero-copy">
        <p className="intro"><span className="status-dot" /> Luís Diogo <span className="intro-divider">/</span> Madeira, Portugal</p>
        <h1 id="home-title">Da ideia<br />ao <em>código.</em><br />Do código ao<br />produto.</h1>
        <p className="hero-description">Estudo Engenharia Informática na Universidade da Madeira. Gosto de criar aplicações úteis, perceber como funcionam e transformar problemas reais em software.</p>
        <div className="hero-actions">
          <a className="button primary" href="#projetos">Explorar projetos <span aria-hidden="true">↓</span></a>
          <a className="button secondary" href={links.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <Ecosystem />
    </section>
  );
}
