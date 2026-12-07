import type { Lang, SkillGroup } from "./types";

export const skillsIntro: Record<Lang, string> = {
  pt: "Tecnologias que já aparecem em projetos e outras que ainda estou estudando.",
  en: "Technologies already used in projects and others I'm still studying.",
};

/** en: nome em inglês, quando for diferente. */
export const skills: SkillGroup[] = [
  {
    title: "Desenvolvimento de software",
    en: { title: "Software development" },
    items: [
      { name: "Programação orientada a objetos", en: "Object-oriented programming", level: "projeto" },
      { name: "C#", level: "projeto" },
      { name: ".NET", level: "projeto" },
      { name: "Windows Forms", level: "projeto" },
      { name: "Python", level: "projeto" },
      { name: "Tkinter", level: "projeto" },
      { name: "React", level: "projeto" },
      { name: "TypeScript", level: "projeto" },
      { name: "Testes automatizados", en: "Automated testing", level: "projeto" },
      { name: "Estruturas de dados", en: "Data structures", level: "estudo" },
    ],
  },
  {
    title: "Banco de dados",
    en: { title: "Databases" },
    items: [
      { name: "PostgreSQL", level: "projeto" },
      { name: "SQL", level: "projeto" },
      { name: "Entity Framework", level: "projeto" },
      { name: "Integração com bancos de dados", en: "Database integration", level: "projeto" },
    ],
  },
  {
    title: "RPA e automação",
    en: { title: "RPA and automation" },
    featured: true,
    items: [
      { name: "Robotic Process Automation (RPA)", level: "projeto" },
      { name: "Automação de processos", en: "Process automation", level: "projeto" },
      { name: "Automação de workflows", en: "Workflow automation", level: "projeto" },
      { name: "Integração de sistemas", en: "Systems integration", level: "projeto" },
      { name: "Integração com APIs", en: "API integration", level: "projeto" },
      { name: "Desenvolvimento de bots", en: "Bot development", level: "projeto" },
    ],
  },
  {
    title: "Dados e Machine Learning",
    en: { title: "Data and Machine Learning" },
    items: [
      { name: "Pandas", level: "projeto" },
      { name: "Análise e tratamento de dados", en: "Data analysis and cleaning", level: "estudo" },
      { name: "PyTorch", level: "projeto" },
      { name: "Visão computacional", en: "Computer vision", level: "projeto" },
    ],
  },
  {
    title: "Ferramentas e tecnologias",
    en: { title: "Tools and technologies" },
    items: [
      { name: "Git e GitHub", en: "Git and GitHub", level: "projeto" },
      { name: "JSON", level: "projeto" },
      { name: "Jupyter Notebook", level: "projeto" },
    ],
  },
];
