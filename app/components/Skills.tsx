import { localiseSkills } from "../data/siteContent";
import { tr, type Language } from "../data/language";
export function Skills({ language }: { language: Language }) {
  return (
    <div id="skills" className="skills-block reveal">
      <h3>{tr(language, "Ferramentas e tecnologias", "Tools and technologies")}</h3>
      <div className="skills-grid">
        {localiseSkills(language).map(group => <div key={group.title}><h4>{group.title}</h4><ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}
      </div>
    </div>
  );
}
