import type { Project } from "./types";

/**
 * Para incluir um projeto, copie um objeto e troque o slug.
 * cover pode ser um arquivo em public/ (ex.: "assets/capa.svg" ou um print "assets/capa.png").
 * codeUrl e demoUrl vazios escondem ou desativam o botão.
 * categories ligam o projeto aos pensamentos.
 * learned é "o que aprendi": a dificuldade e como foi resolvida.
 * en traz os textos em inglês; o que faltar aparece em português.
 */
export const projects: Project[] = [
  {
    slug: "solmerya",
    name: "Reino de Solmerya — RPG 2D",
    description:
      "RPG medieval em C#, no Reino de Solmerya. O herói anda pelo mapa e o combate em turnos abre no mato ou diante de um chefe. A fatia jogável é a vila de Thornwood, da trilha do bosque ao pico do dragão, com NPCs, missões, loja, banco, guilda e save.",
    objective: "Evoluir as mecânicas e a identidade visual do que já está jogável.",
    learned:
      "Com tantos sistemas (combate, itens, missões, banco, save), o código só ficou manejável quando separei cada um em sua pasta e passei a registrar arquitetura, decisões e roadmap em documentos à parte.",
    categories: ["jogos", "csharp"],
    technologies: ["C#", ".NET", "Windows Forms", "JSON"],
    status: "V1 funcional",
    cover: "assets/solmerya.svg",
    coverAlt: "Ilustração da vila de Thornwood, na paleta do jogo Reino de Solmerya.",
    codeUrl: "https://github.com/DaviMdr/simple-rpg",
    demoUrl: "",
    en: {
      name: "Kingdom of Solmerya — 2D RPG",
      description:
        "A medieval RPG in C#, set in the Kingdom of Solmerya. The hero walks the map, and turn-based combat starts in the tall grass or in front of a boss. The playable slice is the village of Thornwood, from the forest trail to the dragon's peak, with NPCs, quests, a shop, a bank, a guild and saving.",
      objective: "Grow the mechanics and the visual identity of what is already playable.",
      learned:
        "With so many systems (combat, items, quests, bank, saving), the code only stayed manageable once I split each one into its own folder and started recording architecture, decisions and roadmap in separate documents.",
      status: "Working V1",
      coverAlt: "Illustration of the village of Thornwood, in the palette of the Kingdom of Solmerya game.",
    },
  },
  {
    slug: "barbearia",
    name: "Barbearia App",
    description:
      "Agenda de barbearia em C# e .NET. Clientes, barbeiros, serviços e horários ficam no PostgreSQL. Dá para cadastrar, listar, concluir e cancelar pelo terminal ou pela janela, com as mesmas regras de conflito de horário.",
    objective: "Manter a regra de negócio separada da interface e persistir a agenda no banco.",
    learned:
      "Ter duas interfaces (terminal e janela) me obrigou a tirar as regras de conflito de horário da tela e colocá-las numa camada de serviços única, usada pelas duas.",
    categories: ["csharp"],
    technologies: ["C#", ".NET", "Windows Forms", "PostgreSQL", "Entity Framework"],
    status: "Funcional",
    cover: "assets/barbearia.svg",
    coverAlt: "Ilustração de uma agenda, capa do Barbearia App.",
    codeUrl: "https://github.com/DaviMdr/barbearia-app",
    demoUrl: "",
    en: {
      name: "Barber Shop App",
      description:
        "A barber shop scheduler in C# and .NET. Clients, barbers, services and time slots live in PostgreSQL. You can create, list, complete and cancel bookings from the terminal or from a window, with the same time-conflict rules.",
      objective: "Keep business rules apart from the interface and persist the schedule in the database.",
      learned:
        "Having two interfaces (terminal and window) forced me to move the time-conflict rules out of the screens and into a single service layer used by both.",
      status: "Working",
      coverAlt: "Illustration of a schedule, cover of the Barber Shop App.",
    },
  },
  {
    slug: "bot-whatsapp",
    name: "Bot de WhatsApp",
    description:
      "Automação em Python que lê contatos em JSON, filtra quem visitou no dia anterior e envia uma mensagem de agradecimento pelo WhatsApp Web. A mensagem muda entre dia útil e fim de semana, e o envio segue um horário agendado.",
    objective: "Tirar o agradecimento manual da rotina e manter o contato no dia seguinte à visita.",
    learned:
      "O mais delicado foi trabalhar com datas: filtrar \"ontem\" de forma confiável e escolher a mensagem certa para dia útil ou fim de semana, com o envio rodando sozinho no horário agendado.",
    categories: ["python"],
    technologies: ["Python", "Pandas", "PyWhatKit", "Schedule"],
    status: "Funcional",
    cover: "assets/bot-whatsapp.svg",
    coverAlt: "Ilustração de uma conversa, capa do bot de WhatsApp.",
    codeUrl: "https://github.com/DaviMdr/bot-whatsapp",
    demoUrl: "",
    en: {
      name: "WhatsApp Bot",
      description:
        "A Python automation that reads contacts from JSON, picks those who visited the day before and sends a thank-you message through WhatsApp Web. The message changes between weekdays and weekends, and sending follows a schedule.",
      objective: "Take the manual thank-you out of the routine and keep in touch the day after each visit.",
      learned:
        "The trickiest part was dates: reliably filtering \"yesterday\" and picking the right message for weekdays or weekends, with sending running on its own at the scheduled time.",
      status: "Working",
      coverAlt: "Illustration of a chat, cover of the WhatsApp bot.",
    },
  },
  {
    slug: "lenet",
    name: "LeNet-5 no MNIST",
    description:
      "Implementação da LeNet-5 em PyTorch para reconhecer dígitos manuscritos do MNIST. O notebook cobre a arquitetura, o treino, os filtros da primeira camada e os exemplos que o modelo erra.",
    objective: "Praticar deep learning e visão computacional em um problema clássico, com o modelo treinado salvo.",
    learned:
      "Montar a rede camada por camada e olhar os filtros e os erros do modelo ajudou mais a entender uma CNN do que a acurácia final.",
    categories: ["machine-learning", "python"],
    technologies: ["Python", "PyTorch", "Torchvision", "Matplotlib"],
    status: "Modelo treinado",
    cover: "assets/lenet.svg",
    coverAlt: "Ilustração de dígitos e uma rede, capa do projeto LeNet-5.",
    codeUrl: "https://github.com/DaviMdr/rede-neural-teste",
    demoUrl: "",
    en: {
      name: "LeNet-5 on MNIST",
      description:
        "A LeNet-5 implementation in PyTorch that recognizes handwritten MNIST digits. The notebook covers the architecture, training, the first-layer filters and the examples the model gets wrong.",
      objective: "Practice deep learning and computer vision on a classic problem, with the trained model saved.",
      learned:
        "Building the network layer by layer and looking at the filters and the model's mistakes taught me more about CNNs than the final accuracy did.",
      status: "Trained model",
      coverAlt: "Illustration of digits and a network, cover of the LeNet-5 project.",
    },
  },
  {
    slug: "ada-fit",
    name: "ADA FIT",
    description:
      "Aplicativo de treinos em Python com janela em Tkinter e modo terminal. Cadastra exercícios, monta treinos com séries e repetições e registra cada sessão com horário, carga por série e volume total. Os dados ficam no PostgreSQL.",
    objective: "Separar regras de negócio, acesso ao banco e interface, validando as entradas e cobrindo as regras com testes.",
    learned:
      "Validar tudo antes de chegar ao banco (datas, horas, cargas decimais) e reforçar com restrições no próprio PostgreSQL deixou os erros claros para quem usa, e os testes com unittest cobrem essas regras.",
    categories: ["python"],
    technologies: ["Python", "Tkinter", "PostgreSQL", "psycopg", "unittest", "PyInstaller"],
    status: "Funcional",
    cover: "assets/ada-fit.svg",
    coverAlt: "Ilustração de uma janela de registro de treino com um halter e um gráfico de volume, capa do ADA FIT.",
    codeUrl: "https://github.com/DaviMdr/ad-fit-project",
    demoUrl: "",
    en: {
      description:
        "A workout app in Python with a Tkinter window and a terminal mode. It stores exercises, builds workouts with sets and reps, and logs each session with time, load per set and total volume. Data lives in PostgreSQL.",
      objective: "Separate business rules, database access and interface, validating input and covering the rules with tests.",
      learned:
        "Validating everything before it reaches the database (dates, times, decimal loads) and backing it with constraints in PostgreSQL itself made errors clear for the user, and unittest covers those rules.",
      status: "Working",
      coverAlt: "Illustration of a workout log window with a dumbbell and a volume chart, cover of ADA FIT.",
    },
  },
  {
    slug: "portfolio",
    name: "Este portfólio",
    description:
      "Site em uma página com a ilustração do meu quarto animada no topo. As pupilas seguem a bolha de pensamento clicada, o personagem pisca e o gato respira. As bolhas filtram os projetos, e as novidades ganham destaque por alguns dias.",
    objective: "Praticar React e TypeScript construindo uma interface própria, acessível e leve, sem backend.",
    learned:
      "Animar uma ilustração pronta, sem camadas separadas, usando só um SVG por cima da imagem, e manter tudo usável por teclado, com movimento reduzido e em português ou inglês.",
    categories: ["web"],
    technologies: ["React", "TypeScript", "Vite", "SVG", "CSS", "Vitest"],
    status: "Em desenvolvimento",
    wip: true,
    cover: "scene/cena.webp",
    coverAlt: "A ilustração do topo do site: o personagem pensativo diante do notebook, cercado de bolhas de pensamento.",
    codeUrl: "https://github.com/DaviMdr/porfolio-dmdr",
    demoUrl: "",
    en: {
      name: "This portfolio",
      description:
        "A one-page site with an animated illustration of my room at the top. The pupils follow the clicked thought bubble, the character blinks and the cat breathes. The bubbles filter the projects, and news gets highlighted for a few days.",
      objective: "Practice React and TypeScript by building my own interface, accessible and light, with no backend.",
      learned:
        "Animating a finished illustration with no separate layers, using just an SVG on top of the image, while keeping everything keyboard-friendly, with reduced motion and in Portuguese or English.",
      status: "In development",
      coverAlt: "The illustration at the top of the site: the thoughtful character in front of the laptop, surrounded by thought bubbles.",
    },
  },
  {
    slug: "dados-bancarios",
    name: "Análise de Dados Bancários",
    description:
      "Projeto de análise de uma base de dados bancária em CSV, desenvolvido durante o aprendizado de análise e tratamento de dados.",
    objective:
      "Praticar limpeza, exploração e preparação de dados, construindo uma base para futuros projetos de Machine Learning.",
    learned:
      "Antes de qualquer modelo, a maior parte do trabalho é entender e limpar os dados: tipos, valores faltando e inconsistências da base.",
    categories: ["python", "dados"],
    technologies: ["Python", "Pandas"],
    status: "Em desenvolvimento",
    wip: true,
    cover: "assets/dados-bancarios.svg",
    coverAlt: "Ilustração de uma planilha CSV, capa do projeto de análise de dados bancários.",
    codeUrl: "",
    demoUrl: "",
    en: {
      name: "Bank Data Analysis",
      description: "Analysis of a bank dataset in CSV, built while learning data analysis and cleaning.",
      objective: "Practice cleaning, exploring and preparing data, building a foundation for future Machine Learning projects.",
      learned:
        "Before any model, most of the work is understanding and cleaning the data: types, missing values and inconsistencies in the dataset.",
      status: "In development",
      coverAlt: "Illustration of a CSV spreadsheet, cover of the bank data analysis project.",
    },
  },
];
