const base = {
  fullName: "Davi Mendonça Modro",
  givenName: "Davi Modro",
  course: "Sistemas de Informação",
  semester: "4º semestre",
  institution: "UNASP",
  institutionLong: "UNASP — Centro Universitário Adventista de São Paulo",
  period: "2025 — 2028",
  method: "Aprendizado por projetos",
  location: "Conchal, São Paulo",
  hero: {
    titleLead: "Desenvolvedor em construção,",
    titleAccent: "projetos em execução.",
    subtitle:
      "Estudante de Sistemas de Informação, explorando engenharia de software, dados e machine learning através de projetos práticos.",
  },
  about: [
    "Estudo Sistemas de Informação no UNASP (Centro Universitário Adventista de São Paulo), no 4º semestre. A direção é engenharia de software e machine learning, com a meta de atuar como Software Engineer ou Machine Learning Engineer.",
    "Aprendo em projetos pessoais. Cada um entra aqui com o que já faz, o problema que está resolvendo e o que ainda falta evoluir.",
  ],
  links: {
    github: "https://github.com/DaviMdr",
    linkedin: "https://www.linkedin.com/in/davi-mendonça-modro-28a828370",
    email: "davimodro6709@gmail.com",
    /** Coloque o PDF em public/ (ex.: "curriculo.pdf") e escreva o nome aqui. */
    resume: "",
  },
  siteUrl: "https://davimdr.github.io/porfolio-dmdr/",
  /**
   * Contador de visitas GoatCounter (sem cookies). Crie uma conta grátis em
   * goatcounter.com e escreva aqui só o código, ex.: "davimodro".
   * Vazio = desligado.
   */
  goatcounter: "",
};

export type Profile = typeof base;

/** Textos do perfil por idioma. */
export const profiles: Record<"pt" | "en", Profile> = {
  pt: base,
  en: {
    ...base,
    course: "Information Systems",
    semester: "4th semester",
    institutionLong: "UNASP — Adventist University Center of São Paulo",
    method: "Project-based learning",
    location: "Conchal, São Paulo, Brazil",
    hero: {
      titleLead: "A developer in the making,",
      titleAccent: "projects in motion.",
      subtitle:
        "Information Systems student exploring software engineering, data and machine learning through hands-on projects.",
    },
    about: [
      "I study Information Systems at UNASP (Adventist University Center of São Paulo), in my 4th semester. I'm heading toward software engineering and machine learning, aiming to work as a Software Engineer or Machine Learning Engineer.",
      "I learn through personal projects. Each one is listed here with what it already does, the problem it solves and what is still left to improve.",
    ],
  },
};

/** Perfil em português (atalho para quem não depende do idioma). */
export const profile = base;

export const navItems = [
  { href: "#inicio", id: "inicio" },
  { href: "#sobre", id: "sobre" },
  { href: "#projetos", id: "projetos" },
  { href: "#habilidades", id: "habilidades" },
  { href: "#contato", id: "contato" },
] as const;
