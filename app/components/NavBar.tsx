import { BrandMark } from "./BrandMark";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { links } from "../data/siteContent";
import { tr, type Language } from "../data/language";

export function NavBar({ language }: { language: Language }) {
  return (
    <header className="site-header">
      <a className="skip-link" href="#projetos">{tr(language, "Saltar para os projetos", "Skip to projects")}</a>
      <nav className="wrap nav" aria-label={tr(language, "Navegação principal", "Main navigation")}>
        <a className="brand" href="#home" aria-label={tr(language, "Luís Diogo — início", "Luís Diogo — home")}>
          <span className="brand-mark" aria-hidden="true"><BrandMark /></span>
          <span className="brand-name">Luís Diogo</span>
        </a>
        <div className="nav-links">
          <a href="#projetos">{tr(language, "Projetos", "Projects")}</a>
          <a href="#sobre">{tr(language, "Sobre", "About")}</a>
          <a href="#contacto">{tr(language, "Contacto", "Contact")}</a>
        </div>
        <div className="nav-actions">
          <a className="nav-github" href={links.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <div className="language-switch" role="group" aria-label={tr(language, "Idioma", "Language")}>
            <Link href="/pt" hrefLang="pt-PT" lang="pt-PT" data-language="pt" aria-label="Português" aria-current={language === "pt" ? "page" : undefined}>PT</Link>
            <Link href="/" hrefLang="en" lang="en" data-language="en" aria-label="English" aria-current={language === "en" ? "page" : undefined}>EN</Link>
          </div>
          <ThemeToggle language={language} />
        </div>
      </nav>
    </header>
  );
}
