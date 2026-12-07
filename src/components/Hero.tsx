import { profiles } from "../data/profile";
import { useLang } from "../i18n";
import type { NewsItem, ProjectCategory, Thought } from "../data/types";
import { AnimatedScene } from "../scene/AnimatedScene";

type Props = {
  thoughts: Thought[];
  news: { item: NewsItem; fresh: boolean }[];
  activeId: string | null;
  /** Incrementa a cada animação de descoberta; 0 = nenhuma. */
  discover: number;
  reducedMotion: boolean;
  onThought: (thought: Thought) => void;
  onNews: (item: NewsItem) => void;
  onBrowse: (filter: ProjectCategory | "todos") => void;
};

export function Hero({ thoughts, news, activeId, discover, reducedMotion, onThought, onNews, onBrowse }: Props) {
  const { lang, t } = useLang();
  const profile = profiles[lang];
  const eyebrow = [profile.course, profile.semester].filter(Boolean).join(" · ");

  return (
    <section id="inicio" className="section hero reveal" aria-labelledby="titulo-inicio">
      <div className="hero-layout">
        <div className="hero-scene">
          <AnimatedScene
            thoughts={thoughts}
            news={news}
            activeId={activeId}
            discover={discover}
            reducedMotion={reducedMotion}
            onThought={onThought}
            onNews={onNews}
          />
        </div>

        <div className="hero-copy">
          <p className="kicker">{t.kickers.inicio}</p>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1 id="titulo-inicio">
            <span className="title-lead">{profile.hero.titleLead}</span>
            <span className="title-accent">
              {profile.hero.titleAccent}
              <span className="caret" aria-hidden="true" />
            </span>
          </h1>
          <p className="lede">{profile.hero.subtitle}</p>
          <div className="actions">
            <a className="btn btn-primary" href="#projetos" onClick={() => onBrowse("todos")}>
              {t.seeProjects}
            </a>
            {profile.links.github ? (
              <a className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            ) : null}
            {profile.links.linkedin ? (
              <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            ) : null}
          </div>
        </div>
      </div>
      <a className="scroll-hint" href="#sobre">
        {t.scrollHint}
      </a>
    </section>
  );
}
