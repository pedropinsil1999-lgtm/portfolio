import type { Locale } from "./config";

type Card = {
  index: string;
  title: [string, string];
  /** How the title reads aloud, when the two halves are one word. */
  spoken?: string;
  text: string;
  tags: string[];
};

type Placeholder = { title: string; note: string };

export type Dictionary = {
  meta: { title: string; description: string };
  nav: { home: string; work: string; about: string; contact: string; switchLanguage: string };
  intro: { label: string };
  hero: {
    kicker: string;
    tagline: string;
    scroll: string;
    hello: string;
    /** Cursor labels over the badge: it can be grabbed, and let go. */
    grab: { hover: string; held: string };
    badge: { label: string; role: string; place: string; status: string; note: string; skills: string[] };
  };
  cv: {
    label: string;
    title: string;
    group: string;
    meta: string;
    cursor: string;
    versions: Record<Locale, { label: string; cta: string }>;
  };
  /** `highlight` closes `text`, written in script and revealed last. */
  statement: { label: string; text: string; highlight: string };
  services: { label: string; cta: string; reelSoon: string; cards: Card[] };
  cta: { label: string; title: string; button: string };
  footer: { backToTop: string; madeBy: string };
  work: {
    artsLabel: string;
    artsTitle: string;
    placesLabel: string;
    placesTitle: string;
    videosLabel: string;
    videosTitle: string;
    videoSoon: string;
    casesLabel: string;
    casesTitle: string;
    view: string;
    openSite: string;
    shuffle: string;
    shuffleHint: string;
    viewer: { close: string; prev: string; next: string };
  };
  pages: { work: Placeholder; about: Placeholder; contact: Placeholder };
  about: {
    now: string;
    nowText: string;
    milestones: { date: string; text: string }[];
    /** First person, one paragraph per entry. */
    bio: string[];
    photoAlt: string;
    photoCaption: string;
    availability: { title: string; lines: string[] };
    process: { title: string; steps: { name: string; text: string }[] };
    /** Empty until filled in: the section shows only in development. */
    tools: { title: string; items: string[]; placeholder: string };
  };
  contact: {
    whatsapp: string;
    preferred: string;
    linkedin: string;
    instagram: string;
    email: string;
    cv: string;
    cvMeta: string;
  };
};

const pt: Dictionary = {
  meta: {
    title: "Pedro Henrique | Designer",
    description:
      "Portfólio de Pedro Henrique, designer em Resende, RJ, disponível para trabalho remoto. Direção visual, motion e ambientação corporativa, com a prática de quem trabalha dentro de uma grande empresa.",
  },
  nav: {
    home: "Início",
    work: "Trabalhos",
    about: "Sobre",
    contact: "Contato",
    switchLanguage: "Ver o site em inglês",
  },
  intro: {
    label: "Pedro Henrique | Portfólio",
  },
  hero: {
    kicker: "Designer | Resende, RJ · Remoto",
    tagline: "Direção visual, motion e ambientação. Com o rigor de quem aprendeu a entregar dentro de uma usina.",
    scroll: "Rolar ↓\uFE0E",
    hello: "Oi! Prazer :)",
    grab: { hover: "Arrasta", held: "Solta" },
    badge: {
      label: "Portfólio 2026",
      role: "Designer · Direção visual",
      place: "Resende, RJ",
      status: "Disponível",
      note: "bora conversar?",
      skills: ["Direção visual", "Motion", "Ambientação"],
    },
  },
  cv: {
    label: "Currículo",
    title: "Meu currículo, no seu idioma.",
    group: "Idioma do currículo",
    meta: "PDF · 1 página",
    cursor: "Baixar ↓\uFE0E",
    versions: {
      pt: { label: "Português", cta: "Baixar em português" },
      en: { label: "English", cta: "Baixar em inglês" },
    },
  },
  statement: {
    label: "Como eu penso",
    text: "Bonito é consequência. Antes, a peça precisa",
    highlight: "funcionar.",
  },
  services: {
    label: "O que eu faço",
    cta: "Ver trabalhos",
    reelSoon: "Reel em breve",
    cards: [
      {
        index: "01",
        title: ["Direção", "Visual"],
        text: "Identidade, campanha e peça avulsa, sempre com uma ideia clara no centro.",
        tags: ["Direção de arte", "Key visual", "Identidade", "Campanha"],
      },
      {
        index: "02",
        title: ["Motion", ""],
        text: "Peças animadas para redes, com ritmo do primeiro ao último segundo.",
        tags: ["Motion", "Tipografia animada", "Reels", "Edição"],
      },
      {
        index: "03",
        title: ["Ambientação", "Corporativa"],
        text: "Painéis e murais na parede da ArcelorMittal: marca, aprovação e prazo de empresa grande.",
        tags: ["Grandes formatos", "Manual de marca", "Aprovação", "Produção"],
      },
    ],
  },
  cta: {
    label: "Próximo passo",
    title: "Tem uma vaga ou um projeto?",
    button: "Vamos conversar",
  },
  footer: { backToTop: "Voltar ao topo ↑\uFE0E", madeBy: "Site desenhado e desenvolvido por mim" },
  work: {
    artsLabel: "Direção visual",
    artsTitle: "Peças com uma ideia no centro.",
    placesLabel: "Ambientações",
    placesTitle: "As peças no lugar onde elas trabalham.",
    videosLabel: "Motion",
    videosTitle: "Peças que ganham ritmo quando se mexem.",
    videoSoon: "Em breve",
    casesLabel: "Cases",
    casesTitle: "Projetos contados da ideia à entrega.",
    view: "Ver",
    openSite: "Abrir site ↗\uFE0E",
    shuffle: "Embaralhar",
    shuffleHint: "Clique na pilha para embaralhar",
    viewer: { close: "Fechar", prev: "Anterior", next: "Próxima" },
  },
  pages: {
    work: {
      title: "Trabalhos",
      note: "Direção visual, motion e ambientação. Uma seleção do que faço quando a ideia precisa chegar inteira.",
    },
    about: {
      title: "Sobre",
      note: "Designer em Resende, RJ, trabalhando remoto. Do briefing à entrega, no feed, na tela e na parede.",
    },
    contact: {
      title: "Contato",
      note: "Para vagas e projetos. Pelo WhatsApp eu respondo mais rápido.",
    },
  },
  about: {
    now: "Agora",
    nowText: "Estagiando na ArcelorMittal e cursando Comunicação Social.",
    milestones: [
      { date: "2022", text: "Começo a aprender design gráfico." },
      { date: "Dez 2023", text: "Concluo o ensino médio." },
      { date: "Fev 2025", text: "Entro em Comunicação Social na UniDomBosco-RJ." },
      { date: "Mar 2025", text: "Início do estágio de comunicação na Rio Medical Center." },
      { date: "Mai 2025", text: "Início do estágio de comunicação na ArcelorMittal." },
      { date: "Dez 2028", text: "Formatura em Comunicação Social." },
    ],
    bio: [
      "Sou o Pedro, designer de Resende, no Sul Fluminense. Faço identidade, campanhas, peças para redes, motion e ambientação, e começo todo projeto pelo mesmo lugar: entender o que a peça precisa fazer antes de abrir qualquer programa.",
      "Desde 2025 estou na ArcelorMittal, dentro de uma usina, onde aprendi como funciona uma empresa grande: briefing, rodada de aprovação, prazo e marca seguidos à risca. Fora dela, criei a identidade (em dupla), o site e os motions do Papo Dom, e peças para marcas e criadores. Também sei construir sites: este portfólio foi desenhado e desenvolvido por mim.",
      "Agora quero levar isso para estúdios, agências e marcas que gostam de ideia bem resolvida.",
    ],
    photoAlt: "Pedro Henrique acenando, de boné e camiseta clara",
    photoCaption: "esse sou eu",
    availability: {
      title: "Disponível",
      lines: ["Estágio na ArcelorMittal até maio de 2027.", "Aberto a estágio ou vaga júnior, 100% remoto, a partir de agora."],
    },
    process: {
      title: "Toda peça minha passa por cinco etapas.",
      steps: [
        { name: "Entender", text: "O que essa peça precisa fazer, para quem e onde." },
        { name: "Ideia", text: "Uma frase que explica a peça inteira." },
        { name: "Forma", text: "Cor, tipo e imagem a serviço da ideia." },
        { name: "Movimento", text: "Quando a peça parada não basta, ela se mexe." },
        { name: "No lugar", text: "Testo no feed, no celular e na parede." },
      ],
    },
    tools: {
      title: "Ferramentas",
      items: ["Figma", "Photoshop", "Photopea", "DaVinci Resolve", "CapCut", "Kling", "Google Flow", "Next.js + GSAP"],
      placeholder: "Lista de ferramentas a preencher",
    },
  },
  contact: {
    whatsapp: "WhatsApp",
    preferred: "Resposta mais rápida",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    email: "E-mail",
    cv: "Currículo",
    cvMeta: "PDF · Português",
  },
};

const en: Dictionary = {
  meta: {
    title: "Pedro Henrique | Designer",
    description:
      "Portfolio of Pedro Henrique, a designer in Resende, Brazil, open to remote work. Visual direction, motion and environmental graphics, with the discipline of someone who works inside a large company.",
  },
  nav: {
    home: "Home",
    work: "Work",
    about: "About",
    contact: "Contact",
    switchLanguage: "Ver o site em português",
  },
  intro: {
    label: "Pedro Henrique | Portfolio",
  },
  hero: {
    kicker: "Designer | Resende, Brazil · Remote",
    tagline: "Visual direction, motion and environmental graphics. With the discipline of someone who learned to deliver inside a steel plant.",
    scroll: "Scroll ↓\uFE0E",
    hello: "Hi! Nice to meet you :)",
    grab: { hover: "Drag me", held: "Let go" },
    badge: {
      label: "Portfolio 2026",
      role: "Designer · Visual direction",
      place: "Resende, Brazil",
      status: "Available",
      note: "shall we talk?",
      skills: ["Visual direction", "Motion", "Spaces"],
    },
  },
  cv: {
    label: "Résumé",
    title: "My résumé, in your language.",
    group: "Résumé language",
    meta: "PDF · 1 page",
    cursor: "Download ↓\uFE0E",
    versions: {
      pt: { label: "Português", cta: "Download in Portuguese" },
      en: { label: "English", cta: "Download in English" },
    },
  },
  statement: {
    label: "How I think",
    text: "Pretty is a consequence. First, the piece has to",
    highlight: "work.",
  },
  services: {
    label: "What I do",
    cta: "See the work",
    reelSoon: "Reel coming soon",
    cards: [
      {
        index: "01",
        title: ["Visual", "Direction"],
        text: "Identity, campaigns and one-off pieces, always built around one clear idea.",
        tags: ["Art direction", "Key visual", "Identity", "Campaign"],
      },
      {
        index: "02",
        title: ["Motion", ""],
        text: "Animated pieces for social, with rhythm from the first second to the last.",
        tags: ["Motion", "Kinetic type", "Reels", "Editing"],
      },
      {
        index: "03",
        title: ["Corporate", "Spaces"],
        text: "Panels and murals on ArcelorMittal's walls: big-company brand, approvals and deadlines.",
        tags: ["Large formats", "Brand guidelines", "Approvals", "Production"],
      },
    ],
  },
  cta: {
    label: "Next step",
    title: "Got a role or a project?",
    button: "Let's talk",
  },
  footer: { backToTop: "Back to top ↑\uFE0E", madeBy: "Site designed and built by me" },
  work: {
    artsLabel: "Visual direction",
    artsTitle: "Pieces built around one idea.",
    placesLabel: "In place",
    placesTitle: "The pieces where they do their job.",
    videosLabel: "Motion",
    videosTitle: "Pieces that find their rhythm when they move.",
    videoSoon: "Coming soon",
    casesLabel: "Case studies",
    casesTitle: "Projects told from idea to delivery.",
    view: "View",
    openSite: "Open site ↗\uFE0E",
    shuffle: "Shuffle",
    shuffleHint: "Click the pile to shuffle",
    viewer: { close: "Close", prev: "Previous", next: "Next" },
  },
  pages: {
    work: {
      title: "Work",
      note: "Visual direction, motion and environmental graphics. A selection of what I do when an idea needs to land whole.",
    },
    about: {
      title: "About",
      note: "Designer in Resende, Brazil, working remotely. From brief to delivery, on the feed, on screen and on the wall.",
    },
    contact: {
      title: "Contact",
      note: "For roles and projects. WhatsApp is where I reply fastest.",
    },
  },
  about: {
    now: "Now",
    nowText: "Interning at ArcelorMittal while studying Social Communication.",
    milestones: [
      { date: "2022", text: "I start learning graphic design." },
      { date: "Dec 2023", text: "I finish high school." },
      { date: "Feb 2025", text: "I start Social Communication at UniDomBosco-RJ." },
      { date: "Mar 2025", text: "Communications internship begins at Rio Medical Center." },
      { date: "May 2025", text: "Communications internship begins at ArcelorMittal." },
      { date: "Dec 2028", text: "Graduation in Social Communication." },
    ],
    bio: [
      "I'm Pedro, a designer from Resende, in the south of Rio de Janeiro state. I make identities, campaigns, social pieces, motion and environmental graphics, and every project starts in the same place: understanding what the piece has to do before opening any software.",
      "Since 2025 I've been at ArcelorMittal, inside a steel plant, where I learned how a large company works: briefs, approval rounds, deadlines and brand guidelines followed to the letter. Outside it, I co-created the identity and made the website and motion pieces for Papo Dom, plus pieces for brands and creators. I can also build websites: this portfolio was designed and built by me.",
      "Now I want to bring that to studios, agencies and brands that care about a well-solved idea.",
    ],
    photoAlt: "Pedro Henrique waving, in a cap and a light T-shirt",
    photoCaption: "that's me",
    availability: {
      title: "Available",
      lines: ["Internship at ArcelorMittal until May 2027.", "Open to fully remote internships or junior roles, starting now."],
    },
    process: {
      title: "Every piece I make goes through five steps.",
      steps: [
        { name: "Understand", text: "What this piece has to do, for whom and where." },
        { name: "Idea", text: "One sentence that explains the whole piece." },
        { name: "Form", text: "Colour, type and image serving the idea." },
        { name: "Motion", text: "When a still piece isn't enough, it moves." },
        { name: "In place", text: "I test it on the feed, on a phone and on the wall." },
      ],
    },
    tools: {
      title: "Tools",
      items: ["Figma", "Photoshop", "Photopea", "DaVinci Resolve", "CapCut", "Kling", "Google Flow", "Next.js + GSAP"],
      placeholder: "Tool list to be filled in",
    },
  },
  contact: {
    whatsapp: "WhatsApp",
    preferred: "Fastest reply",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    email: "Email",
    cv: "Résumé",
    cvMeta: "PDF · English",
  },
};

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export const getDictionary = (locale: Locale) => dictionaries[locale];
