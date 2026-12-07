import { skills, skillsIntro } from "../data/skills";
import { localize, useLang } from "../i18n";
import { revealDelay } from "../lib/useScrollReveal";

export function SkillsSection() {
  const { lang, t } = useLang();

  return (
    <section id="habilidades" className="section reveal" aria-labelledby="titulo-habilidades">
      <div className="wrap">
        <p className="kicker">{t.kickers.habilidades}</p>
        <h2 id="titulo-habilidades">{t.skillsTitle}</h2>
        <p className="intro">{skillsIntro[lang]}</p>
        <ul className="legend">
          <li>
            <span className="sq is-on" aria-hidden="true" />
            {t.usedInProject}
          </li>
          <li>
            <span className="sq" aria-hidden="true" />
            {t.learning}
          </li>
        </ul>
        <div className="skill-grid">
          {skills.map((source, index) => {
            const group = localize(source, lang);
            return (
              <section
                key={source.title}
                className={group.featured ? "skill-group is-focus reveal" : "skill-group reveal"}
                style={revealDelay(Math.min(index, 4) * 80)}
                aria-label={group.title}
              >
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <span className={item.level === "projeto" ? "sq is-on" : "sq"} aria-hidden="true" />
                      <span>{lang === "en" && item.en ? item.en : item.name}</span>
                      <span className="sr">{item.level === "projeto" ? t.usedInProject : t.learning}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
