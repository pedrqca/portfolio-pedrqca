export type Language = 'pt' | 'en';

export interface TranslationDictionary {
  navigation: {
    mainLabel: string;
    mobileLabel: string;
    languageLabel: string;
    projects: string;
    about: string;
    experience: string;
    stack: string;
    contact: string;
    resumeButton: string;
    resumeDownloads: string;
    downloadResumePt: string;
    downloadResumeEn: string;
  };
  hero: {
    status: string;
    exploreWork: string;
    marquee: string;
  };
  personalInfo: {
    title: string;
    location: string;
    bio: string;
    formation: string;
    lookingFor: string;
    activity: string;
  };
  projects: {
    kicker: string;
    title: string;
    countSuffix: string;
    curatedWork: string;
    featured: string;
    fictional: string;
    demo: string;
    source: string;
    preview: string;
    entries: Record<string, { title: string; description: string }>;
  };
  about: {
    kicker: string;
    title: string;
    labels: { origin: string; formation: string; objective: string; activity: string };
    composition: string;
    education: string;
    records: string;
    languages: string;
    focusAreas: string;
    interests: string[];
    madeInBrazil: string;
  };
  experience: {
    kicker: string;
    title: string;
    record: string;
    log: string;
    entries: Array<{ role: string; company: string; activities: string[] }>;
  };
  stack: {
    kicker: string;
    title: string;
    inventory: string;
    categories: Record<string, string>;
    skillLabels: Record<string, string>;
    next: string;
    inProgress: string;
    alwaysBuilding: string;
    learnShipRepeat: string;
  };
  contact: {
    kicker: string;
    title: string;
    introduction: string;
    copyEmail: string;
    copied: string;
    name: string;
    email: string;
    message: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    success: string;
    failure: string;
    notConfigured: string;
  };
  footer: {
    backToTop: string;
    designedAndBuilt: string;
    location: string;
  };
  educationDegrees: Record<string, string>;
  educationPeriods: Record<string, string>;
  languageNames: Record<string, string>;
}

export const translations: Record<Language, TranslationDictionary> = {
  pt: {
    navigation: {
      mainLabel: 'Navegação principal',
      mobileLabel: 'Navegação mobile',
      languageLabel: 'Selecionar idioma',
      projects: 'PROJETOS',
      about: 'SOBRE',
      experience: 'EXPERIÊNCIA',
      stack: 'STACK',
      contact: 'CONTATO',
      resumeButton: 'BAIXAR CURRÍCULO',
      resumeDownloads: 'Opções de download do currículo',
      downloadResumePt: 'BAIXAR EM PORTUGUÊS',
      downloadResumeEn: 'BAIXAR EM INGLÊS',
    },
    hero: {
      status: 'STATUS: ABERTO A ESTÁGIO',
      exploreWork: 'VER PROJETOS',
      marquee: 'DESENVOLVIMENTO FULL-STACK   •   SISTEMAS EMBARCADOS   •   JAVA & SPRING BOOT   •   REACT & TYPESCRIPT   •   ',
    },
    personalInfo: {
      title: 'Desenvolvedor de Software',
      location: 'Santa Rita do Sapucaí - MG',
      bio: 'Sou estudante de Análise e Desenvolvimento de Sistemas na FIAP, com interesse em desenvolvimento de software, sistemas embarcados e na aplicação da tecnologia para resolver problemas reais.',
      formation: 'Minha formação combina hardware e software, e meus projetos e experiências práticas têm me permitido desenvolver aplicações utilizando Java, Spring Boot, React e TypeScript, além de trabalhar com C++, Arduino, PostgreSQL e Docker.',
      lookingFor: 'Busco oportunidades de estágio em desenvolvimento de software onde possa evoluir tecnicamente, contribuir com projetos reais e transformar conhecimento em soluções eficientes.',
      activity: 'Atuei no Start_Engenharias, onde ministrava atividades de programação e sistemas embarcados para estudantes do ensino médio, experiência que fortaleceu minhas habilidades de comunicação, trabalho em equipe e resolução de problemas.',
    },
    projects: {
      kicker: '01 / DROPS SELECIONADOS',
      title: 'Projetos',
      countSuffix: 'ITENS',
      curatedWork: 'TRABALHOS SELECIONADOS',
      featured: 'DESTAQUE',
      fictional: 'CASE FICTÍCIO',
      demo: 'DEMO AO VIVO',
      source: 'CÓDIGO-FONTE',
      preview: 'prévia',
      entries: {
        KOVR: {
          title: 'KOVR',
          description: 'Aplicação full-stack para registrar treinos de forma rápida e sem ruído: planos, séries e cargas, cronômetro de descanso, volume, sequência e histórico. API REST em Java com Spring Boot, autenticação JWT e PostgreSQL, e interface responsiva em React.',
        },
        SynapQ: {
          title: 'SynapQ',
          description: 'Plataforma web corporativa para infraestrutura de telecomunicações, redes e IoT industrial. Inclui uma abertura animada que representa uma topologia de rede, catálogo técnico filtrável com visualização rápida de equipamentos, datasheets em PDF e simulador interativo de cotações.',
        },
        'Aura Photography': {
          title: 'Aura Photography',
          description: 'Site institucional para uma marca de fotografia, desenvolvido com React e JavaScript. Reúne portfólio por categorias, galerias com visualização ampliada, apresentação de serviços, layout responsivo e integração com WhatsApp para contato.',
        },
        CLOTHESTORE: {
          title: 'CLOTHESTORE',
          description: 'Plataforma de e-commerce streetwear full-stack desenvolvida com React e TypeScript. Usa arquitetura cliente-servidor, API REST em Fastify, PostgreSQL com Prisma ORM e deploy em produção.',
        },
        'ToDq List': {
          title: 'ToDq List',
          description: 'Aplicativo responsivo de gerenciamento de tarefas desenvolvido com React e TypeScript. Inclui modo escuro, categorias personalizáveis, prioridades, calendário interativo e persistência de dados via LocalStorage.',
        },
        'Sistema de Controle e Ranking para Competições Educacionais': {
          title: 'Sistema de Controle e Ranking para Competições Educacionais',
          description: 'Sistema web de alta performance para gerenciar desafios acadêmicos em tempo real. Aplica critérios automáticos de desempate por tempo e pontuação e permite exportar relatórios otimizados.',
        },
      },
    },
    about: {
      kicker: '02 / FICHA TÉCNICA',
      title: 'Sobre / Formação',
      labels: { origin: 'ORIGEM', formation: 'FORMAÇÃO', objective: 'PRÓXIMO OBJETIVO', activity: 'ATUAÇÃO' },
      composition: 'FICHA / DADOS PESSOAIS',
      education: 'FORMAÇÃO',
      records: 'REGISTROS',
      languages: 'IDIOMAS',
      focusAreas: 'ÁREAS DE INTERESSE',
      interests: ['IA, Machine Learning & Ciência de Dados', 'Sistemas Embarcados & IoT', 'Desenvolvimento de Software & Aplicações Web'],
      madeInBrazil: 'FEITO NO BRASIL',
    },
    experience: {
      kicker: '03 / REGISTRO DE CAMPO',
      title: 'Experiência',
      record: 'REGISTRO OPERACIONAL',
      log: 'REGISTRO',
      entries: [{
        role: 'Bolsista / Monitor de Programação',
        company: 'Start_Engenharias — Inatel',
        activities: [
          'Ministração de atividades de programação em C++ e Arduino para estudantes do ensino médio.',
          'Montagem de circuitos eletrônicos e desenvolvimento de atividades práticas envolvendo sistemas embarcados.',
          'Preparação de materiais, organização dos alunos em grupos e acompanhamento das atividades.',
          'Manutenção e verificação dos componentes eletrônicos utilizados durante as atividades.',
          'Colaboração com outros bolsistas na preparação e execução das aulas e competições.',
        ],
      }],
    },
    stack: {
      kicker: '04 / MATRIZ TÉCNICA',
      title: 'Stack & Arsenal',
      inventory: 'INVENTÁRIO / ATIVO',
      categories: {
        Frontend: 'Frontend',
        Backend: 'Backend',
        'Banco de Dados': 'Banco de Dados',
        'DevOps & Ferramentas': 'DevOps & Ferramentas',
        'Sistemas Embarcados': 'Sistemas Embarcados',
      },
      skillLabels: {
        Programação: 'Programação',
        'Sistemas Embarcados': 'Sistemas Embarcados',
        'Circuitos Eletrônicos': 'Circuitos Eletrônicos',
      },
      next: 'PRÓXIMO / EM ANDAMENTO',
      inProgress: 'SEMPRE',
      alwaysBuilding: 'Construindo',
      learnShipRepeat: 'APRENDER / CRIAR / REPETIR',
    },
    contact: {
      kicker: '05 / CONTATO & COLABORAÇÃO',
      title: 'VAMOS CRIAR ALGO REAL.',
      introduction: 'Busco oportunidades de estágio em Desenvolvimento de Software. Se você gostou do meu perfil ou dos meus projetos, vamos conversar.',
      copyEmail: 'COPIAR E-MAIL',
      copied: 'COPIADO!',
      name: 'NOME',
      email: 'E-MAIL',
      message: 'MENSAGEM',
      namePlaceholder: 'Seu nome ou empresa',
      emailPlaceholder: 'voce@empresa.com',
      messagePlaceholder: 'Olá Pedro, gostaríamos de conversar sobre uma oportunidade...',
      send: 'ENVIAR MENSAGEM',
      sending: 'ENVIANDO...',
      success: 'Mensagem enviada com sucesso! Entrarei em contato em breve.',
      failure: 'Não foi possível enviar agora. Tente novamente ou fale comigo pelo LinkedIn.',
      notConfigured: 'Envio direto não configurado. Escreva para o e-mail abaixo.',
    },
    footer: {
      backToTop: 'VOLTAR AO TOPO',
      designedAndBuilt: 'PROJETADO E DESENVOLVIDO POR',
      location: 'SANTA RITA DO SAPUCAÍ / MG — BR',
    },
    educationDegrees: {
      'Engenharia de Computação': 'Engenharia de Computação',
      'Análise e Desenvolvimento de Sistemas': 'Análise e Desenvolvimento de Sistemas',
    },
    educationPeriods: {
      '2022 — Atual': '2022 — Atual',
      '2026 — Atual': '2026 — Atual',
    },
    languageNames: {
      'Português — Nativo': 'Português — Nativo',
      'Inglês — Intermediário / Avançado': 'Inglês — Intermediário / Avançado',
    },
  },
  en: {
    navigation: {
      mainLabel: 'Main navigation',
      mobileLabel: 'Mobile navigation',
      languageLabel: 'Select language',
      projects: 'PROJECTS',
      about: 'ABOUT',
      experience: 'EXPERIENCE',
      stack: 'STACK',
      contact: 'CONTACT',
      resumeButton: 'DOWNLOAD CV',
      resumeDownloads: 'Resume download options',
      downloadResumePt: 'DOWNLOAD IN PORTUGUESE',
      downloadResumeEn: 'DOWNLOAD IN ENGLISH',
    },
    hero: {
      status: 'STATUS: OPEN TO INTERNSHIP',
      exploreWork: 'EXPLORE THE WORK',
      marquee: 'FULL-STACK DEVELOPMENT   •   EMBEDDED SYSTEMS   •   JAVA & SPRING BOOT   •   REACT & TYPESCRIPT   •   ',
    },
    personalInfo: {
      title: 'Software Developer',
      location: 'Santa Rita do Sapucaí, MG',
      bio: 'I am a Systems Analysis and Development student at FIAP, interested in software development, embedded systems, and applying technology to solve real-world problems.',
      formation: 'My background combines hardware and software. Through projects and hands-on experience, I have built applications with Java, Spring Boot, React, and TypeScript, and worked with C++, Arduino, PostgreSQL, and Docker.',
      lookingFor: 'I am seeking software development internship opportunities where I can grow technically, contribute to real-world projects, and turn knowledge into effective solutions.',
      activity: 'I worked with Start_Engenharias, teaching programming and embedded systems activities to high school students. The experience strengthened my communication, teamwork, and problem-solving skills.',
    },
    projects: {
      kicker: '01 / SELECTED DROPS',
      title: 'Projects',
      countSuffix: 'ITEMS',
      curatedWork: 'SELECTED WORK',
      featured: 'FEATURED',
      fictional: 'FICTIONAL CASE',
      demo: 'LIVE DEMO',
      source: 'SOURCE CODE',
      preview: 'preview',
      entries: {
        KOVR: {
          title: 'KOVR',
          description: 'Full-stack workout tracker built for fast, distraction-free logging: training plans, sets and loads, rest timer, volume, streaks, and history. Java and Spring Boot REST API with JWT authentication and PostgreSQL, plus a responsive React interface.',
        },
        SynapQ: {
          title: 'SynapQ',
          description: 'Corporate web platform for telecommunications infrastructure, networking, and industrial IoT. Features an animated network-topology intro, a filterable technical catalog with equipment quick views, PDF datasheets, and an interactive quotation builder.',
        },
        'Aura Photography': {
          title: 'Aura Photography',
          description: 'Photography brand website built with React and JavaScript. Includes a categorized portfolio, galleries with expanded image views, service information, responsive layouts, and WhatsApp contact integration.',
        },
        CLOTHESTORE: {
          title: 'CLOTHESTORE',
          description: 'Full-stack streetwear e-commerce platform built with React and TypeScript. It uses a client-server architecture, a Fastify REST API, PostgreSQL with Prisma ORM, and a production deployment.',
        },
        'ToDq List': {
          title: 'ToDq List',
          description: 'Responsive task management app built with React and TypeScript. Features dark mode, customizable categories, priority levels, an interactive calendar, and LocalStorage persistence.',
        },
        'Sistema de Controle e Ranking para Competições Educacionais': {
          title: 'Educational Competition Control & Ranking System',
          description: 'High-performance web system for managing academic challenges in real time. It applies automatic time-and-score tiebreakers and supports optimized report exports.',
        },
      },
    },
    about: {
      kicker: '02 / PROFILE & SPECS',
      title: 'About / Education',
      labels: { origin: 'BACKGROUND', formation: 'EDUCATION', objective: 'NEXT OBJECTIVE', activity: 'FIELD NOTES' },
      composition: 'SPEC SHEET / PERSONAL DATA',
      education: 'EDUCATION',
      records: 'RECORDS',
      languages: 'LANGUAGES',
      focusAreas: 'AREAS OF INTEREST',
      interests: ['AI, Machine Learning & Data Science', 'Embedded Systems & IoT', 'Software Development & Web Apps'],
      madeInBrazil: 'MADE IN BRAZIL',
    },
    experience: {
      kicker: '03 / FIELD LOG',
      title: 'Experience',
      record: 'OPERATIONAL RECORD',
      log: 'LOG',
      entries: [{
        role: 'Scholarship Student / Programming Teaching Assistant',
        company: 'Start_Engenharias — Inatel',
        activities: [
          'Taught C++ and Arduino programming activities to high school students.',
          'Assembled electronic circuits and developed hands-on activities involving embedded systems.',
          'Prepared materials, organized students into groups, and supported their activities.',
          'Maintained and checked the electronic components used in the activities.',
          'Collaborated with other scholarship students to prepare and run classes and competitions.',
        ],
      }],
    },
    stack: {
      kicker: '04 / TECH MATRIX',
      title: 'Stack & Arsenal',
      inventory: 'INVENTORY / ACTIVE',
      categories: {
        Frontend: 'Frontend',
        Backend: 'Backend',
        'Banco de Dados': 'Databases',
        'DevOps & Ferramentas': 'DevOps & Tools',
        'Sistemas Embarcados': 'Embedded Systems',
      },
      skillLabels: {
        Programação: 'Programming',
        'Sistemas Embarcados': 'Embedded Systems',
        'Circuitos Eletrônicos': 'Electronic Circuits',
      },
      next: 'NEXT / IN PROGRESS',
      inProgress: 'ALWAYS',
      alwaysBuilding: 'Building',
      learnShipRepeat: 'LEARN / SHIP / REPEAT',
    },
    contact: {
      kicker: '05 / CONTACT & COLLAB',
      title: "LET'S BUILD SOMETHING REAL.",
      introduction: 'I am seeking software development internship opportunities. If you like my profile or projects, let’s talk.',
      copyEmail: 'COPY EMAIL',
      copied: 'COPIED!',
      name: 'NAME',
      email: 'EMAIL',
      message: 'MESSAGE',
      namePlaceholder: 'Your name or company',
      emailPlaceholder: 'you@company.com',
      messagePlaceholder: 'Hi Pedro, we would like to talk about an opportunity...',
      send: 'SEND MESSAGE',
      sending: 'SENDING...',
      success: 'Message sent successfully! I will be in touch soon.',
      failure: 'Could not send your message. Please try again or reach me on LinkedIn.',
      notConfigured: 'Direct messaging is not configured yet. Email me at the address below.',
    },
    footer: {
      backToTop: 'BACK TO TOP',
      designedAndBuilt: 'DESIGNED & BUILT BY',
      location: 'SANTA RITA DO SAPUCAÍ / MG — BRAZIL',
    },
    educationDegrees: {
      'Engenharia de Computação': 'Computer Engineering',
      'Análise e Desenvolvimento de Sistemas': 'Systems Analysis and Development',
    },
    educationPeriods: {
      '2022 — Atual': '2022 — Present',
      '2026 — Atual': '2026 — Present',
    },
    languageNames: {
      'Português — Nativo': 'Portuguese — Native',
      'Inglês — Intermediário / Avançado': 'English — Upper-Intermediate / Advanced',
    },
  },
};