import { ThemeToggle } from "./ThemeToggle";
import { links } from "../data/siteContent";

export function NavBar() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#projetos">Saltar para os projetos</a>
      <nav className="wrap nav" aria-label="Navegação principal">
        <a className="brand" href="#home" aria-label="Luís Diogo — início">
          <span className="brand-mark" aria-hidden="true">ld<span>.</span></span>
          <span className="brand-name">Luís Diogo</span>
        </a>
        <div className="nav-links">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contacto">Contacto</a>
        </div>
        <div className="nav-actions">
          <a className="nav-github" href={links.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
