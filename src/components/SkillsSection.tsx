import { skills, skillsIntro } from "../data/skills";
import { revealDelay } from "../lib/useScrollReveal";

export function SkillsSection() {
  return (
    <section id="habilidades" className="section reveal" aria-labelledby="titulo-habilidades">
      <div className="wrap">
        <p className="kicker">04 — Habilidades</p>
        <h2 id="titulo-habilidades">Habilidades</h2>
        <p className="intro">{skillsIntro}</p>
        <ul className="legend">
          <li>
            <span className="sq is-on" aria-hidden="true" />
            Usado em projeto
          </li>
          <li>
            <span className="sq" aria-hidden="true" />
            Em aprendizado
          </li>
        </ul>
        <div className="skill-grid">
          {skills.map((group, index) => (
            <section
              key={group.title}
              className={group.featured ? "skill-group is-focus reveal" : "skill-group reveal"}
              style={revealDelay(Math.min(index, 4) * 80)}
              aria-label={group.title}
            >
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <span className={item.level === "projeto" ? "sq is-on" : "sq"} aria-hidden="true" />
                    <span>{item.name}</span>
                    <span className="sr">{item.level === "projeto" ? "Usado em projeto" : "Em aprendizado"}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
