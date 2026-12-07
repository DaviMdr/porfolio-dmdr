import { useEffect, useMemo, useState } from "react";
import { news } from "./data/news";
import { profiles } from "./data/profile";
import { thoughts } from "./data/thoughts";
import type { NewsItem, ProjectCategory, Thought } from "./data/types";
import { isHighlighted, visibleNews } from "./lib/news";
import { useScrollReveal } from "./lib/useScrollReveal";
import { useAnalytics } from "./lib/useAnalytics";
import { localize, useLang } from "./i18n";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { Hero } from "./components/Hero";
import { NewsDialog } from "./components/NewsDialog";
import { ProjectsSection } from "./components/ProjectsSection";
import { SiteHeader } from "./components/SiteHeader";
import { SkillsSection } from "./components/SkillsSection";

export default function App() {
  const [filter, setFilter] = useState<ProjectCategory | "todos">("todos");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [discover, setDiscover] = useState(0);
  const [openNews, setOpenNews] = useState<NewsItem | null>(null);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const { lang, t } = useLang();
  const profile = profiles[lang];
  const localThoughts = useMemo(() => thoughts.map((thought) => localize(thought, lang)), [lang]);
  const published = useMemo(() => visibleNews(news).map((item) => localize(item, lang)), [lang]);
  const newsBubbles = useMemo(() => published.map((item) => ({ item, fresh: isHighlighted(item) })), [published]);

  useAnalytics(profile.goatcounter);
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
    setDiscover((count) => count + 1);
  }, [hasFreshNews, reducedMotion]);

  function scrollTo(target: string) {
    document.getElementById(target)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  function browse(next: ProjectCategory | "todos", target = "projetos") {
    setFilter(next);
    scrollTo(target);
  }

  function selectThought(thought: Thought) {
    setOpenNews(null);
    // Clicar de novo no pensamento ativo desmarca e o personagem volta ao repouso.
    if (activeId === thought.id) {
      setActiveId(null);
      return;
    }
    setActiveId(thought.id);
    browse(thought.filter, thought.target);
  }

  function selectNews(item: NewsItem) {
    setActiveId(item.id);
    if (isHighlighted(item)) {
      setOpenNews(item);
      if (!reducedMotion) setDiscover((count) => count + 1);
      return;
    }
    setOpenNews(null);
    browse(item.filter, item.target);
  }

  return (
    <>
      <a className="skip" href="#conteudo">
        {t.skip}
      </a>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>
        <Hero
          thoughts={localThoughts}
          news={newsBubbles}
          activeId={activeId}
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
          item={published.find((item) => item.id === openNews.id) ?? openNews}
          onClose={() => {
            setOpenNews(null);
            setActiveId(null);
          }}
          onOpen={(item) => {
            setOpenNews(null);
            browse(item.filter, item.target);
          }}
        />
      ) : null}
    </>
  );
}
