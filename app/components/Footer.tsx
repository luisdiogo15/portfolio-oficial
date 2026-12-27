import { tr, type Language } from "../data/language";
export function Footer({ language }: { language: Language }) {
  return (
    <footer className="wrap footer">
      <span>© {new Date().getFullYear()} Luís Diogo</span>
      <span>{tr(language, "Desenvolvido na Madeira, Portugal.", "Built in Madeira, Portugal.")}</span>
      <a href="#home">{tr(language, "Voltar ao início", "Back to top")} ↑</a>
    </footer>
  );
}
