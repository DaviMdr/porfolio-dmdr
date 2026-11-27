/**
 * Conteúdo editável do portfólio.
 * Altere este arquivo para atualizar textos, projetos, habilidades e links.
 * Não é preciso mexer no HTML para incluir um projeto novo: copie um objeto
 * em `projects` e preencha os campos.
 *
 * Links vazios ("") aparecem como "A definir" ou o botão fica desativado.
 * Não invente URLs aqui — cole apenas endereços reais.
 */
window.SITE = {
  // URL pública depois de publicar, por exemplo "https://davimdr.github.io/portfolio_mdrd".
  // Deixe vazio até o site estar no ar.
  siteUrl: "",

  profile: {
    fullName: "Davi Mendonça Modro",
    givenName: "Davi Modro",
    monogram: "DM",
    course: "Sistemas de Informação",
    semester: "4º semestre",
    institution: "UNASP",
    institutionLong: "UNASP — Centro Universitário Adventista de São Paulo",
    period: "2025 — 2028",
    method: "Aprendizado por projetos",
    location: "Conchal, São Paulo",
  },

  hero: {
    title: "Desenvolvedor em construção, projetos em execução.",
    subtitle:
      "Estudante de Sistemas de Informação, explorando engenharia de software, dados e machine learning através de projetos práticos.",
  },

  about: {
    paragraphs: [
      "Estudo Sistemas de Informação no UNASP (Centro Universitário Adventista de São Paulo), no 4º semestre. A direção é engenharia de software e machine learning, com a meta de atuar como Software Engineer ou Machine Learning Engineer.",
      "Aprendo em projetos pessoais. Cada um entra aqui com o que já faz, o problema que está resolvendo e o que ainda falta evoluir.",
    ],
  },

  links: {
    github: "https://github.com/DaviMdr",
    linkedin: "https://www.linkedin.com/in/davi-mendonça-modro-28a828370",
    // Endereço que você quer tornar público. Ex.: "nome@email.com"
    email: "",
    // Caminho local ou URL. Ex.: "assets/curriculo.pdf" ou um link do Drive.
    resume: "",
  },

  projectsIntro: "O que cada projeto faz hoje, o objetivo e o estado real.",

  projects: [
    {
      slug: "solmerya",
      name: "Reino de Solmerya — RPG 2D",
      cover: "assets/solmerya.svg",
      coverAlt: "Ilustração da vila de Thornwood, na paleta do jogo Reino de Solmerya.",
      description:
        "Projeto pessoal de RPG desenvolvido em C#, com mapa, movimentação, NPCs, interface e sistemas de progressão. A fatia jogável hoje é a vila de Thornwood, no Reino de Solmerya.",
      objective:
        "Evoluir o projeto, expandir suas mecânicas e aprimorar sua identidade visual.",
      technologies: ["C#", ".NET", "Windows Forms", "JSON"],
      status: "V1 funcional",
      codeUrl: "https://github.com/DaviMdr/simple-rpg",
      // Aplicativo desktop, sem demonstração publicada.
      demoUrl: "",
    },
    {
      slug: "dados-bancarios",
      name: "Análise de Dados Bancários",
      cover: "assets/dados-bancarios.svg",
      coverAlt: "Ilustração de uma planilha CSV, capa do projeto de análise de dados bancários.",
      description:
        "Projeto de análise de uma base de dados bancária em CSV, desenvolvido durante o aprendizado de análise e tratamento de dados.",
      objective:
        "Praticar limpeza, exploração e preparação de dados, construindo uma base para futuros projetos de Machine Learning.",
      // Indicadas para este projeto. Não havia repositório local para conferir o código.
      technologies: ["Python", "Pandas"],
      status: "Em desenvolvimento",
      // Cole a URL do repositório quando publicar.
      codeUrl: "",
      demoUrl: "",
    },

    // Copie o bloco abaixo para adicionar um projeto.
    // {
    //   slug: "meu-projeto",
    //   name: "Nome do projeto",
    //   cover: "assets/capa.svg",
    //   coverAlt: "Descrição objetiva da imagem",
    //   description: "O que o projeto faz hoje.",
    //   objective: "O problema que ele resolve ou a próxima evolução.",
    //   technologies: ["Tecnologia"],
    //   status: "Em desenvolvimento",
    //   codeUrl: "",
    //   demoUrl: "",
    // },
  ],

  skillsIntro: "Tecnologias que já aparecem em projetos e outras que ainda estou estudando.",

  /**
   * level: "projeto" = já usado em algum projeto
   *        "estudo"  = ainda em aprendizado
   * Remova o que não quiser exibir. Não acrescente o que você ainda não estudou.
   */
  skills: [
    {
      title: "Linguagens de programação",
      items: [
        { name: "C#", level: "projeto" },
        { name: "Python", level: "projeto" },
        { name: "JavaScript", level: "projeto" },
      ],
    },
    {
      title: "Desenvolvimento de software",
      items: [
        { name: "Programação orientada a objetos", level: "projeto" },
        { name: ".NET e Windows Forms", level: "projeto" },
        { name: "Estruturas de dados", level: "estudo" },
      ],
    },
    {
      title: "Dados e Machine Learning",
      items: [
        { name: "Análise e tratamento de dados", level: "estudo" },
        { name: "Pandas", level: "estudo" },
        { name: "Deep learning e visão computacional", level: "estudo" },
      ],
    },
    {
      title: "Ferramentas e tecnologias",
      items: [
        { name: "Git e GitHub", level: "projeto" },
        { name: "JSON", level: "projeto" },
        { name: "Jupyter Notebook", level: "estudo" },
      ],
    },
  ],
};
