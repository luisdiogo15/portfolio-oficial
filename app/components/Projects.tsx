import { academic, featured, localiseProject, type Project } from "../data/siteContent";
import { AcademicPreview } from "./AcademicPreview";
import { tr, type Language } from "../data/language";

function FitTrackPreview({ language }: { language: Language }) {
  return (
    <div className="project-preview fit-cover" role="img" aria-label={tr(language, "Representação do treino FitTrack: séries confirmadas, tempo de treino, descanso e registo de repetições e carga. Dados de exemplo.", "FitTrack workout illustration: completed sets, workout duration, rest time, and rep and weight logging. Example data.")}>
      <div className="fit-cover-copy">
        <span className="cover-mono">{tr(language, "FitTrack / Treino", "FitTrack / Workout")}</span>
        <strong>{tr(language, "Cada série", "Every set")}<br />{tr(language, "conta.", "counts.")}</strong>
        <div className="fit-wave" aria-hidden="true">
          {[30, 42, 37, 56, 49, 75, 65, 87, 100].map((h,i) => <i key={i} style={{ "--h": h + "%", "--index": i } as React.CSSProperties} />)}
        </div>
        <small>{tr(language, "Registo de treino · dados fictícios", "Workout log · sample data")}</small>
      </div>
      <div className="fit-device">
        <div className="fit-device-top"><b>FitTrack<span>.</span></b><small>{tr(language, "Treino", "Workout")}</small></div>
        <div className="fit-session">
          <span>{tr(language, "Em curso", "In progress")}</span><strong>{tr(language, "Treino de força", "Strength training")}</strong>
          <div className="fit-stats"><div><small>{tr(language, "Séries confirmadas", "Sets completed")}</small><b className="fit-count">2 / 3</b></div><div><small>{tr(language, "Descanso", "Rest")}</small><b>01:30</b></div></div>
        </div>
        <div className="fit-set">
          <b>{tr(language, "Supino inclinado", "Incline press")}</b><span>{tr(language, "Série 3 · Por realizar", "Set 3 · Pending")}</span>
          <div className="fit-fields"><div><small>{tr(language, "Repetições", "Reps")}</small><strong>8</strong></div><div><small>{tr(language, "Carga (kg)", "Weight (kg)")}</small><strong>20</strong></div></div>
          <div className="fit-confirm">{tr(language, "Confirmar série 3", "Log set 3")} <span>✓</span></div>
        </div>
        <div className="fit-device-nav"><span>{tr(language, "Treino", "Workout")}</span><span>{tr(language, "Planos", "Plans")}</span><span>{tr(language, "Histórico", "History")}</span></div>
      </div>
    </div>
  );
}

function MadeiraPreview({ language }: { language: Language }) {
  return (
    <div className="project-preview madeira-cover" role="img" aria-label={tr(language, "Fotografia real da Ponta de São Lourenço utilizada no Madeira Tourist Guide, com representação do planeador e dos filtros do guia.", "A real photograph of Ponta de São Lourenço used in the Madeira Tourist Guide, alongside an illustration of the planner and filters.")}>
      <div className="madeira-photo" aria-hidden="true" />
      <div className="madeira-cover-title"><span>Madeira Tourist Guide</span><strong>{tr(language, "A Madeira", "Madeira")}<br />{tr(language, "ao teu ritmo.", "at your pace.")}</strong></div>
      <div className="madeira-planner">
        <span className="planner-heading">{tr(language, "Planear a minha viagem", "Plan my trip")}</span>
        <div className="planner-filter"><small>{tr(language, "Duração", "Duration")}</small><b>{tr(language, "4 dias", "4 days")}</b></div>
        <div className="planner-filter"><small>{tr(language, "Interesses", "Interests")}</small><b>{tr(language, "Natureza", "Nature")}</b></div>
        <div className="planner-filter"><small>{tr(language, "Transporte", "Transport")}</small><b>{tr(language, "Sem carro", "No car")}</b></div>
        <div className="planner-result"><span>{tr(language, "Roteiro personalizado", "Custom itinerary")}</span><b>{tr(language, "Ver roteiro →", "View itinerary →")}</b></div>
      </div>
      <span className="visual-note">{tr(language, "Ponta de São Lourenço · Colin Watts / Unsplash · roteiro ilustrativo", "Ponta de São Lourenço · Colin Watts / Unsplash · example itinerary")}</span>
    </div>
  );
}

function TechTags({ stack, language }: { stack: string[]; language: Language }) {
  return <ul className="tags" aria-label={tr(language, "Tecnologias", "Technologies")}>{stack.map(tech => <li key={tech}>{tech}</li>)}</ul>;
}

function Details({ project, language }: { project: Project; language: Language }) {
  return <details className="project-details"><summary>{tr(language, "Notas técnicas", "Technical notes")} <span aria-hidden="true">+</span></summary><p>{project.details}</p></details>;
}

export function Projects({ language }: { language: Language }) {
  return (
    <section id="projetos" className="wrap section" aria-labelledby="projects-title">
      <div className="section-heading reveal">
        <div><h2 id="projects-title">{tr(language, "Projetos selecionados", "Selected projects")}</h2></div>
        <p>{tr(language, "Projetos pessoais em desenvolvimento.", "Personal projects in development.")}</p>
      </div>
      <div className="featured-grid">
        {featured.map(item => localiseProject(item, language)).map(project => (
          <article className="featured-card reveal" data-visual={project.visual} key={project.title}>
            {project.visual === "fittrack" ? <FitTrackPreview language={language} /> : <MadeiraPreview language={language} />}
            <div className="project-content">
              <p className="project-status"><span className="status-dot" />{project.status}</p>
              <h3>{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>
              <TechTags stack={project.stack} language={language} />
              <Details project={project} language={language} />
            </div>
          </article>
        ))}
      </div>
      <div className="section-heading academic-heading reveal">
        <div><h2>{tr(language, "Projetos académicos", "Academic projects")}</h2></div>
        <a className="text-link" href="https://github.com/luisdiogo15?tab=repositories" target="_blank" rel="noopener noreferrer">{tr(language, "Repositórios públicos", "Public repositories")} <span aria-hidden="true">↗</span></a>
      </div>
      <div className="academic-grid">
        {academic.map(item => localiseProject(item, language)).map(project => (
          <article className="academic-card reveal" data-visual={project.visual} key={project.title}>
            <AcademicPreview visual={project.visual} language={language} />
            <div className="academic-content">
              <p className="academic-status">{project.status}</p>
              <h3>{project.title}</h3>
              <p className="academic-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>
              <TechTags stack={project.stack} language={language} />
              <Details project={project} language={language} />
              {project.url && <a className="text-link code-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={tr(language, "Ver código de ", "View source code for ") + project.title}>{tr(language, "Ver código", "View code")} <span aria-hidden="true">↗</span></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
