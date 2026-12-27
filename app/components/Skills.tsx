import { skills } from "../data/siteContent";
export function Skills() {
  return (
    <div id="skills" className="skills-block reveal">
      <h3>Ferramentas e tecnologias</h3>
      <div className="skills-grid">
        {skills.map(group => <div key={group.title}><h4>{group.title}</h4><ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}
      </div>
    </div>
  );
}
