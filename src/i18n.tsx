import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Lang } from "./data/types";

const STORAGE_KEY = "portfolio-lang";

/** Aplica as traduções de item.en quando o idioma é inglês. */
export function localize<T extends { en?: object }>(item: T, lang: Lang): T {
  if (lang !== "en" || !item.en) return item;
  return { ...item, ...item.en } as T;
}

/** Textos fixos da interface. */
export const UI = {
  pt: {
    htmlLang: "pt-BR",
    dateLocale: "pt-BR",
    documentTitle: "Davi Modro — Portfólio",
    documentDescription:
      "Estudante de Sistemas de Informação, explorando engenharia de software, dados e machine learning através de projetos práticos.",
    skip: "Ir para o conteúdo",
    navLabel: "Principal",
    nav: { inicio: "Início", sobre: "Sobre", projetos: "Projetos", habilidades: "Habilidades", contato: "Contato" },
    menu: "Menu",
    close: "Fechar",
    langButton: "EN",
    langButtonLabel: "Ver o site em inglês",
    kickers: { inicio: "01 — Início", sobre: "02 — Sobre mim", projetos: "03 — Projetos", habilidades: "04 — Habilidades", contato: "05 — Contato" },
    seeProjects: "Ver projetos",
    scrollHint: "Role para explorar",
    aboutTitle: "Sobre mim",
    notes: { course: "Formação", institution: "Instituição", period: "Período", method: "Método" },
    projectsTitle: "Projetos",
    projectsIntro: "O que cada projeto faz hoje, o objetivo, o que aprendi e o estado real.",
    filtersLabel: "Filtrar projetos por categoria",
    emptyCategory: (category: string) => `Nenhum projeto publicado em ${category} ainda.`,
    objective: "Objetivo",
    learned: "O que aprendi",
    technologies: "Tecnologias",
    code: "Código",
    codeUnavailable: "Código indisponível",
    demo: "Demonstração",
    skillsTitle: "Habilidades",
    usedInProject: "Usado em projeto",
    learning: "Em aprendizado",
    contactTitle: "Contato",
    email: "E-mail",
    resume: "Currículo",
    openResume: "Abrir currículo",
    missing: "A definir",
    newsTitle: "Novidades",
    highlighted: "Em destaque",
    archived: "No acervo",
    newsKicker: (until: string) => `Novidade · destaque até ${until}`,
    newsCta: "Ver novidade",
    fresh: "novo",
    sceneAlt:
      "Ilustração: Davi, de óculos e bigode, apoia o queixo na mão diante do notebook, num quarto roxo com um gato dormindo sobre livros. Ao redor dele, bolhas de pensamento com as áreas de estudo.",
  },
  en: {
    htmlLang: "en",
    dateLocale: "en-US",
    documentTitle: "Davi Modro — Portfolio",
    documentDescription:
      "Information Systems student exploring software engineering, data and machine learning through hands-on projects.",
    skip: "Skip to content",
    navLabel: "Main",
    nav: { inicio: "Home", sobre: "About", projetos: "Projects", habilidades: "Skills", contato: "Contact" },
    menu: "Menu",
    close: "Close",
    langButton: "PT",
    langButtonLabel: "Ver o site em português",
    kickers: { inicio: "01 — Home", sobre: "02 — About me", projetos: "03 — Projects", habilidades: "04 — Skills", contato: "05 — Contact" },
    seeProjects: "See projects",
    scrollHint: "Scroll to explore",
    aboutTitle: "About me",
    notes: { course: "Degree", institution: "University", period: "Period", method: "Approach" },
    projectsTitle: "Projects",
    projectsIntro: "What each project does today, its goal, what I learned and its real status.",
    filtersLabel: "Filter projects by category",
    emptyCategory: (category: string) => `No ${category} projects published yet.`,
    objective: "Goal",
    learned: "What I learned",
    technologies: "Technologies",
    code: "Code",
    codeUnavailable: "Code not available",
    demo: "Demo",
    skillsTitle: "Skills",
    usedInProject: "Used in a project",
    learning: "Learning",
    contactTitle: "Contact",
    email: "Email",
    resume: "Résumé",
    openResume: "Open résumé",
    missing: "Coming soon",
    newsTitle: "News",
    highlighted: "Featured",
    archived: "Archived",
    newsKicker: (until: string) => `News · featured until ${until}`,
    newsCta: "See what's new",
    fresh: "new",
    sceneAlt:
      "Illustration: Davi, with glasses and a mustache, rests his chin on his hand in front of a laptop, in a purple room with a cat sleeping on books. Around him, thought bubbles with his areas of study.",
  },
} as const;

export type UIText = (typeof UI)[Lang];

type LangState = { lang: Lang; t: UIText; setLang: (lang: Lang) => void };

const LangContext = createContext<LangState | null>(null);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    // sem acesso ao armazenamento: segue o navegador
  }
  const browser = typeof navigator !== "undefined" ? navigator.language.toLowerCase() : "pt";
  return browser.startsWith("pt") ? "pt" : "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const t = UI[lang];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.documentTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.documentDescription);
  }, [t]);

  const value = useMemo<LangState>(
    () => ({
      lang,
      t,
      setLang: (next) => {
        setLangState(next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // a escolha só não fica salva
        }
      },
    }),
    [lang, t],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const state = useContext(LangContext);
  if (!state) throw new Error("useLang precisa estar dentro de <LangProvider>.");
  return state;
}
