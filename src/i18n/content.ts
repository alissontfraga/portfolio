import type { ProjectId } from '../data/profile'

export type Lang = 'pt' | 'en'

export interface NavContent {
  about: string
  experience: string
  projects: string
  skills: string
  education: string
  concepts: string
  contact: string
}

export interface Stat {
  value: string
  label: string
}

export interface Fact {
  label: string
  value: string
}

export interface ProjectCopy {
  title: string
  description: string
  highlights: string[]
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  description: string
  bullets: string[]
}

export interface ConceptItem {
  title: string
  description: string
}

export interface Certification {
  name: string
  issuer: string
  url: string
}

export interface Content {
  nav: NavContent
  hero: {
    greeting: string
    role: string
    tagline: string
    downloadCv: string
    viewProjects: string
    photoAlt: string
    scroll: string
  }
  about: {
    eyebrow: string
    title: string
    paragraphs: string[]
    stats: Stat[]
    facts: Fact[]
  }
  experience: {
    eyebrow: string
    title: string
    subtitle: string
    items: ExperienceItem[]
  }
  projects: {
    eyebrow: string
    title: string
    subtitle: string
    codeLabel: string
    demoLabel: string
    items: Record<ProjectId, ProjectCopy>
  }
  skills: {
    eyebrow: string
    title: string
    subtitle: string
    groups: SkillGroup[]
  }
  education: {
    eyebrow: string
    title: string
    subtitle: string
    degree: {
      school: string
      course: string
      period: string
      expected: string
      status: string
    }
    disciplinesTitle: string
    disciplines: string[]
    certificationsTitle: string
    certifications: Certification[]
  }
  concepts: {
    eyebrow: string
    title: string
    subtitle: string
    items: ConceptItem[]
  }
  contact: {
    eyebrow: string
    title: string
    subtitle: string
    emailCta: string
    copyEmail: string
    copied: string
  }
  footer: {
    builtWith: string
    rights: string
    backToTop: string
  }
}

const pt: Content = {
  nav: {
    about: 'Sobre',
    experience: 'Experiência',
    projects: 'Projetos',
    skills: 'Habilidades',
    education: 'Formação',
    concepts: 'Conceitos',
    contact: 'Contato',
  },
  hero: {
    greeting: 'Olá, eu sou',
    role: 'Desenvolvedor Back-end · Engenharia de Software',
    tagline:
      'Construo APIs e interfaces — da modelagem de dados às regras de negócio — com foco em Java, Spring Boot e código limpo.',
    downloadCv: 'Baixar currículo',
    viewProjects: 'Ver projetos',
    photoAlt: 'Foto de perfil',
    scroll: 'Role para explorar',
  },
  about: {
    eyebrow: 'Sobre mim',
    title: 'Do banco de dados à interface',
    paragraphs: [
      'Sou estudante de Engenharia de Software com cerca de 2 anos de experiência prática no desenvolvimento de aplicações. Já construí APIs e interfaces completas, passando pela modelagem de dados, implementação de regras de negócio e integração entre camadas.',
      'Meu foco é back-end com Java e Spring Boot, mas também desenvolvo com C#/.NET, React, TypeScript, PostgreSQL e Docker. Gosto de entender o problema por inteiro antes de escrever código — e de deixar cada camada com uma responsabilidade clara.',
    ],
    stats: [
      { value: '2+', label: 'anos de experiência prática' },
      { value: '3', label: 'projetos completos' },
      { value: '5º', label: 'período em Engenharia de Software' },
      { value: '3', label: 'certificações' },
    ],
    facts: [
      { label: 'Localização', value: 'Brasil · Remoto' },
      { label: 'Foco', value: 'Back-end · Java & Spring Boot' },
      { label: 'Formação', value: 'Engenharia de Software (em andamento)' },
      { label: 'Idiomas', value: 'Português (nativo) · Inglês (leitura técnica)' },
    ],
  },
  experience: {
    eyebrow: 'Experiência',
    title: 'Onde venho construindo',
    subtitle: 'Desenvolvimento de software na prática e vivência com atendimento ao público.',
    items: [
      {
        role: 'Desenvolvimento de Software',
        company: 'Projetos pessoais e desafios técnicos',
        period: '2025 – Atual',
        description:
          'Desenvolvimento de aplicações completas, incluindo modelagem de dados, APIs REST, regras de negócio e integração com interfaces.',
        bullets: [
          'Implementação de autenticação JWT e controle de acesso por perfil (USER/ADMIN)',
          'Persistência de dados e organização do código em camadas',
          'Projetos entregues do zero ao ambiente com Docker',
        ],
      },
      {
        role: 'Atendimento ao Cliente',
        company: 'Lanchonete',
        period: '2020 – Atual',
        description:
          'Atendimento ao público, esclarecimento de dúvidas sobre produtos, registro de pedidos, cobrança e organização do atendimento.',
        bullets: [
          'Comunicação direta com clientes e resolução de problemas',
          'Registro e organização de pedidos em ambiente de alto fluxo',
          'Responsabilidade com cobrança e fechamento de caixa',
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Projetos',
    title: 'O que já construí',
    subtitle: 'Aplicações completas, do modelo de dados à interface.',
    codeLabel: 'Código',
    demoLabel: 'Demo',
    items: {
      expenses: {
        title: 'Controle de Gastos Residenciais',
        description:
          'Aplicação para controle de gastos residenciais com registro de transações e consulta de relatórios. Desenvolvida individualmente em um desafio técnico de sete dias, cobrindo back-end, front-end e banco de dados.',
        highlights: ['Transações e relatórios', 'Desafio de 7 dias'],
      },
      picpay: {
        title: 'PicPay Backend Challenge',
        description:
          'API de transferências entre usuários e lojistas, com validação de saldo, restrições de transação, autorização e notificação.',
        highlights: ['Regras de negócio', 'Testes automatizados'],
      },
      unspoken: {
        title: 'Unspoken Words',
        description:
          'Aplicação web com autenticação baseada em JWT armazenado em cookie HttpOnly, com foco em segurança e experiência de uso.',
        highlights: ['JWT em cookie HttpOnly', 'Interface em Next.js'],
      },
    },
  },
  skills: {
    eyebrow: 'Habilidades',
    title: 'Ferramentas do dia a dia',
    subtitle: 'Tecnologias que uso para construir aplicações de ponta a ponta.',
    groups: [
      { title: 'Linguagens', items: ['Java', 'C#', 'JavaScript', 'TypeScript'] },
      { title: 'Back-end', items: ['Spring Boot', 'ASP.NET Core', 'APIs REST', 'JWT', 'Controle de acesso'] },
      { title: 'Front-end', items: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'] },
      { title: 'Banco de dados', items: ['PostgreSQL', 'SQL', 'Modelagem de dados', 'Flyway'] },
      { title: 'Ferramentas', items: ['Git', 'GitHub', 'Docker', 'Testes'] },
    ],
  },
  education: {
    eyebrow: 'Formação',
    title: 'Base acadêmica',
    subtitle: 'Graduação em andamento e certificações complementares.',
    degree: {
      school: 'Anhanguera',
      course: 'Engenharia de Software',
      period: '5º período',
      expected: 'Previsão de conclusão: dezembro/2028',
      status: 'Em andamento',
    },
    disciplinesTitle: 'Disciplinas relevantes',
    disciplines: [
      'Algoritmos e Programação Estruturada',
      'Linguagem Orientada a Objetos',
      'Lógica e Matemática Computacional',
      'Análise Orientada a Objetos',
      'Modelagem de Dados',
      'Programação e Desenvolvimento de Banco de Dados',
      'Engenharia de Requisitos',
      'Engenharia de Software',
      'Computação em Nuvem',
      'Inteligência Artificial',
    ],
    certificationsTitle: 'Certificações',
    certifications: [
      { name: 'CS50x', issuer: 'Harvard University', url: 'https://cs50.harvard.edu/x/' },
      {
        name: 'AWS Academy Cloud Foundations',
        issuer: 'AWS Academy',
        url: 'https://aws.amazon.com/training/awsacademy/',
      },
      {
        name: 'Cyber Threat Management',
        issuer: 'Cisco Network Academy',
        url: 'https://www.netacad.com/courses/cyber-threat-management',
      },
    ],
  },
  concepts: {
    eyebrow: 'Conceitos',
    title: 'Conceitos que conheço',
    subtitle: 'Fundamentos aplicados nos projetos e na graduação.',
    items: [
      {
        title: 'Programação Orientada a Objetos',
        description: 'Classes, herança, polimorfismo e encapsulamento aplicados à modelagem de domínio.',
      },
      {
        title: 'APIs REST',
        description: 'Design de endpoints, verbos HTTP, status codes e contratos consistentes.',
      },
      {
        title: 'Autenticação e Autorização',
        description: 'JWT, cookies HttpOnly e controle de acesso por perfil (USER/ADMIN).',
      },
      {
        title: 'Arquitetura em Camadas',
        description: 'Separação clara entre controllers, services, repositórios e domínio.',
      },
      {
        title: 'Modelagem de Dados',
        description: 'Entidades, relacionamentos, chaves e normalização.',
      },
      {
        title: 'SQL e Bancos Relacionais',
        description: 'Consultas, joins, índices e integridade referencial com PostgreSQL.',
      },
      {
        title: 'Docker',
        description: 'Containerização de aplicações e ambientes reproduzíveis.',
      },
      {
        title: 'Computação em Nuvem',
        description: 'Fundamentos de cloud, serviços e deploy (AWS Academy).',
      },
      {
        title: 'Fundamentos de IA',
        description: 'Conceitos de aprendizado de máquina e aplicações práticas.',
      },
      {
        title: 'Engenharia de Requisitos',
        description: 'Levantamento, análise e documentação de requisitos.',
      },
      {
        title: 'Git e Versionamento',
        description: 'Branches, commits semânticos e fluxo de colaboração.',
      },
      {
        title: 'Testes de Software',
        description: 'Testes automatizados de regras de negócio e integração.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Vamos conversar',
    subtitle:
      'Estou aberto a oportunidades, freelas e boas conversas sobre back-end. Me chama por e-mail ou nas redes.',
    emailCta: 'Enviar e-mail',
    copyEmail: 'Copiar e-mail',
    copied: 'Copiado!',
  },
  footer: {
    builtWith: 'Feito com React, TypeScript e Tailwind CSS',
    rights: 'Todos os direitos reservados.',
    backToTop: 'Voltar ao topo',
  },
}

const en: Content = {
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    education: 'Education',
    concepts: 'Concepts',
    contact: 'Contact',
  },
  hero: {
    greeting: "Hi, I'm",
    role: 'Back-end Developer · Software Engineering Student',
    tagline:
      'I build APIs and interfaces — from data modeling to business rules — with a focus on Java, Spring Boot and clean code.',
    downloadCv: 'Download résumé',
    viewProjects: 'View projects',
    photoAlt: 'Profile photo',
    scroll: 'Scroll to explore',
  },
  about: {
    eyebrow: 'About me',
    title: 'From database to interface',
    paragraphs: [
      "I'm a Software Engineering student with about 2 years of hands-on experience building applications. I've delivered complete APIs and interfaces, covering data modeling, business rules and integration between layers.",
      'My focus is back-end with Java and Spring Boot, but I also work with C#/.NET, React, TypeScript, PostgreSQL and Docker. I like understanding the whole problem before writing code — and giving every layer a clear responsibility.',
    ],
    stats: [
      { value: '2+', label: 'years of hands-on experience' },
      { value: '3', label: 'complete projects' },
      { value: '5th', label: 'semester of Software Engineering' },
      { value: '3', label: 'certifications' },
    ],
    facts: [
      { label: 'Location', value: 'Brazil · Remote' },
      { label: 'Focus', value: 'Back-end · Java & Spring Boot' },
      { label: 'Education', value: 'Software Engineering (in progress)' },
      { label: 'Languages', value: 'Portuguese (native) · English (technical reading)' },
    ],
  },
  experience: {
    eyebrow: 'Experience',
    title: "Where I've been building",
    subtitle: 'Hands-on software development and customer-facing experience.',
    items: [
      {
        role: 'Software Development',
        company: 'Personal projects and technical challenges',
        period: '2025 – Present',
        description:
          'Building complete applications, including data modeling, REST APIs, business rules and UI integration.',
        bullets: [
          'Implemented JWT authentication and role-based access control (USER/ADMIN)',
          'Data persistence and layered code organization',
          'Projects delivered from scratch to a Docker-based environment',
        ],
      },
      {
        role: 'Customer Service',
        company: 'Snack bar',
        period: '2020 – Present',
        description:
          'Serving customers, answering product questions, taking orders, handling payments and keeping service organized.',
        bullets: [
          'Direct customer communication and problem solving',
          'Order registration and organization in a high-volume environment',
          'Cash handling and end-of-day closing',
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Projects',
    title: "What I've built",
    subtitle: 'Complete applications, from data model to interface.',
    codeLabel: 'Code',
    demoLabel: 'Demo',
    items: {
      expenses: {
        title: 'Household Expense Tracker',
        description:
          'App for tracking household expenses with transaction records and report queries. Built solo in a seven-day technical challenge, covering back-end, front-end and database.',
        highlights: ['Transactions and reports', 'Seven-day challenge'],
      },
      picpay: {
        title: 'PicPay Backend Challenge',
        description:
          'Transfer API between users and merchants, with balance validation, transaction restrictions, authorization and notifications.',
        highlights: ['Business rules', 'Automated tests'],
      },
      unspoken: {
        title: 'Unspoken Words',
        description:
          'Web app with JWT authentication stored in an HttpOnly cookie, focused on security and user experience.',
        highlights: ['JWT in HttpOnly cookie', 'Next.js interface'],
      },
    },
  },
  skills: {
    eyebrow: 'Skills',
    title: 'Everyday tools',
    subtitle: 'Technologies I use to build applications end to end.',
    groups: [
      { title: 'Languages', items: ['Java', 'C#', 'JavaScript', 'TypeScript'] },
      { title: 'Back-end', items: ['Spring Boot', 'ASP.NET Core', 'REST APIs', 'JWT', 'Access control'] },
      { title: 'Front-end', items: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'] },
      { title: 'Database', items: ['PostgreSQL', 'SQL', 'Data modeling', 'Flyway'] },
      { title: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Testing'] },
    ],
  },
  education: {
    eyebrow: 'Education',
    title: 'Academic background',
    subtitle: 'Ongoing degree and complementary certifications.',
    degree: {
      school: 'Anhanguera',
      course: 'Software Engineering',
      period: '5th semester',
      expected: 'Expected graduation: December 2028',
      status: 'In progress',
    },
    disciplinesTitle: 'Relevant coursework',
    disciplines: [
      'Structured Algorithms and Programming',
      'Object-Oriented Language',
      'Computational Logic and Mathematics',
      'Object-Oriented Analysis',
      'Data Modeling',
      'Database Programming and Development',
      'Requirements Engineering',
      'Software Engineering',
      'Cloud Computing',
      'Artificial Intelligence',
    ],
    certificationsTitle: 'Certifications',
    certifications: [
      { name: 'CS50x', issuer: 'Harvard University', url: 'https://cs50.harvard.edu/x/' },
      {
        name: 'AWS Academy Cloud Foundations',
        issuer: 'AWS Academy',
        url: 'https://aws.amazon.com/training/awsacademy/',
      },
      {
        name: 'Cyber Threat Management',
        issuer: 'Cisco Network Academy',
        url: 'https://www.netacad.com/courses/cyber-threat-management',
      },
    ],
  },
  concepts: {
    eyebrow: 'Concepts',
    title: 'Concepts I work with',
    subtitle: 'Fundamentals applied across projects and coursework.',
    items: [
      {
        title: 'Object-Oriented Programming',
        description: 'Classes, inheritance, polymorphism and encapsulation applied to domain modeling.',
      },
      {
        title: 'REST APIs',
        description: 'Endpoint design, HTTP verbs, status codes and consistent contracts.',
      },
      {
        title: 'Authentication & Authorization',
        description: 'JWT, HttpOnly cookies and role-based access control (USER/ADMIN).',
      },
      {
        title: 'Layered Architecture',
        description: 'Clear separation between controllers, services, repositories and domain.',
      },
      {
        title: 'Data Modeling',
        description: 'Entities, relationships, keys and normalization.',
      },
      {
        title: 'SQL & Relational Databases',
        description: 'Queries, joins, indexes and referential integrity with PostgreSQL.',
      },
      {
        title: 'Docker',
        description: 'Application containerization and reproducible environments.',
      },
      {
        title: 'Cloud Computing',
        description: 'Cloud fundamentals, services and deployment (AWS Academy).',
      },
      {
        title: 'AI Fundamentals',
        description: 'Machine learning concepts and practical applications.',
      },
      {
        title: 'Requirements Engineering',
        description: 'Elicitation, analysis and documentation of requirements.',
      },
      {
        title: 'Git & Version Control',
        description: 'Branching, meaningful commits and collaboration workflows.',
      },
      {
        title: 'Software Testing',
        description: 'Automated tests for business rules and integration.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's talk",
    subtitle:
      "I'm open to opportunities, freelance work and good conversations about back-end. Reach out by e-mail or on social.",
    emailCta: 'Send e-mail',
    copyEmail: 'Copy e-mail',
    copied: 'Copied!',
  },
  footer: {
    builtWith: 'Built with React, TypeScript and Tailwind CSS',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
}

export const content: Record<Lang, Content> = { pt, en }
