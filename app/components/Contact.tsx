import { links } from "../data/siteContent";
export function Contact() {
  return (
    <section id="contacto" className="wrap section contact-section" aria-labelledby="contact-title">
      <div className="contact-panel reveal">
        <div>
          <p className="eyebrow">Contacto</p>
          <h2 id="contact-title">Vamos<br />conversar<span>?</span></h2>
          <p>Tens uma ideia, um projeto ou uma oportunidade? Envia-me uma mensagem.</p>
        </div>
        <div className="contact-links">
          <a href={"mailto:" + links.email}><span><small>Email</small><strong>{links.email}</strong></span><b aria-hidden="true">↗</b></a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer"><span><small>Rede profissional</small><strong>LinkedIn</strong></span><b aria-hidden="true">↗</b></a>
          <a href={links.github} target="_blank" rel="noopener noreferrer"><span><small>Projetos e código</small><strong>GitHub</strong></span><b aria-hidden="true">↗</b></a>
        </div>
      </div>
    </section>
  );
}
