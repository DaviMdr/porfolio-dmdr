import { categoryLabels } from "../data/thoughts";
import { revealDelay } from "../lib/useScrollReveal";
import { projects } from "../data/projects";
import type { ProjectCategory } from "../data/types";

type Filter = ProjectCategory | "todos";

type Props = {
  filter: Filter;
  onFilter: (filter: Filter) => void;
};

const filters: Filter[] = ["todos", "csharp", "jogos", "python", "dados", "machine-learning", "web"];

export function ProjectsSection({ filter, onFilter }: Props) {
  const visible = filter === "todos" ? projects : projects.filter((project) => project.categories.includes(filter));

  return (
    <section id="projetos" className="section reveal" aria-labelledby="titulo-projetos">
      <div className="wrap">
        <p className="kicker">03 — Projetos</p>
        <h2 id="titulo-projetos">Projetos</h2>
        <p className="intro">O que cada projeto faz hoje, o objetivo e o estado real.</p>
        <div className="filters" role="toolbar" aria-label="Filtrar projetos por categoria">
          {filters.map((item) => (
            <button key={item} type="button" className={filter === item ? "chip is-on" : "chip"} aria-pressed={filter === item} onClick={() => onFilter(item)}>
              {categoryLabels[item]}
            </button>
          ))}
        </div>
        <div className="project-list">
          {visible.length === 0 ? (
            <p className="empty reveal">Nenhum projeto publicado em {categoryLabels[filter]} ainda.</p>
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
                  <img src={`${import.meta.env.BASE_URL}${project.cover}`} alt={project.coverAlt} width={640} height={400} />
                </div>
                <div>
                  <p className="project-index">{String(index + 1).padStart(2, "0")}</p>
                  <div className="project-top">
                    <h3 id={`nome-${project.slug}`}>{project.name}</h3>
                    <p className={project.status.toLowerCase().includes("desenvolvimento") ? "status is-wip" : "status is-ready"}>{project.status}</p>
                  </div>
                  <p>{project.description}</p>
                  <p className="objective">
                    <span>Objetivo</span>
                    {project.objective}
                  </p>
                  <ul className="tech" aria-label="Tecnologias">
                    {project.technologies.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="actions">
                    {project.codeUrl ? (
                      <a className="btn btn-primary" href={project.codeUrl} target="_blank" rel="noreferrer">
                        Código
                      </a>
                    ) : (
                      <button type="button" className="btn btn-ghost" disabled>
                        Código indisponível
                      </button>
                    )}
                    {project.demoUrl ? (
                      <a className="btn btn-ghost" href={project.demoUrl} target="_blank" rel="noreferrer">
                        Demonstração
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
