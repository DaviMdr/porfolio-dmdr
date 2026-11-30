import type { SkillGroup } from "./types";

export const skillsIntro = "Tecnologias que já aparecem em projetos e outras que ainda estou estudando.";

export const skills: SkillGroup[] = [
  {
    title: "Desenvolvimento de software",
    items: [
      { name: "Programação orientada a objetos", level: "projeto" },
      { name: "C#", level: "projeto" },
      { name: ".NET", level: "projeto" },
      { name: "Windows Forms", level: "projeto" },
      { name: "React", level: "projeto" },
      { name: "Estruturas de dados", level: "estudo" },
    ],
  },
  {
    title: "Banco de dados",
    items: [
      { name: "PostgreSQL", level: "projeto" },
      { name: "SQL", level: "projeto" },
      { name: "Entity Framework", level: "projeto" },
      { name: "Integração com bancos de dados", level: "projeto" },
    ],
  },
  {
    title: "RPA e automação",
    featured: true,
    items: [
      { name: "Robotic Process Automation (RPA)", level: "projeto" },
      { name: "Automação de processos", level: "projeto" },
      { name: "Automação de workflows", level: "projeto" },
      { name: "Integração de sistemas", level: "projeto" },
      { name: "Integração com APIs", level: "projeto" },
      { name: "Desenvolvimento de bots", level: "projeto" },
    ],
  },
  {
    title: "Dados e Machine Learning",
    items: [
      { name: "Pandas", level: "projeto" },
      { name: "Análise e tratamento de dados", level: "estudo" },
      { name: "PyTorch", level: "projeto" },
      { name: "Visão computacional", level: "projeto" },
    ],
  },
  {
    title: "Ferramentas e tecnologias",
    items: [
      { name: "Git e GitHub", level: "projeto" },
      { name: "JSON", level: "projeto" },
      { name: "Jupyter Notebook", level: "projeto" },
    ],
  },
];
