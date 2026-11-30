import type { ProjectCategory, Thought } from "./types";

export const categoryLabels: Record<ProjectCategory | "todos", string> = {
  todos: "Todos",
  csharp: "C#",
  jogos: "Jogos",
  python: "Python",
  dados: "Dados",
  "machine-learning": "Machine Learning",
  web: "Web",
};

export const thoughts: Thought[] = [
  {
    id: "csharp",
    label: "C#",
    phrase: "Como construir sistemas?",
    color: "#b794f6",
    filter: "csharp",
    target: "projetos",
    gaze: { yaw: -0.32, pitch: 0.22 },
    position: { x: "6%", y: "8%" },
  },
  {
    id: "ml",
    label: "Machine Learning",
    phrase: "E se eu ensinasse uma máquina?",
    color: "#7eb6ff",
    filter: "machine-learning",
    target: "projetos",
    gaze: { yaw: 0.42, pitch: 0.24 },
    position: { x: "58%", y: "4%" },
  },
  {
    id: "python",
    label: "Python",
    phrase: "Automatizar também é criar.",
    color: "#e6c14a",
    filter: "python",
    target: "projetos",
    gaze: { yaw: -0.48, pitch: 0.02 },
    position: { x: "0%", y: "40%" },
  },
  {
    id: "web",
    label: "Web",
    phrase: "Transformar ideias em experiências.",
    color: "#a9b4c7",
    filter: "web",
    target: "projetos",
    gaze: { yaw: -0.28, pitch: -0.16 },
    position: { x: "0%", y: "58%" },
  },
  {
    id: "jogos",
    label: "Jogos",
    phrase: "Vamos criar um mundo?",
    color: "#73d0a0",
    filter: "jogos",
    target: "projetos",
    gaze: { yaw: 0.46, pitch: -0.02 },
    position: { x: "62%", y: "46%" },
  },
];
