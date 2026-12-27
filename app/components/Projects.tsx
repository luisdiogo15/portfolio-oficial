import { academic, featured, type Project } from "../data/siteContent";

function FitTrackPreview() {
  return (
    <div className="project-preview fit-preview" aria-label="Ilustração conceptual da aplicação FitTrack" role="img">
      <div className="fit-window">
        <div className="mock-top"><strong>fit<span>track.</span></strong><span>Treino</span></div>
        <div className="mock-caption">A tua evolução</div>
        <div className="mock-chart">
          {[32, 45, 37, 64, 53, 78, 91].map((value, i) => <i key={i} style={{ "--bar-height": value + "%" } as React.CSSProperties} />)}
        </div>
        <div className="mock-axis"><span>Seg</span><span>Ter</span><span>Qua</span><span>Qui</span><span>Sex</span><span>Sáb</span><span>Dom</span></div>
        <div className="mock-workout"><span>Treino de hoje</span><strong>Upper body</strong><small>Exercícios · séries · cargas</small></div>
      </div>
      <div className="fit-phone">
        <div className="phone-notch" />
        <span className="phone-label">O teu treino</span>
        <strong>Push day</strong>
        <div className="phone-line"><span>Supino inclinado</span><b>3 × 8</b></div>
        <div className="phone-line"><span>Press militar</span><b>3 × 10</b></div>
        <div className="phone-line"><span>Elevações laterais</span><b>3 × 12</b></div>
        <div className="phone-button">Registar série <span>+</span></div>
      </div>
      <span className="visual-note">Ilustração conceptual · dados fictícios</span>
    </div>
  );
}

function MadeiraPreview() {
  return (
    <div className="project-preview madeira-preview" role="img" aria-label="Ilustração conceptual de um guia turístico com roteiro de Madeira">
      <div className="guide-window">
        <div className="guide-map">
          <div className="map-land">
            {Array.from({ length: 6 }, (_, index) => <span className="map-contour" key={index} style={{ "--i": index } as React.CSSProperties} />)}
            <span className="map-pin pin-one" />
            <span className="map-pin pin-two" />
            <span className="map-pin pin-three" />
          </div>
          <span className="map-name">MADEIRA</span>
          <span className="map-compass">N ↑</span>
        </div>
        <div className="guide-panel">
          <span className="guide-kicker">O teu roteiro</span>
          <strong>3 dias na ilha</strong>
          <div className="itinerary"><i /><div><b>Funchal</b><small>Cidade e cultura</small></div></div>
          <div className="itinerary"><i /><div><b>Encumeada</b><small>Montanha e natureza</small></div></div>
          <div className="itinerary"><i /><div><b>Porto Moniz</b><small>Costa e paisagem</small></div></div>
          <span className="guide-button">Explorar roteiro →</span>
        </div>
      </div>
      <span className="visual-note">Ilustração conceptual · roteiro ilustrativo</span>
    </div>
  );
}

function TechTags({ stack }: { stack: string[] }) {
  return <ul className="tags" aria-label="Tecnologias">{stack.map(tech => <li key={tech}>{tech}</li>)}</ul>;
}

function Details({ project }: { project: Project }) {
  return <details className="project-details"><summary>Notas técnicas <span aria-hidden="true">+</span></summary><p>{project.details}</p></details>;
}

const symbols: Record<Project["visual"], string> = {
  fittrack: "↗", madeira: "⌖", game: "◈", market: "▦", football: "◎", airport: "✈", clinic: "✚", portfolio: "&lt;/&gt;",
};

export function Projects() {
  return (
    <section id="projetos" className="wrap section" aria-labelledby="projects-title">
      <div className="section-heading reveal">
        <div><p className="eyebrow">Projetos pessoais</p><h2 id="projects-title">Em construção<span>.</span></h2></div>
        <p>Ideias que se transformam em aplicações. O que estou a desenvolver e o que aprendi pelo caminho.</p>
      </div>
      <div className="featured-grid">
        {featured.map(project => (
          <article className="featured-card reveal" key={project.title}>
            {project.visual === "fittrack" ? <FitTrackPreview /> : <MadeiraPreview />}
            <div className="project-content">
              <p className="project-status"><span className="status-dot" />{project.status}</p>
              <h3>{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>
              <TechTags stack={project.stack} />
              <Details project={project} />
            </div>
          </article>
        ))}
      </div>
      <div className="section-heading academic-heading reveal">
        <div><p className="eyebrow">Universidade e outros projetos</p><h2>Mais trabalho<span>.</span></h2></div>
        <a className="text-link" href="https://github.com/luisdiogo15?tab=repositories" target="_blank" rel="noopener noreferrer">Repositórios públicos <span aria-hidden="true">↗</span></a>
      </div>
      <div className="academic-grid">
        {academic.map(project => (
          <article className="academic-card reveal" key={project.title}>
            <div className="academic-card-top">
              <span className={"project-symbol symbol-" + project.visual} aria-hidden="true">{project.visual === "portfolio" ? "</>" : symbols[project.visual]}</span>
              {project.url && <a className="project-arrow" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={"Ver código de " + project.title}>↗</a>}
            </div>
            <p className="academic-status">{project.status}</p>
            <h3>{project.title}</h3>
            <p className="academic-subtitle">{project.subtitle}</p>
            <p className="project-description">{project.description}</p>
            <TechTags stack={project.stack} />
            <Details project={project} />
            {project.url && <a className="text-link code-link" href={project.url} target="_blank" rel="noopener noreferrer">Ver código <span aria-hidden="true">↗</span></a>}
          </article>
        ))}
      </div>
    </section>
  );
}
