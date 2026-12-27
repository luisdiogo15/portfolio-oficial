import type { Project } from "../data/siteContent";

function GameScene() {
  return (
    <>
      <div className="game-hud"><span><i /> ZIG</span><span><i /> ZAG</span></div>
      <div className="game-world">
        <div className="game-building building-one" /><div className="game-building building-two" /><div className="game-building building-three" />
        <div className="game-platform platform-left" /><div className="game-platform platform-right" />
        <div className="game-platform platform-moving" /><div className="game-track" />
        <div className="game-switch" /><div className="game-agent zig"><i /><b /></div><div className="game-agent zag"><i /><b /></div>
        <div className="game-door"><i /></div><div className="game-floor" />
      </div>
      <div className="game-controls"><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span><span><kbd>↑</kbd><kbd>←</kbd><kbd>↓</kbd><kbd>→</kbd></span></div>
    </>
  );
}

function MarketScene() {
  return (
    <>
      <div className="market-chain">
        <div className="stock-stage"><span>Armazém</span><div className="stock-shelf">{Array.from({ length: 6 }, (_, index) => <i key={index} />)}</div></div>
        <div className="market-connector"><i /></div>
        <div className="stock-stage"><span>Setor</span><div className="sector-shelf"><i /><i /><i /></div></div>
        <div className="market-connector second-connector"><i /></div>
        <div className="sale-stage"><span>Vendas · BST</span><div className="sale-tree"><b>5</b><i /><i /><em>3</em><em>8</em></div></div>
      </div>
      <div className="market-cycle"><span>Reposição</span><div><i /></div><span>Venda</span></div>
    </>
  );
}

const formation = [[11, 50], [30, 15], [30, 38], [30, 62], [30, 85], [59, 15], [59, 38], [59, 62], [59, 85], [83, 33], [83, 67]];

function FootballScene() {
  return (
    <>
      <div className="football-header"><strong>EDA FC</strong><span>1–4–4–2</span></div>
      <div className="football-pitch">
        <div className="pitch-midline" /><div className="pitch-circle" /><div className="pitch-box pitch-box-left" /><div className="pitch-box pitch-box-right" />
        {formation.map(([left, top], index) => <i key={index} className={index > 8 ? "pitch-player striker" : "pitch-player"} style={{ left: `${left}%`, top: `${top}%`, "--player-index": index } as React.CSSProperties} />)}
        <div className="pitch-ball" />
      </div>
      <div className="football-footer"><span><i /> Onze titular</span><span>Próxima jornada →</span></div>
    </>
  );
}

function AirportScene() {
  return (
    <>
      <div className="airport-header"><strong>Operações</strong><span><i /> Estado da pista</span></div>
      <div className="airport-terminal"><div /><div /><div /><div /></div>
      <div className="airport-gates"><span>A1</span><span>A2</span><span>A3</span></div>
      <div className="airport-taxiway" />
      <div className="airport-runway"><i /><b>09</b><b>27</b></div>
      <div className="airport-aircraft" />
      <div className="airport-footer"><span>Aterragem</span><span>→</span><span>Porta</span><span>→</span><span>Partida</span></div>
    </>
  );
}

function ClinicScene() {
  return (
    <>
      <div className="clinic-flow">
        <div className="clinic-form"><strong>Avaliação</strong><div><i /> Item</div><div><i /> Valor</div><b>Guardar <span>→</span></b></div>
        <div className="clinic-connection clinic-in"><i /></div>
        <div className="clinic-database"><div className="db-cylinder"><i /><i /><i /></div><strong>MariaDB</strong></div>
        <div className="clinic-connection clinic-out"><i /></div>
        <div className="clinic-result"><strong>Registos</strong><div className="clinic-table"><i /><i /><i /><i /><i /><i /></div><b><span>✓</span> Guardado</b></div>
      </div>
      <div className="clinic-footer"><span>Entrada</span><span>SQL</span><span>Consulta</span></div>
    </>
  );
}

function PortfolioScene() {
  return (
    <>
      <div className="portfolio-editor"><div className="editor-bar"><i /><i /><i /><span>page.tsx</span></div><div className="editor-code"><span><i /> <b>function</b> Page() {"{"}</span><span className="indent">return (</span><span className="indent-two">&lt;Project /&gt;</span><span className="indent">);</span><span>{"}"}</span><b className="editor-cursor" /></div></div>
      <div className="portfolio-browser"><div className="browser-bar"><i /><i /><i /><span>Portefólio</span></div><div className="browser-hero"><span /><span /><b>LD<span>.</span></b></div><div className="browser-projects"><i /><i /><i /></div></div>
      <div className="portfolio-footer"><span>React</span><span>→</span><span>Interface</span></div>
    </>
  );
}

const scenes = {
  game: { Scene: GameScene, label: "Ilustração de dois agentes que cooperam num percurso de plataformas, com os controlos WASD e setas." },
  market: { Scene: MarketScene, label: "Ilustração da reposição de produtos do armazém para o setor e do registo de vendas numa árvore binária de pesquisa." },
  football: { Scene: FootballScene, label: "Ilustração do onze titular do EDA FC numa formação 1–4–4–2." },
  airport: { Scene: AirportScene, label: "Ilustração do percurso de um avião entre a pista e as portas de embarque." },
  clinic: { Scene: ClinicScene, label: "Ilustração do fluxo de uma avaliação: entrada de dados, gravação em MariaDB e consulta de registos fictícios." },
  portfolio: { Scene: PortfolioScene, label: "Ilustração da transformação de código React numa interface web." },
};

export function AcademicPreview({ visual }: { visual: Project["visual"] }) {
  if (visual === "fittrack" || visual === "madeira") return null;
  const { Scene, label } = scenes[visual];
  return <div className={`academic-preview preview-${visual}`} role="img" aria-label={label}><Scene /></div>;
}
