export type Lang = "pt" | "en";

export type ProjectCategory = "csharp" | "jogos" | "python" | "dados" | "machine-learning" | "web";

export type SkillLevel = "projeto" | "estudo";

export type Thought = {
  id: string;
  label: string;
  phrase: string;
  /** Chamada curta da bolha na cena, com seta (ex.: "Projetos em C#"). */
  cta: string;
  color: string;
  filter: ProjectCategory;
  target: string;
  /** Textos em inglês. O que faltar usa o português. */
  en?: { label?: string; phrase?: string; cta?: string };
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  objective: string;
  /** O que o projeto ensinou: dificuldade e como foi resolvida. */
  learned: string;
  categories: ProjectCategory[];
  technologies: string[];
  status: string;
  /** Em andamento (muda a cor do selo de status). */
  wip?: boolean;
  cover: string;
  coverAlt: string;
  codeUrl: string;
  demoUrl: string;
  en?: { name?: string; description?: string; objective?: string; learned?: string; status?: string; coverAlt?: string };
};

export type SkillGroup = {
  title: string;
  featured?: boolean;
  items: { name: string; level: SkillLevel; en?: string }[];
  en?: { title?: string };
};

export type NewsItem = {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  publishedAt: string;
  highlightDays: number;
  label: string;
  phrase: string;
  color: string;
  target: string;
  filter: ProjectCategory;
  en?: { title?: string; description?: string; label?: string; phrase?: string };
};
