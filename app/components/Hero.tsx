import { links } from "../data/siteContent";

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
      <div className="hero-art" aria-hidden="true">
        <div className="art-grid" />
        <div className="orbit-system">
          {Array.from({ length: 10 }, (_, index) => <span className="orbit" style={{ "--i": index } as React.CSSProperties} key={index} />)}
          <div className="orbit-core"><span>ld<span>.</span></span></div>
          <div className="orbit-satellite" />
        </div>
        <div className="art-coordinate"><span>32.65° N</span><span>16.91° W</span></div>
        <div className="art-caption"><span className="art-cross">✳</span> A construir a partir da Madeira.</div>
      </div>
    </section>
  );
}
