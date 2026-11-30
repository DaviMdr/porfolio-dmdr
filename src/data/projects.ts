import type { Project } from "./types";

/**
 * Para incluir um projeto, copie um objeto e troque o slug.
 * cover pode ser um arquivo em public/ (ex.: "assets/capa.svg").
 * codeUrl e demoUrl vazios escondem ou desativam o botão.
 * categories ligam o projeto aos pensamentos.
 */
export const projects: Project[] = [
  {
    slug: "solmerya",
    name: "Reino de Solmerya — RPG 2D",
    description:
      "RPG medieval em C#, no Reino de Solmerya. O herói anda pelo mapa e o combate em turnos abre no mato ou diante de um chefe. A fatia jogável é a vila de Thornwood, da trilha do bosque ao pico do dragão, com NPCs, missões, loja, banco, guilda e save.",
    objective: "Evoluir as mecânicas e a identidade visual do que já está jogável.",
    categories: ["jogos", "csharp"],
    technologies: ["C#", ".NET", "Windows Forms", "JSON"],
    status: "V1 funcional",
    cover: "assets/solmerya.svg",
    coverAlt: "Ilustração da vila de Thornwood, na paleta do jogo Reino de Solmerya.",
    codeUrl: "https://github.com/DaviMdr/simple-rpg",
    demoUrl: "",
  },
  {
    slug: "barbearia",
    name: "Barbearia App",
    description:
      "Agenda de barbearia em C# e .NET. Clientes, barbeiros, serviços e horários ficam no PostgreSQL. Dá para cadastrar, listar, concluir e cancelar pelo terminal ou pela janela, com as mesmas regras de conflito de horário.",
    objective: "Manter a regra de negócio separada da interface e persistir a agenda no banco.",
    categories: ["csharp"],
    technologies: ["C#", ".NET", "Windows Forms", "PostgreSQL", "Entity Framework"],
    status: "Funcional",
    cover: "assets/barbearia.svg",
    coverAlt: "Ilustração de uma agenda, capa do Barbearia App.",
    codeUrl: "https://github.com/DaviMdr/barbearia-app",
    demoUrl: "",
  },
  {
    slug: "bot-whatsapp",
    name: "Bot de WhatsApp",
    description:
      "Automação em Python que lê contatos em JSON, filtra quem visitou no dia anterior e envia uma mensagem de agradecimento pelo WhatsApp Web. A mensagem muda entre dia útil e fim de semana, e o envio segue um horário agendado.",
    objective: "Tirar o agradecimento manual da rotina e manter o contato no dia seguinte à visita.",
    categories: ["python"],
    technologies: ["Python", "Pandas", "PyWhatKit", "Schedule"],
    status: "Funcional",
    cover: "assets/bot-whatsapp.svg",
    coverAlt: "Ilustração de uma conversa, capa do bot de WhatsApp.",
    codeUrl: "https://github.com/DaviMdr/bot-whatsapp",
    demoUrl: "",
  },
  {
    slug: "lenet",
    name: "LeNet-5 no MNIST",
    description:
      "Implementação da LeNet-5 em PyTorch para reconhecer dígitos manuscritos do MNIST. O notebook cobre a arquitetura, o treino, os filtros da primeira camada e os exemplos que o modelo erra.",
    objective: "Praticar deep learning e visão computacional em um problema clássico, com o modelo treinado salvo.",
    categories: ["machine-learning", "python"],
    technologies: ["Python", "PyTorch", "Torchvision", "Matplotlib"],
    status: "Modelo treinado",
    cover: "assets/lenet.svg",
    coverAlt: "Ilustração de dígitos e uma rede, capa do projeto LeNet-5.",
    codeUrl: "https://github.com/DaviMdr/rede-neural-teste",
    demoUrl: "",
  },
  {
    slug: "dados-bancarios",
    name: "Análise de Dados Bancários",
    description:
      "Projeto de análise de uma base de dados bancária em CSV, desenvolvido durante o aprendizado de análise e tratamento de dados.",
    objective:
      "Praticar limpeza, exploração e preparação de dados, construindo uma base para futuros projetos de Machine Learning.",
    categories: ["python", "dados"],
    technologies: ["Python", "Pandas"],
    status: "Em desenvolvimento",
    cover: "assets/dados-bancarios.svg",
    coverAlt: "Ilustração de uma planilha CSV, capa do projeto de análise de dados bancários.",
    codeUrl: "",
    demoUrl: "",
  },
];
