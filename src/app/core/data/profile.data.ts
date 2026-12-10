export type Lang = 'es' | 'en';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface KpiMetric {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  project: string;
  slug: string;
  period: LocalizedText;
  location: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  highlights: { es: string[]; en: string[] };
  metrics: { label: LocalizedText; value: string }[];
  stack: string[];
  badge?: LocalizedText;
  isFeatured?: boolean;
  presentationLinks?: { label: LocalizedText; url: string }[];
}

export interface EducationItem {
  id: string;
  institution: string;
  title: LocalizedText;
  period: LocalizedText;
  status: LocalizedText;
  details: LocalizedText;
}

export interface StackCategory {
  id: string;
  name: LocalizedText;
  accent: 'brand' | 'sky' | 'indigo';
  items: string[];
}

export interface AiValidationPillar {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const PROFILE_IDENTITY = {
  name: 'Benjamin Polzoni',
  kicker: 'backend · full stack · AI-assisted',
  location: {
    es: 'Córdoba, Argentina (UTC-3)',
    en: 'Córdoba, Argentina (UTC-3)',
  },
  availability: {
    es: 'Remoto mundial o presencial con mudanza · Inicio en 5 días · Jornada completa (salvo fechas puntuales de finales UTN con aviso anticipado)',
    en: 'Worldwide remote or on-site with relocation · Available in 5 days · Full-time (except specific UTN final exam dates with advance notice)',
  },
  headline: {
    es: 'Backend Developer Java · Spring Boot | Full Stack con Angular | Fundador de SoftZoni',
    en: 'Backend Developer Java · Spring Boot | Full Stack with Angular | Founder of SoftZoni',
  },
  valueProposition: {
    es: 'Construyo y opero software que usan negocios reales.',
    en: 'I build and run software that real businesses use.',
  },
  bio: {
    es: 'Desarrollador Backend especializado en Java 21 y Spring Boot 3, con foco en arquitecturas multi-tenant, microservicios event-driven y entrega Full Stack con Angular. Fundador de SoftZoni y creador de La Pelu!, SaaS B2B en producción con cliente pago real en Córdoba.',
    en: 'Backend Developer specialized in Java 21 and Spring Boot 3, focused on multi-tenant architectures, event-driven microservices, and Full Stack delivery with Angular. Founder of SoftZoni and creator of La Pelu!, a B2B SaaS running in production with a real paying client in Córdoba.',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/benjamin-polzoni/',
    githubPersonal: 'https://github.com/BenjaminPolzoni',
    githubOrg: 'https://github.com/SoftZoni',
    cvEs: '/assets/cv/Benjamin-Polzoni-CV-es.pdf',
    cvEn: '/assets/cv/Benjamin-Polzoni-CV-en.pdf',
  },
  images: {
    profile: '/assets/images/benjamin-portrait.jpg',
    softzoniLogo: '/assets/images/softzoni-logo.jpg',
    softzoniBrandHero: '/assets/images/softzoni-brand-hero.jpg',
    softzoniBrandCode: '/assets/images/softzoni-brand-code.jpg',
  },
} as const;

/**
 * Dynamic email assembly to avoid exposing plain-text email in HTML or static hrefs.
 */
export function getContactEmail(): string {
  const local = ['benja', 'polzoni'].join('');
  const domain = ['gmail', 'com'].join('.');
  return `${local}@${domain}`;
}

export const HERO_KPIS: KpiMetric[] = [
  {
    id: 'commits-lapelu',
    value: 690,
    suffix: '+',
    label: {
      es: 'Commits en La Pelu!',
      en: 'Commits in La Pelu!',
    },
    detail: {
      es: '439 clases Java · 26 REST · 52 comp. Angular',
      en: '439 Java classes · 26 REST · 52 Angular comp.',
    },
  },
  {
    id: 'github-contribs',
    value: 2312,
    prefix: '~',
    label: {
      es: 'Contribuciones en GitHub',
      en: 'GitHub Contributions',
    },
    detail: {
      es: 'Último año · Java, Spring, Angular y MCP',
      en: 'Last year · Java, Spring, Angular & MCP',
    },
  },
  {
    id: 'aula-prs',
    value: 90,
    label: {
      es: 'PRs mergeados en Aula Quest',
      en: 'Merged PRs in Aula Quest',
    },
    detail: {
      es: '151 code reviews · ~600 commits · 130+ devs',
      en: '151 code reviews · ~600 commits · 130+ devs',
    },
  },
  {
    id: 'bdd-speedup',
    value: 4,
    suffix: '×',
    label: {
      es: 'Suite BDD optimizada',
      en: 'Faster BDD Test Suite',
    },
    detail: {
      es: 'Cucumber + Testcontainers: 922 s → ~216 s',
      en: 'Cucumber + Testcontainers: 922 s → ~216 s',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'softzoni-lapelu',
    organization: 'SoftZoni',
    project: 'La Pelu!',
    slug: 'la-pelu',
    period: {
      es: 'Julio 2026 – Actualidad',
      en: 'July 2026 – Present',
    },
    location: {
      es: 'Remoto · Córdoba, Argentina',
      en: 'Remote · Córdoba, Argentina',
    },
    role: {
      es: 'Fundador y Full Stack Developer (único desarrollador)',
      en: 'Founder & Full Stack Developer (sole developer)',
    },
    badge: {
      es: 'En producción · Cliente pago real',
      en: 'In Production · Paying Client',
    },
    isFeatured: true,
    summary: {
      es: 'SaaS vertical B2B multi-tenant de gestión integral para peluquerías en producción con Walter Luque Estilistas (Córdoba). Resuelve organización de turnos, puestos y actividades, cierres de caja diarios/mensuales con reportes PDF y personalización de marca por salón.',
      en: 'Vertical B2B multi-tenant SaaS for end-to-end barbershop & salon management running in production with Walter Luque Estilistas (Córdoba). Handles appointment scheduling, stations and services, daily/monthly cash closings with PDF reports, and per-salon branding.',
    },
    highlights: {
      es: [
        'Aislamiento multi-tenant real con un schema de PostgreSQL por tenant, feature flags por cliente y panel super-admin (X-Super-Admin-Key).',
        'Backend Java 21 + Spring Boot 3 con JWT por roles (CLIENT, EMPLOYEE, ADMIN + super-admin), rate limiting con Bucket4j y bloqueo por intentos fallidos.',
        'Notificaciones en tiempo real por WebSocket/STOMP, colas/streams en Redis, emails y recordatorios por WhatsApp (opt-in) y anonimización de datos personales (ClientAnonymizationService).',
        'Frontend Angular 18 + Tailwind CSS con reservas online (incluidos invitados sin cuenta), agenda/check-in, comisiones, inventario, pedidos a proveedores y métricas de retención.',
        'Despliegue con Docker y Railway, pre-deploy automático de 23 migraciones Flyway (globales + por tenant) y healthcheck en /actuator/health.',
      ],
      en: [
        'True multi-tenant isolation using one PostgreSQL schema per tenant, per-client feature flags, and a super-admin panel (X-Super-Admin-Key).',
        'Java 21 + Spring Boot 3 backend with role-based JWT (CLIENT, EMPLOYEE, ADMIN + super-admin), Bucket4j rate limiting, and failed-attempt account lockout.',
        'Real-time WebSocket/STOMP notifications, Redis queues/streams, email & opt-in WhatsApp reminders, and personal data anonymization (ClientAnonymizationService).',
        'Angular 18 + Tailwind CSS frontend covering online booking (including guest checkout), agenda & check-in, staff commissions, inventory, supplier orders, and retention metrics.',
        'Deployed with Docker & Railway, automated pre-deploy execution of 23 Flyway migrations (global + per-tenant), and /actuator/health monitoring.',
      ],
    },
    metrics: [
      { label: { es: 'Commits propios', en: 'Commits' }, value: '690+' },
      { label: { es: 'Clases Java', en: 'Java Classes' }, value: '439' },
      { label: { es: 'Controladores REST', en: 'REST Controllers' }, value: '26' },
      { label: { es: 'Migraciones Flyway', en: 'Flyway Migrations' }, value: '23' },
      { label: { es: 'Componentes Angular', en: 'Angular Components' }, value: '52' },
      { label: { es: 'Tests (96 BE + 43 FE)', en: 'Tests (96 BE + 43 FE)' }, value: '~140' },
    ],
    stack: [
      'Java 21',
      'Spring Boot 3',
      'PostgreSQL (Multi-Tenant)',
      'Flyway',
      'Redis',
      'WebSocket / STOMP',
      'Bucket4j',
      'JWT',
      'Angular 18',
      'Tailwind CSS',
      'Docker',
      'Railway',
    ],
  },
  {
    id: 'aula-quest-tpi',
    organization: 'UTN FRC · TPI',
    project: 'Aula Quest · Microservicio Roadmap',
    slug: 'aula-quest',
    period: {
      es: 'Septiembre – Noviembre 2026',
      en: 'September – November 2026',
    },
    location: {
      es: 'Híbrido · Córdoba, Argentina',
      en: 'Hybrid · Córdoba, Argentina',
    },
    role: {
      es: 'Backend Developer · Referente Técnico y parte Scrum Master (Grupo 10)',
      en: 'Backend Developer · Technical Lead & Co-Scrum Master (Group 10)',
    },
    badge: {
      es: '130+ estudiantes · Escala Scrum',
      en: '130+ Students · Scrum at Scale',
    },
    isFeatured: true,
    presentationLinks: [
      {
        label: { es: 'Presentación completa (42 min)', en: 'Full presentation (42 min)' },
        url: 'https://www.youtube.com/watch?v=gnN83pAGz1g',
      },
      {
        label: { es: 'Resumen y recorrido (3:40)', en: 'Overview & walkthrough (3:40)' },
        url: 'https://www.youtube.com/watch?v=KdUW7zKKMUc',
      },
    ],
    summary: {
      es: 'Plataforma de aprendizaje gamificado construida por 130+ estudiantes organizados en equipos Scrum con CI en GitHub Actions y gestión en Taiga. Liderazgo técnico en el microservicio Roadmap y su editor visual de grafos.',
      en: 'Gamified learning platform built by 130+ students organized into Scrum teams with GitHub Actions CI and Taiga management. Technical leadership across the Roadmap microservice and its visual graph editor.',
    },
    highlights: {
      es: [
        'Consumo de eventos del Motor de Desafíos por Apache Kafka con schema estricto, idempotencia y rectificación de XP.',
        'Implementación de Transactional Outbox (NODE_COMPLETED, NODE_UNLOCKED), gate de prerrequisitos entre unidades y sistema de XP/niveles.',
        'Ranking por comisión con caché Caffeine y desempates, persistencia de layout de grafo y dashboard por cohorte.',
        'Frontend en Angular 22 (Signals, zoneless) con editor visual de grafos (~16k líneas), ruteo de flechas, multi-roadmap por comisión, insignias y bioma cyberpunk 3D en Three.js.',
        'Optimización 4× de la suite BDD (Cucumber + Testcontainers) de 922 s a ~216 s.',
      ],
      en: [
        'Consumed Challenge Engine events via Apache Kafka with strict schema validation, idempotency, and XP rectification.',
        'Implemented Transactional Outbox (NODE_COMPLETED, NODE_UNLOCKED), cross-unit prerequisite gating, and XP/level progression.',
        'Built cohort leaderboards with Caffeine cache and tie-breakers, persisted graph layouts, and cohort analytics dashboard.',
        'Contributed Angular 22 (Signals, zoneless) visual graph editor (~16k lines), arrow routing, per-cohort roadmaps, badges, and a 3D cyberpunk biome in Three.js.',
        'Optimized the Cucumber + Testcontainers BDD suite 4× faster, cutting runtime from 922 s down to ~216 s.',
      ],
    },
    metrics: [
      { label: { es: 'PRs mergeados (de 94)', en: 'Merged PRs (of 94)' }, value: '90' },
      { label: { es: 'Code reviews (77 BE / 74 FE)', en: 'Code Reviews' }, value: '151' },
      { label: { es: 'Commits propios', en: 'Commits' }, value: '~600' },
      { label: { es: 'Editor visual Angular', en: 'Angular Graph Editor' }, value: '~16k LoC' },
      { label: { es: 'Aceleración BDD', en: 'BDD Speedup' }, value: '4×' },
    ],
    stack: [
      'Java 21',
      'Spring Boot',
      'Spring Cloud (Eureka)',
      'Apache Kafka',
      'PostgreSQL',
      'Neo4j',
      'Flyway',
      'Resilience4j',
      'Caffeine',
      'Micrometer / Prometheus',
      'Cucumber',
      'Testcontainers',
      'Angular 22',
      'Three.js',
      'Docker',
    ],
  },
];

export const AI_METHODOLOGY = {
  quote: {
    es: 'Uso la IA como parte central de mi forma de trabajar, no como atajo: orquesto agentes con Claude Code y Antigravity, escribo skills propias y construí servidores MCP a medida. Eso me permite entregar rápido sin resignar tests, revisiones ni documentación.',
    en: 'AI is a core part of how I work, not a shortcut: I orchestrate agents with Claude Code and Antigravity, write custom skills, and built tailored MCP servers. That lets me ship fast without giving up tests, reviews, or documentation.',
  },
  pillars: [
    {
      step: '01',
      title: {
        es: 'Contrastar contra la fuente de verdad',
        en: 'Cross-check against the source of truth',
      },
      description: {
        es: 'Cada propuesta se contrasta con los contratos de arquitectura y el cerebro técnico del proyecto (como tpi-g10-cerebro) antes de escribir código.',
        en: 'Every proposal is verified against architecture contracts and the project knowledge base (such as tpi-g10-cerebro) before writing code.',
      },
    },
    {
      step: '02',
      title: {
        es: 'Cumplimiento de reglas de negocio',
        en: 'Strict business-rule enforcement',
      },
      description: {
        es: 'Validación manual de invariantes críticas: aislamiento multi-tenant, idempotencia de eventos, permisos por rol y flujos reales de dominio.',
        en: 'Manual verification of critical domain invariants: multi-tenant isolation, event idempotency, role permissions, and real business workflows.',
      },
    },
    {
      step: '03',
      title: {
        es: 'Tests automatizados y validaciones reales',
        en: 'Automated tests & real runtime checks',
      },
      description: {
        es: 'Nada se da por bueno hasta que pasan unitarios, integración y BDD (JUnit 5, Cucumber, Testcontainers, JaCoCo, Checkstyle/PMD).',
        en: 'Nothing ships until unit, integration, and BDD suites pass (JUnit 5, Cucumber, Testcontainers, JaCoCo, Checkstyle/PMD).',
      },
    },
    {
      step: '04',
      title: {
        es: 'Explicación explícita del por qué',
        en: 'Explicit reasoning behind every decision',
      },
      description: {
        es: 'Exijo justificación técnica de cada trade-off propuesto por el agente y la comparo contra el diseño esperado y la mantenibilidad a largo plazo.',
        en: 'I require explicit technical rationale for each trade-off proposed by the agent and compare it against the target architecture.',
      },
    },
  ] as AiValidationPillar[],
};

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'backend-java',
    name: { es: 'Backend (Java / Spring)', en: 'Backend (Java / Spring)' },
    accent: 'brand',
    items: [
      'Java 21',
      'Spring Boot 3',
      'Spring Framework',
      'Spring Security',
      'Spring Data JPA',
      'Spring Cloud (Eureka)',
      'Hibernate / JPA',
      'APIs REST',
      'OpenAPI / Swagger',
      'Microservicios',
      'Event-Driven Architecture',
      'Transactional Outbox',
      'Resilience4j',
      'JWT',
      'WebSocket / STOMP',
      'Maven',
    ],
  },
  {
    id: 'dotnet',
    name: { es: '.NET', en: '.NET' },
    accent: 'indigo',
    items: ['C#', 'ASP.NET Core Web API', 'Entity Framework', 'T-SQL'],
  },
  {
    id: 'data-messaging',
    name: { es: 'Datos y mensajería', en: 'Data & Messaging' },
    accent: 'sky',
    items: [
      'PostgreSQL',
      'SQL Server',
      'SQL',
      'Flyway',
      'Redis',
      'Apache Kafka',
      'Neo4j / Cypher',
      'Apache Cassandra',
      'Multi-tenancy (schema por tenant)',
    ],
  },
  {
    id: 'frontend',
    name: { es: 'Frontend', en: 'Frontend' },
    accent: 'brand',
    items: [
      'Angular (18 / 22 · Signals & zoneless)',
      'TypeScript',
      'JavaScript',
      'RxJS',
      'HTML5',
      'CSS3 / SCSS',
      'Tailwind CSS',
      'Three.js',
    ],
  },
  {
    id: 'testing',
    name: { es: 'Testing y calidad', en: 'Testing & Quality' },
    accent: 'sky',
    items: [
      'JUnit 5',
      'Mockito',
      'Cucumber / BDD',
      'Testcontainers',
      'JaCoCo',
      'Checkstyle',
      'PMD',
      'Code Review',
    ],
  },
  {
    id: 'devops',
    name: { es: 'DevOps y observabilidad', en: 'DevOps & Observability' },
    accent: 'indigo',
    items: [
      'Docker',
      'Docker Compose',
      'CI/CD',
      'GitHub Actions',
      'Git',
      'Railway',
      'Micrometer / Prometheus',
    ],
  },
  {
    id: 'ai',
    name: { es: 'IA aplicada', en: 'Applied AI' },
    accent: 'brand',
    items: [
      'Claude Code',
      'Antigravity',
      'Model Context Protocol (MCP)',
      'Orca Orchestration',
      'Skills propias',
      'Ingeniería de prompts',
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'utn-tup',
    institution: 'UTN — Facultad Regional Córdoba (UTN FRC)',
    title: {
      es: 'Tecnicatura Universitaria en Programación (TUP)',
      en: 'University Technician Degree in Programming (TUP)',
    },
    period: {
      es: 'Febrero 2024 – Egreso previsto mitad de 2027',
      en: 'February 2024 – Expected graduation mid-2027',
    },
    status: {
      es: 'Cursada completa · Finales y trabajo final en curso',
      en: 'Coursework completed · Final exams & capstone in progress',
    },
    details: {
      es: 'Formación universitaria orientada a programación, bases de datos, arquitectura de software, metodologías ágiles y trabajo integrador en escala.',
      en: 'University training focused on software engineering, databases, system architecture, agile methodologies, and large-scale capstone delivery.',
    },
  },
  {
    id: 'coderhouse-dw',
    institution: 'Coderhouse',
    title: {
      es: 'Desarrollo Web (HTML / CSS)',
      en: 'Web Development (HTML / CSS)',
    },
    period: {
      es: '2023',
      en: '2023',
    },
    status: {
      es: 'Nota 10 · Top 10 de la camada · Certificado ID 6505b2bcad475d407c156400',
      en: 'Grade 10 · Top 10 of cohort · Certificate ID 6505b2bcad475d407c156400',
    },
    details: {
      es: 'Maquetado semántico, responsive design, arquitectura CSS y optimización web.',
      en: 'Semantic HTML, responsive layout systems, CSS architecture, and web optimization.',
    },
  },
  {
    id: 'coderhouse-js',
    institution: 'Coderhouse',
    title: {
      es: 'JavaScript',
      en: 'JavaScript',
    },
    period: {
      es: 'Octubre – Noviembre 2023',
      en: 'October – November 2023',
    },
    status: {
      es: 'Completado',
      en: 'Completed',
    },
    details: {
      es: 'Fundamentos del lenguaje, asincronía, manipulación del DOM y consumo de APIs.',
      en: 'Language fundamentals, async workflows, DOM manipulation, and API integration.',
    },
  },
];

export const LANGUAGES_SPOKEN = [
  {
    name: { es: 'Español', en: 'Spanish' },
    level: { es: 'Nativo', en: 'Native' },
  },
  {
    name: { es: 'Inglés', en: 'English' },
    level: {
      es: 'Inglés intermedio (B1) · estudiando para B2',
      en: 'Intermediate English (B1) · studying for B2',
    },
  },
];
