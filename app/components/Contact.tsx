import { links } from "../data/siteContent";
import { tr, type Language } from "../data/language";
export function Contact({ language }: { language: Language }) {
  return (
    <section id="contacto" className="wrap section contact-section" aria-labelledby="contact-title">
      <div className="contact-panel reveal">
        <div>
          <p className="eyebrow">{tr(language, "Contacto", "Contact")}</p>
          <h2 id="contact-title">{tr(language, "Vamos", "Let's")}<br />{tr(language, "conversar", "talk")}<span>{tr(language, "?", ".")}</span></h2>
          <p>{tr(language, "Tens uma ideia, um projeto ou uma oportunidade? Envia-me uma mensagem.", "Have an idea, a project or an opportunity? Send me a message.")}</p>
        </div>
        <div className="contact-links">
          <a href={"mailto:" + links.email}><span><small>Email</small><strong>{links.email}</strong></span><b aria-hidden="true">↗</b></a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer"><span><small>{tr(language, "Rede profissional", "Professional network")}</small><strong>LinkedIn</strong></span><b aria-hidden="true">↗</b></a>
          <a href={links.github} target="_blank" rel="noopener noreferrer"><span><small>{tr(language, "Projetos e código", "Projects and code")}</small><strong>GitHub</strong></span><b aria-hidden="true">↗</b></a>
        </div>
      </div>
    </section>
  );
}
