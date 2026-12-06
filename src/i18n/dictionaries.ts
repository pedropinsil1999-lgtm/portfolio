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
  footer: { backToTop: string };
  work: {
    artsLabel: string;
    artsTitle: string;
    placesLabel: string;
    placesTitle: string;
    videosLabel: string;
    videosTitle: string;
    videoSoon: string;
    sitesLabel: string;
    sitesTitle: string;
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
    email: string;
    cv: string;
    cvMeta: string;
  };
};

const pt: Dictionary = {
  meta: {
    title: "Pedro Henrique | Designer e Audiovisual",
    description:
      "Portfólio de Pedro Henrique, designer e audiovisual em Resende, RJ. Identidade, motion, vídeo e sites, com a prática de quem trabalha dentro de uma grande empresa.",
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
    kicker: "Designer e Audiovisual | Resende, RJ",
    tagline: "Design, motion e sites. Com o rigor de quem aprendeu a entregar dentro de uma usina.",
    scroll: "Rolar ↓\uFE0E",
    hello: "Oi! Prazer :)",
    grab: { hover: "Arrasta", held: "Solta" },
    badge: {
      label: "Portfólio 2026",
      role: "Designer e Audiovisual",
      place: "Resende, RJ",
      status: "Disponível",
      note: "bora conversar?",
      skills: ["Design", "Audiovisual", "Sites"],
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
        title: ["Áudio", "visual"],
        spoken: "Audiovisual",
        text: "Motion, roteiro e edição com ritmo do primeiro ao último segundo.",
        tags: ["Motion", "Roteiro", "Captação", "Edição"],
      },
      {
        index: "03",
        title: ["Sites", ""],
        text: "Sites e landing pages pensados para quem chega com pressa.",
        tags: ["Landing pages", "UI", "Estrutura de página", "Copy"],
      },
      {
        index: "04",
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
  footer: { backToTop: "Voltar ao topo ↑\uFE0E" },
  work: {
    artsLabel: "Direção visual",
    artsTitle: "Peças com uma ideia no centro.",
    placesLabel: "Ambientações",
    placesTitle: "As peças no lugar onde elas trabalham.",
    videosLabel: "Audiovisual",
    videosTitle: "Histórias com ritmo do começo ao fim.",
    videoSoon: "Em breve",
    sitesLabel: "Sites",
    sitesTitle: "Feitos para quem chega com pressa.",
    view: "Ver",
    openSite: "Abrir site ↗\uFE0E",
    shuffle: "Embaralhar",
    shuffleHint: "Clique na pilha para embaralhar",
    viewer: { close: "Fechar", prev: "Anterior", next: "Próxima" },
  },
  pages: {
    work: {
      title: "Trabalhos",
      note: "Design, audiovisual e sites. Uma seleção do que faço quando a ideia precisa chegar inteira.",
    },
    about: {
      title: "Sobre",
      note: "Designer e audiovisual em Resende, RJ. Do briefing à entrega, no feed, na tela e na parede.",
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
      { date: "Abr 2025", text: "Processo seletivo para estágio em comunicação." },
      { date: "Mai 2025", text: "Início do estágio de comunicação na ArcelorMittal." },
      { date: "Dez 2028", text: "Formatura em Comunicação Social." },
    ],
    bio: [
      "Sou o Pedro, designer e audiovisual de Resende, no Sul Fluminense. Faço identidade, peças para redes, motion e sites, e começo todo projeto pelo mesmo lugar: entender o que a peça precisa fazer antes de abrir qualquer programa.",
      "Desde 2025 estou na ArcelorMittal, dentro de uma usina, onde aprendi como funciona uma empresa grande: briefing, rodada de aprovação, prazo e marca seguidos à risca. Fora dela, fiz o site e os vídeos do Papo Dom e peças para marcas e criadores.",
      "Agora quero levar isso para estúdios, agências e marcas que gostam de ideia bem resolvida.",
    ],
    photoAlt: "Pedro Henrique acenando, de boné e camiseta clara",
    photoCaption: "esse sou eu",
    availability: {
      title: "Disponível",
      lines: ["Estágio na ArcelorMittal até maio de 2027.", "Aberto a vagas júnior a partir de agora."],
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
    tools: { title: "Ferramentas", items: [], placeholder: "Lista de ferramentas a preencher" },
  },
  contact: {
    whatsapp: "WhatsApp",
    preferred: "Resposta mais rápida",
    linkedin: "LinkedIn",
    email: "E-mail",
    cv: "Currículo",
    cvMeta: "PDF · Português",
  },
};

const en: Dictionary = {
  meta: {
    title: "Pedro Henrique | Designer & Video",
    description:
      "Portfolio of Pedro Henrique, designer and video maker in Resende, Brazil. Identity, motion, video and websites, with the discipline of someone who works inside a large company.",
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
    kicker: "Designer & Video | Resende, Brazil",
    tagline: "Design, motion and websites. With the discipline of someone who learned to deliver inside a steel plant.",
    scroll: "Scroll ↓\uFE0E",
    hello: "Hi! Nice to meet you :)",
    grab: { hover: "Drag me", held: "Let go" },
    badge: {
      label: "Portfolio 2026",
      role: "Designer & Video",
      place: "Resende, Brazil",
      status: "Available",
      note: "shall we talk?",
      skills: ["Design", "Video", "Websites"],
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
        title: ["Film &", "Video"],
        text: "Motion, script and edit, with rhythm from the first second to the last.",
        tags: ["Motion", "Scriptwriting", "Filming", "Editing"],
      },
      {
        index: "03",
        title: ["Websites", ""],
        text: "Websites and landing pages made for people in a hurry.",
        tags: ["Landing pages", "UI", "Page structure", "Copy"],
      },
      {
        index: "04",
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
  footer: { backToTop: "Back to top ↑\uFE0E" },
  work: {
    artsLabel: "Visual direction",
    artsTitle: "Pieces built around one idea.",
    placesLabel: "In place",
    placesTitle: "The pieces where they do their job.",
    videosLabel: "Audiovisual",
    videosTitle: "Stories with rhythm from start to finish.",
    videoSoon: "Coming soon",
    sitesLabel: "Websites",
    sitesTitle: "Made for people in a hurry.",
    view: "View",
    openSite: "Open site ↗\uFE0E",
    shuffle: "Shuffle",
    shuffleHint: "Click the pile to shuffle",
    viewer: { close: "Close", prev: "Previous", next: "Next" },
  },
  pages: {
    work: {
      title: "Work",
      note: "Design, video and websites. A selection of what I do when an idea needs to land whole.",
    },
    about: {
      title: "About",
      note: "Designer and video maker in Resende, Brazil. From brief to delivery, on the feed, on screen and on the wall.",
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
      { date: "Apr 2025", text: "Selection process for a communications internship." },
      { date: "May 2025", text: "Communications internship begins at ArcelorMittal." },
      { date: "Dec 2028", text: "Graduation in Social Communication." },
    ],
    bio: [
      "I'm Pedro, a designer and video maker from Resende, in the south of Rio de Janeiro state. I make identities, social pieces, motion and websites, and every project starts in the same place: understanding what the piece has to do before opening any software.",
      "Since 2025 I've been at ArcelorMittal, inside a steel plant, where I learned how a large company works: briefs, approval rounds, deadlines and brand guidelines followed to the letter. Outside it, I made the website and videos for Papo Dom, plus pieces for brands and creators.",
      "Now I want to bring that to studios, agencies and brands that care about a well-solved idea.",
    ],
    photoAlt: "Pedro Henrique waving, in a cap and a light T-shirt",
    photoCaption: "that's me",
    availability: {
      title: "Available",
      lines: ["Internship at ArcelorMittal until May 2027.", "Open to junior roles starting now."],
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
    tools: { title: "Tools", items: [], placeholder: "Tool list to be filled in" },
  },
  contact: {
    whatsapp: "WhatsApp",
    preferred: "Fastest reply",
    linkedin: "LinkedIn",
    email: "Email",
    cv: "Résumé",
    cvMeta: "PDF · English",
  },
};

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export const getDictionary = (locale: Locale) => dictionaries[locale];
