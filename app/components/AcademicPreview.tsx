import { BrandMark } from "./BrandMark";
import type { Project } from "../data/siteContent";
import { tr, type Language } from "../data/language";

function GameScene({ language }: { language: Language }) {
  return (
    <>
      <div className="game-hud"><span><i /> ZIG</span><span><i /> ZAG</span></div>
      <div className="game-world">
        <div className="game-platform platform-left" />
        <div className="game-platform platform-middle" />
        <div className="game-platform platform-right" />
        <div className="game-exit"><i /></div>
        <div className="game-agent zig"><i /><b /></div>
        <div className="game-agent zag"><i /><b /></div>
      </div>
      <div className="game-footer"><span>{tr(language, "Cooperação", "Cooperation")}</span><span>{tr(language, "3 níveis", "3 levels")}</span></div>
    </>
  );
}

function MarketScene({ language }: { language: Language }) {
  return (
    <>
      <div className="market-chain">
        <div className="stock-stage"><span>{tr(language, "Armazém", "Warehouse")}</span><div className="stock-shelf">{Array.from({ length: 6 }, (_, index) => <i key={index} />)}</div></div>
        <div className="market-connector"><i /></div>
        <div className="stock-stage"><span>{tr(language, "Setor", "Dept.")}</span><div className="sector-shelf"><i /><i /><i /></div></div>
        <div className="market-connector second-connector"><i /></div>
        <div className="sale-stage"><span>{tr(language, "Vendas · BST", "Sales · BST")}</span><div className="sale-tree"><b>5</b><i /><i /><em>3</em><em>8</em></div></div>
      </div>
      <div className="market-cycle"><span>{tr(language, "Ciclo · +10 produtos", "Cycle · +10 items")}</span><div><i /></div><span>{tr(language, "Venda", "Sale")}</span></div>
    </>
  );
}

const formation = [[11, 50], [30, 15], [30, 38], [30, 62], [30, 85], [59, 15], [59, 38], [59, 62], [59, 85], [83, 33], [83, 67]];

function FootballScene({ language }: { language: Language }) {
  return (
    <>
      <div className="football-header"><strong>EDA FC</strong><span>1–4–4–2</span></div>
      <div className="football-pitch">
        <div className="pitch-midline" /><div className="pitch-circle" /><div className="pitch-box pitch-box-left" /><div className="pitch-box pitch-box-right" />
        {formation.map(([left, top], index) => <i key={index} className={index > 8 ? "pitch-player striker" : "pitch-player"} style={{ left: `${left}%`, top: `${top}%`, "--player-index": index } as React.CSSProperties} />)}
        <div className="pitch-ball" />
      </div>
      <div className="football-footer"><span><i /> {tr(language, "Onze titular", "Starting XI")}</span><span>{tr(language, "Época · 34 jornadas", "Season · 34 fixtures")}</span></div>
    </>
  );
}

function AirportScene({ language }: { language: Language }) {
  return (
    <>
      <div className="airport-header"><strong>{tr(language, "Operações", "Operations")}</strong><span><i /> {tr(language, "Estado da pista", "Runway status")}</span></div>
      <div className="airport-terminal"><div /><div /><div /><div /></div>
      <div className="airport-gates"><span>A1</span><span>A2</span><span>A3</span></div>
      <div className="airport-taxiway" />
      <div className="airport-runway"><i /><b>09</b><b>27</b></div>
      <div className="airport-aircraft" />
      <div className="airport-footer"><span>{tr(language, "Aterragem", "Landing")}</span><span>→</span><span>{tr(language, "Porta", "Gate")}</span><span>→</span><span>{tr(language, "Partida", "Departure")}</span></div>
    </>
  );
}

function ClinicScene({ language }: { language: Language }) {
  return (
    <>
      <div className="clinic-flow">
        <div className="clinic-form"><strong>{tr(language, "Avaliação", "Assessment")}</strong><div><i /> Item</div><div><i /> Subitem</div><div><i /> {tr(language, "Valor", "Value")}</div><b>{tr(language, "Guardar", "Save")} <span>→</span></b></div>
        <div className="clinic-connection clinic-in"><i /></div>
        <div className="clinic-database"><div className="db-cylinder"><i /><i /><i /></div><strong>MariaDB</strong></div>
        <div className="clinic-connection clinic-out"><i /></div>
        <div className="clinic-result"><strong>{tr(language, "Registos", "Records")}</strong><div className="clinic-table"><i /><i /><i /><i /><i /><i /></div><b><span>✓</span> {tr(language, "Guardado", "Saved")}</b></div>
      </div>
      <div className="clinic-footer"><span>{tr(language, "Avaliação", "Assessment")}</span><span>SQL</span><span>{tr(language, "Pesquisa", "Search")}</span></div>
    </>
  );
}

function PortfolioScene({ language }: { language: Language }) {
  return (
    <>
      <div className="portfolio-editor"><div className="editor-bar"><i /><i /><i /><span>page.tsx</span></div><div className="editor-code"><span><i /> <b>function</b> Page() {"{"}</span><span className="indent">return (</span><span className="indent-two">&lt;Project /&gt;</span><span className="indent">);</span><span>{"}"}</span><b className="editor-cursor" /></div></div>
      <div className="portfolio-browser"><div className="browser-bar"><i /><i /><i /><span>{tr(language, "Portefólio", "Portfolio")}</span></div><div className="browser-hero"><span /><span /><div className="browser-monogram"><BrandMark /></div></div><div className="browser-projects"><i /><i /><i /></div></div>
      <div className="portfolio-footer"><span>React</span><span>→</span><span>Interface</span></div>
    </>
  );
}

const scenes = {
  game: { Scene: GameScene, label: { pt: "Representação minimalista de ZIG e ZAG, dois agentes a saltar entre plataformas em direção à saída.", en: "A minimalist depiction of ZIG and ZAG, two agents jumping between platforms towards the exit." } },
  market: { Scene: MarketScene, label: { pt: "Ilustração da reposição de produtos do armazém para o setor e do registo de vendas numa árvore binária de pesquisa.", en: "Illustration of inventory restocking from the warehouse to a department and recording sales in a binary search tree." } },
  football: { Scene: FootballScene, label: { pt: "Ilustração do onze titular do EDA FC numa formação 1–4–4–2.", en: "Illustration of the EDA FC starting eleven in a 1–4–4–2 formation." } },
  airport: { Scene: AirportScene, label: { pt: "Ilustração do percurso de um avião entre a pista e as portas de embarque.", en: "Illustration of an aircraft travelling between the runway and boarding gates." } },
  clinic: { Scene: ClinicScene, label: { pt: "Ilustração do fluxo de uma avaliação: entrada de dados, gravação em MariaDB e consulta de registos fictícios.", en: "Illustration of an assessment workflow: data entry, MariaDB persistence and retrieval of sample records." } },
  portfolio: { Scene: PortfolioScene, label: { pt: "Ilustração da transformação de código React numa interface web.", en: "Illustration of React code turning into a web interface." } },
};

export function AcademicPreview({ visual, language }: { visual: Project["visual"]; language: Language }) {
  if (visual === "fittrack" || visual === "madeira") return null;
  const { Scene, label } = scenes[visual];
  return <div className={`academic-preview preview-${visual}`} role="img" aria-label={label[language]}><Scene language={language} /></div>;
}
