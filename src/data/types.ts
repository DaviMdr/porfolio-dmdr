export type ProjectCategory = "csharp" | "jogos" | "python" | "dados" | "machine-learning" | "web";

export type SkillLevel = "projeto" | "estudo";

export type Gaze = {
  yaw: number;
  pitch: number;
};

export type Thought = {
  id: string;
  label: string;
  phrase: string;
  color: string;
  filter: ProjectCategory;
  target: string;
  gaze: Gaze;
  position: { x: string; y: string };
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  objective: string;
  categories: ProjectCategory[];
  technologies: string[];
  status: string;
  cover: string;
  coverAlt: string;
  codeUrl: string;
  demoUrl: string;
};

export type SkillGroup = {
  title: string;
  featured?: boolean;
  items: { name: string; level: SkillLevel }[];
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
  gaze: Gaze;
  position: { x: string; y: string };
};
