import { lazy, Suspense, useMemo } from "react";
import { profile } from "../data/profile";
import type { Gaze, NewsItem, ProjectCategory, Thought } from "../data/types";
import { ThoughtLayer } from "./ThoughtLayer";

const CharacterStage = lazy(() => import("../character/CharacterStage").then((module) => ({ default: module.CharacterStage })));

type Props = {
  thoughts: Thought[];
  news: { item: NewsItem; fresh: boolean }[];
  activeId: string | null;
  gaze: Gaze;
  discover: boolean;
  reducedMotion: boolean;
  onThought: (thought: Thought) => void;
  onNews: (item: NewsItem) => void;
  onBrowse: (filter: ProjectCategory | "todos") => void;
};

export function Hero({ thoughts, news, activeId, gaze, discover, reducedMotion, onThought, onNews, onBrowse }: Props) {
  const eyebrow = [profile.course, profile.semester].filter(Boolean).join(" · ");
  const stageGaze = useMemo(() => gaze, [gaze]);

  return (
    <section id="inicio" className="section hero reveal" aria-labelledby="titulo-inicio">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="kicker">01 — Início</p>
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
              Ver projetos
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

        <div className="hero-stage">
          <p className="sr">Personagem estilizado em pose pensativa. As bolhas ao redor são a navegação do portfólio.</p>
          <div className="stage">
            <Suspense fallback={<div className="stage-skeleton" />}>
              <CharacterStage gaze={stageGaze} discover={discover} reducedMotion={reducedMotion} />
            </Suspense>
          </div>
          <ThoughtLayer thoughts={thoughts} news={news} activeId={activeId} onThought={onThought} onNews={onNews} />
        </div>
      </div>
      <a className="scroll-hint" href="#sobre">
        Role para explorar
      </a>
    </section>
  );
}
