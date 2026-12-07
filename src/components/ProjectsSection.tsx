import { projects } from "../data/projects";
import { categoryLabels } from "../data/thoughts";
import type { ProjectCategory } from "../data/types";
import { localize, useLang } from "../i18n";
import { revealDelay } from "../lib/useScrollReveal";

type Filter = ProjectCategory | "todos";

type Props = {
  filter: Filter;
  onFilter: (filter: Filter) => void;
};

const filters = Object.keys(categoryLabels.pt) as Filter[];

export function ProjectsSection({ filter, onFilter }: Props) {
  const { lang, t } = useLang();
  const labels = categoryLabels[lang];
  const visible = (filter === "todos" ? projects : projects.filter((project) => project.categories.includes(filter))).map((project) =>
    localize(project, lang),
  );

  return (
    <section id="projetos" className="section reveal" aria-labelledby="titulo-projetos">
      <div className="wrap">
        <p className="kicker">{t.kickers.projetos}</p>
        <h2 id="titulo-projetos">{t.projectsTitle}</h2>
        <p className="intro">{t.projectsIntro}</p>
        <div className="filters" role="toolbar" aria-label={t.filtersLabel}>
          {filters.map((item) => (
            <button key={item} type="button" className={filter === item ? "chip is-on" : "chip"} aria-pressed={filter === item} onClick={() => onFilter(item)}>
              {labels[item]}
            </button>
          ))}
        </div>
        <div className="project-list">
          {visible.length === 0 ? (
            <p className="empty reveal">{t.emptyCategory(labels[filter])}</p>
          ) : (
            visible.map((project, index) => (
              <article
                key={project.slug}
                id={`projeto-${project.slug}`}
                className="project reveal"
                style={revealDelay(Math.min(index, 4) * 90)}
                aria-labelledby={`nome-${project.slug}`}
              >
                <div className="project-cover">
                  <img src={`${import.meta.env.BASE_URL}${project.cover}`} alt={project.coverAlt} width={640} height={400} loading="lazy" decoding="async" />
                </div>
                <div>
                  <p className="project-index">{String(index + 1).padStart(2, "0")}</p>
                  <div className="project-top">
                    <h3 id={`nome-${project.slug}`}>{project.name}</h3>
                    <p className={project.wip ? "status is-wip" : "status is-ready"}>{project.status}</p>
                  </div>
                  <p>{project.description}</p>
                  <p className="objective">
                    <span>{t.objective}</span>
                    {project.objective}
                  </p>
                  <p className="objective learned">
                    <span>{t.learned}</span>
                    {project.learned}
                  </p>
                  <ul className="tech" aria-label={t.technologies}>
                    {project.technologies.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="actions">
                    {project.codeUrl ? (
                      <a className="btn btn-primary" href={project.codeUrl} target="_blank" rel="noreferrer">
                        {t.code}
                      </a>
                    ) : (
                      <button type="button" className="btn btn-ghost" disabled>
                        {t.codeUnavailable}
                      </button>
                    )}
                    {project.demoUrl ? (
                      <a className="btn btn-ghost" href={project.demoUrl} target="_blank" rel="noreferrer">
                        {t.demo}
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
