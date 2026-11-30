import { useEffect, useMemo, useState } from "react";
import { news } from "./data/news";
import { profile } from "./data/profile";
import { thoughts } from "./data/thoughts";
import type { Gaze, NewsItem, ProjectCategory, Thought } from "./data/types";
import { isHighlighted, visibleNews } from "./lib/news";
import { useScrollReveal } from "./lib/useScrollReveal";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { Hero } from "./components/Hero";
import { NewsDialog } from "./components/NewsDialog";
import { ProjectsSection } from "./components/ProjectsSection";
import { SiteHeader } from "./components/SiteHeader";
import { SkillsSection } from "./components/SkillsSection";

const restGaze: Gaze = { yaw: 0, pitch: 0.04 };

export default function App() {
  const [filter, setFilter] = useState<ProjectCategory | "todos">("todos");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [gaze, setGaze] = useState<Gaze>(restGaze);
  const [discover, setDiscover] = useState(false);
  const [openNews, setOpenNews] = useState<NewsItem | null>(null);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const published = useMemo(() => visibleNews(news), []);
  const newsBubbles = useMemo(() => published.map((item) => ({ item, fresh: isHighlighted(item) })), [published]);
  const hasFreshNews = newsBubbles.some((item) => item.fresh);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReducedMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useScrollReveal(!reducedMotion, filter);

  useEffect(() => {
    if (!hasFreshNews || reducedMotion) return;
    setDiscover(true);
    const timer = window.setTimeout(() => setDiscover(false), 1500);
    return () => window.clearTimeout(timer);
  }, [hasFreshNews, reducedMotion]);

  function scrollTo(target: string) {
    document.getElementById(target)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  function browse(next: ProjectCategory | "todos", target = "projetos") {
    setFilter(next);
    scrollTo(target);
  }

  function selectThought(thought: Thought) {
    setActiveId(thought.id);
    setGaze(thought.gaze);
    setOpenNews(null);
    browse(thought.filter, thought.target);
  }

  function selectNews(item: NewsItem) {
    setActiveId(item.id);
    setGaze(item.gaze);
    if (isHighlighted(item)) {
      setOpenNews(item);
      if (!reducedMotion) {
        setDiscover(true);
        window.setTimeout(() => setDiscover(false), 1400);
      }
      return;
    }
    setOpenNews(null);
    browse(item.filter, item.target);
  }

  return (
    <>
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        <Hero
          thoughts={thoughts}
          news={newsBubbles}
          activeId={activeId}
          gaze={gaze}
          discover={discover}
          reducedMotion={reducedMotion}
          onThought={selectThought}
          onNews={selectNews}
          onBrowse={browse}
        />
        <AboutSection />
        <ProjectsSection filter={filter} onFilter={setFilter} />
        <SkillsSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-row">
          <p>{profile.fullName}</p>
          <p>{[profile.location, String(new Date().getFullYear())].filter(Boolean).join(" · ")}</p>
        </div>
      </footer>
      {openNews ? (
        <NewsDialog
          item={openNews}
          onClose={() => setOpenNews(null)}
          onOpen={(item) => {
            setOpenNews(null);
            browse(item.filter, item.target);
          }}
        />
      ) : null}
    </>
  );
}
