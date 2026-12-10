import { LocalizedText } from './profile.data';

export type ProjectCategory =
  | 'saas'
  | 'microservices'
  | 'ai-devtools'
  | 'fullstack-3d'
  | 'dotnet';

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export interface ProjectVideo {
  title: LocalizedText;
  description: LocalizedText;
  duration: string;
  youtubeId: string;
  url: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: LocalizedText;
  category: ProjectCategory;
  categoryLabel: LocalizedText;
  period: LocalizedText;
  role: LocalizedText;
  visibility: 'private-prod' | 'public' | 'academic-evidence';
  visibilityLabel: LocalizedText;
  featured?: boolean;
  repoUrl?: string;
  evidenceLinks?: { label: LocalizedText; url: string }[];
  presentationVideos?: ProjectVideo[];
  demoBadge?: LocalizedText;
  clientBadge?: LocalizedText;
  clientUrl?: string;
  summary: LocalizedText;
  problem: LocalizedText;
  architecture: LocalizedText;
  highlights: { es: string[]; en: string[] };
  metrics: ProjectMetric[];
  stack: string[];
  diagramType?: 'la-pelu' | 'aula-quest';
}

export const PROJECT_FILTERS: { id: 'all' | ProjectCategory; label: LocalizedText }[] = [
  { id: 'all', label: { es: 'Todos (9)', en: 'All (9)' } },
  { id: 'saas', label: { es: 'SaaS & Negocio', en: 'SaaS & Business' } },
  { id: 'microservices', label: { es: 'Microservicios', en: 'Microservices' } },
  { id: 'ai-devtools', label: { es: 'IA & DevTools', en: 'AI & DevTools' } },
  { id: 'fullstack-3d', label: { es: 'Full Stack & 3D', en: 'Full Stack & 3D' } },
  { id: 'dotnet', label: { es: '.NET', en: '.NET' } },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'la-pelu',
    title: 'La Pelu! (SoftZoni)',
    subtitle: {
      es: 'SaaS vertical B2B multi-tenant para peluquerías en producción',
      en: 'Multi-tenant vertical B2B SaaS for salons & barbershops in production',
    },
    category: 'saas',
    categoryLabel: { es: 'SaaS & Producción', en: 'SaaS & Production' },
    period: { es: 'Jul 2026 – Actualidad', en: 'Jul 2026 – Present' },
    role: {
      es: 'Fundador y único Full Stack Developer',
      en: 'Founder & Sole Full Stack Developer',
    },
    visibility: 'private-prod',
    visibilityLabel: {
      es: 'Repo privado · En producción',
      en: 'Private Repo · In Production',
    },
    featured: true,
    clientBadge: {
      es: 'Cliente pago real: Walter Luque Estilistas (Córdoba)',
      en: 'Paying client in production: Walter Luque Estilistas (Córdoba)',
    },
    clientUrl: 'https://walterluqueestilistas.softzoni.com',
    demoBadge: {
      es: 'Demo interactiva próximamente en demo.softzoni.com (entorno solo lectura con datos sintéticos)',
      en: 'Interactive demo coming soon at demo.softzoni.com (read-only with synthetic data)',
    },
    summary: {
      es: 'Plataforma integral multi-tenant para gestionar turnos, puestos, actividades, cierres de caja con reportes PDF, comisiones, inventario y branding propio de cada peluquería.',
      en: 'End-to-end multi-tenant platform managing bookings, stations, services, cash closings with PDF reports, commissions, inventory, and per-salon branding.',
    },
    problem: {
      es: 'Las peluquerías suelen coordinar turnos por chat, planillas sueltas y cierres de caja manuales, sin visibilidad mensual ni control de puestos, comisiones e inventario.',
      en: 'Salons often coordinate appointments over chat, scattered spreadsheets, and manual cash closings without monthly visibility or station/commission tracking.',
    },
    architecture: {
      es: 'Spring Boot 3 (Java 21) con aislamiento por schema de PostgreSQL por tenant, 23 migraciones Flyway (globales + tenant), seguridad JWT multi-rol + X-Super-Admin-Key, Bucket4j rate limiting, Redis streams/colas, WebSocket/STOMP en tiempo real, Angular 18 + Tailwind CSS y deploy Docker en Railway.',
      en: 'Spring Boot 3 (Java 21) with per-tenant PostgreSQL schema isolation, 23 Flyway migrations (global + tenant), multi-role JWT + X-Super-Admin-Key, Bucket4j rate limiting, Redis queues/streams, real-time WebSocket/STOMP, Angular 18 + Tailwind CSS, and Docker deployment on Railway.',
    },
    highlights: {
      es: [
        'Reservas online (incluidos invitados sin cuenta), agenda en vivo y flujo de check-in.',
        'Cierres de caja diarios/mensuales con reportes PDF descargables, comisiones de empleados y pedidos a proveedores.',
        'Recordatorios por email y WhatsApp (opt-in) más anonimización de datos personales (ClientAnonymizationService).',
        'Demo planificada en demo.softzoni.com con filtro READ_ONLY_DEMO y reseed nocturno automático.',
      ],
      en: [
        'Online booking (including guest checkout), live schedule, and check-in workflow.',
        'Daily/monthly cash closings with downloadable PDF reports, employee commissions, and supplier orders.',
        'Email and opt-in WhatsApp reminders plus personal data anonymization (ClientAnonymizationService).',
        'Planned demo at demo.softzoni.com featuring a READ_ONLY_DEMO filter and nightly automated reseed.',
      ],
    },
    metrics: [
      { label: { es: 'Commits propios', en: 'Commits' }, value: '690+' },
      { label: { es: 'Clases Java', en: 'Java Classes' }, value: '439' },
      { label: { es: 'Controladores REST', en: 'REST Controllers' }, value: '26' },
      { label: { es: 'Migraciones Flyway', en: 'Flyway Migrations' }, value: '23' },
      { label: { es: 'Componentes Angular', en: 'Angular Components' }, value: '52' },
      { label: { es: 'Tests automatizados', en: 'Automated Tests' }, value: '~140' },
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
    diagramType: 'la-pelu',
  },
  {
    slug: 'aula-quest',
    title: 'Aula Quest · Microservicio Roadmap',
    subtitle: {
      es: 'Plataforma gamificada construida por 130+ estudiantes (UTN FRC)',
      en: 'Gamified learning platform built by 130+ students (UTN FRC)',
    },
    category: 'microservices',
    categoryLabel: { es: 'Microservicios & Eventos', en: 'Microservices & Events' },
    period: { es: 'Sep – Nov 2026', en: 'Sep – Nov 2026' },
    role: {
      es: 'Backend Developer · Referente Técnico y parte Scrum Master (Grupo 10)',
      en: 'Backend Developer · Technical Lead & Co-Scrum Master (Group 10)',
    },
    visibility: 'academic-evidence',
    visibilityLabel: {
      es: 'Académico masivo · Evidencia pública en GitHub',
      en: 'Large-scale Academic · Public GitHub Evidence',
    },
    featured: true,
    evidenceLinks: [
      { label: { es: 'Cerebro técnico (tpi-g10-cerebro)', en: 'Technical Brain (tpi-g10-cerebro)' }, url: 'https://github.com/BenjaminPolzoni/tpi-g10-cerebro' },
      { label: { es: 'taiga-mcp', en: 'taiga-mcp' }, url: 'https://github.com/BenjaminPolzoni/taiga-mcp' },
      { label: { es: 'tpi-roadmap-mocks', en: 'tpi-roadmap-mocks' }, url: 'https://github.com/BenjaminPolzoni/tpi-roadmap-mocks' },
    ],
    presentationVideos: [
      {
        title: {
          es: 'Presentación completa de AulaQuest',
          en: 'AulaQuest Full Presentation',
        },
        description: {
          es: 'Presentación oficial de la plataforma educativa gamificada desarrollada en la Tecnicatura Universitaria en Programación (UTN FRC).',
          en: 'Official presentation of the gamified learning platform developed in the University Technician Degree in Programming (UTN FRC).',
        },
        duration: '41:57',
        youtubeId: 'gnN83pAGz1g',
        url: 'https://www.youtube.com/watch?v=gnN83pAGz1g',
      },
      {
        title: {
          es: 'Resumen y recorrido de la plataforma',
          en: 'Platform Overview & Walkthrough',
        },
        description: {
          es: 'Recorrido breve por la plataforma, mecánicas de gamificación, desafíos, experiencia (XP), rankings y módulos principales.',
          en: 'Short walkthrough of the platform, gamification mechanics, coding challenges, XP progression, leaderboards, and core modules.',
        },
        duration: '3:40',
        youtubeId: 'KdUW7zKKMUc',
        url: 'https://www.youtube.com/watch?v=KdUW7zKKMUc',
      },
    ],
    summary: {
      es: 'Microservicio Roadmap y editor visual de grafos dentro de una plataforma gamificada de múltiples equipos Scrum con integración por Kafka, Transactional Outbox, Neo4j y PostgreSQL.',
      en: 'Roadmap microservice and visual graph editor inside a multi-team Scrum gamified learning platform with Apache Kafka, Transactional Outbox, Neo4j, and PostgreSQL.',
    },
    problem: {
      es: 'Coordinar contratos estrictos, consistencia entre eventos de desafíos y progreso de alumnos, y un editor visual complejo entre 130+ estudiantes trabajando en paralelo.',
      en: 'Coordinating strict service contracts, consistency between challenge events and student progress, and a rich visual graph editor across 130+ students working in parallel.',
    },
    architecture: {
      es: 'Spring Boot + Spring Cloud (Eureka) consumiendo eventos del Motor de Desafíos por Apache Kafka con idempotencia y rectificación de XP, Transactional Outbox (NODE_COMPLETED, NODE_UNLOCKED), PostgreSQL + Neo4j, caché Caffeine, Resilience4j, Micrometer/Prometheus y frontend Angular 22 zoneless + Three.js.',
      en: 'Spring Boot + Spring Cloud (Eureka) consuming Challenge Engine events via Apache Kafka with idempotency and XP rectification, Transactional Outbox (NODE_COMPLETED, NODE_UNLOCKED), PostgreSQL + Neo4j, Caffeine cache, Resilience4j, Micrometer/Prometheus, and Angular 22 zoneless + Three.js frontend.',
    },
    highlights: {
      es: [
        '90 PRs mergeados (41 backend + 49 frontend, de 94 creados), 151 code reviews (77 BE + 74 FE) y ~600 commits.',
        'Suite BDD (Cucumber + Testcontainers) optimizada 4× más rápida: de 922 s a ~216 s.',
        'Editor visual de grafos de ~16k líneas en Angular 22 con nodos, puertos, ruteo de flechas, multi-roadmap por comisión y bioma cyberpunk 3D.',
        'Ranking por comisión con caché Caffeine, desempates, gate de prerrequisitos y dashboard por cohorte.',
      ],
      en: [
        '90 merged PRs (41 backend + 49 frontend, out of 94 created), 151 code reviews (77 BE + 74 FE), and ~600 commits.',
        'Optimized the Cucumber + Testcontainers BDD suite 4× faster: from 922 s down to ~216 s.',
        'Built ~16k-line Angular 22 visual graph editor with nodes, ports, arrow routing, per-cohort multi-roadmap, and a 3D cyberpunk biome.',
        'Implemented Caffeine-cached cohort rankings with tie-breakers, prerequisite gating, and cohort dashboard.',
      ],
    },
    metrics: [
      { label: { es: 'PRs mergeados', en: 'Merged PRs' }, value: '90' },
      { label: { es: 'Code reviews', en: 'Code Reviews' }, value: '151' },
      { label: { es: 'Commits propios', en: 'Commits' }, value: '~600' },
      { label: { es: 'Suite BDD más rápida', en: 'Faster BDD Suite' }, value: '4×' },
      { label: { es: 'Editor Angular', en: 'Angular Editor' }, value: '~16k LoC' },
      { label: { es: 'Estudiantes en proyecto', en: 'Project Contributors' }, value: '130+' },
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
      'JaCoCo',
      'Checkstyle / PMD',
      'Angular 22',
      'Three.js',
      'Docker',
    ],
    diagramType: 'aula-quest',
  },
  {
    slug: 'taiga-mcp',
    title: 'taiga-mcp',
    subtitle: {
      es: 'Servidor MCP de Taiga para Claude Code con instalador en un comando',
      en: 'Taiga MCP server for Claude Code with a one-command installer',
    },
    category: 'ai-devtools',
    categoryLabel: { es: 'IA & DevTools', en: 'AI & DevTools' },
    period: { es: '2026', en: '2026' },
    role: { es: 'Creador y mantenedor', en: 'Creator & Maintainer' },
    visibility: 'public',
    visibilityLabel: { es: 'Open Source · GitHub', en: 'Open Source · GitHub' },
    featured: true,
    repoUrl: 'https://github.com/BenjaminPolzoni/taiga-mcp',
    summary: {
      es: 'Servidor Model Context Protocol (MCP) para integrar Taiga directamente con Claude Code, adoptado por todo el equipo durante los sprints de Aula Quest.',
      en: 'Model Context Protocol (MCP) server integrating Taiga directly with Claude Code, adopted across the entire team during Aula Quest sprints.',
    },
    problem: {
      es: 'Gestionar épicas, user stories, sprints e issues en Taiga implicaba fricción manual y consultas incompletas por paginación al trabajar con agentes de IA.',
      en: 'Managing epics, user stories, sprints, and issues in Taiga caused manual friction and incomplete paginated reads when working with AI coding agents.',
    },
    architecture: {
      es: 'Servidor MCP en Python empaquetado en Docker con instalador en un comando vía Node.js (npx) y fix específico para recuperar colecciones completas sin truncar por paginación.',
      en: 'Python MCP server packaged in Docker with a one-command Node.js (npx) installer and a pagination fix to fetch complete collections without truncation.',
    },
    highlights: {
      es: [
        'Instalador en un solo comando (npx + Docker) usado por todo el equipo durante los sprints.',
        'Fix para obtener colecciones completas sin paginar al consultar historias y tareas.',
        'Integración fluida de Taiga en flujos de trabajo asistidos por Claude Code.',
      ],
      en: [
        'One-command installer (npx + Docker) adopted by the entire team during sprints.',
        'Fixed pagination handling so agents retrieve full unpaginated collections reliably.',
        'Seamless Taiga workflow integration inside Claude Code sessions.',
      ],
    },
    metrics: [
      { label: { es: 'Instalación', en: 'Setup' }, value: '1 comando' },
      { label: { es: 'Adopción', en: 'Adoption' }, value: 'Todo el equipo' },
    ],
    stack: ['Python', 'Docker', 'Node.js (npx)', 'MCP', 'Claude Code'],
  },
  {
    slug: 'pokefetch',
    title: 'PokéFetch / PokemonTCG',
    subtitle: {
      es: 'Simulador Full Stack de Pokémon TCG con motor de reglas y tablero 3D',
      en: 'Full Stack Pokémon TCG simulator with rules engine & 3D board',
    },
    category: 'fullstack-3d',
    categoryLabel: { es: 'Full Stack & 3D', en: 'Full Stack & 3D' },
    period: { es: 'Abr – Jun 2026', en: 'Apr – Jun 2026' },
    role: {
      es: 'Core Backend & 3D Frontend Developer (Programación III, UTN FRC)',
      en: 'Core Backend & 3D Frontend Developer (Programming III, UTN FRC)',
    },
    visibility: 'public',
    visibilityLabel: { es: 'Open Source · GitHub', en: 'Open Source · GitHub' },
    repoUrl: 'https://github.com/pablo-biasco-411953/PokemonTCG',
    summary: {
      es: 'Simulador de batallas de Pokémon TCG con motor de reglas desacoplado mediante patrones de diseño, internacionalización completa y tablero 3D interactivo en Three.js.',
      en: 'Pokémon TCG battle simulator featuring a design-pattern-driven rules engine, full internationalization, and an interactive Three.js 3D game board.',
    },
    problem: {
      es: 'Modelar reglas de cartas coleccionables extensibles, estados de turno y una interfaz 3D fluida manteniendo alta calidad y cobertura de pruebas.',
      en: 'Modeling extensible trading-card rules, turn state transitions, and a smooth 3D board interface while keeping high test coverage.',
    },
    architecture: {
      es: 'Backend en Java 21 + Spring Boot refactorizado con patrones de diseño, suite JUnit con 90% de cobertura y frontend Angular + TypeScript + Three.js con i18n.',
      en: 'Java 21 + Spring Boot backend refactored with design patterns, JUnit suite reaching 90% coverage, and an Angular + TypeScript + Three.js frontend with i18n.',
    },
    highlights: {
      es: [
        '~94 commits propios (28% del repositorio total).',
        'Motor de reglas refactorizado aplicando patrones de diseño limpios.',
        '90% de cobertura de tests automatizados en JUnit.',
        'Tablero 3D en Three.js y soporte multi-idioma (i18n).',
      ],
      en: [
        '~94 authored commits (28% of the entire repository).',
        'Refactored rules engine using clean object-oriented design patterns.',
        '90% automated JUnit test coverage.',
        '3D tabletop board built with Three.js and full i18n support.',
      ],
    },
    metrics: [
      { label: { es: 'Cobertura de tests', en: 'Test Coverage' }, value: '90%' },
      { label: { es: 'Commits propios', en: 'Commits' }, value: '~94 (28%)' },
    ],
    stack: ['Java 21', 'Spring Boot', 'JUnit', 'Angular', 'TypeScript', 'Three.js'],
  },
  {
    slug: 'lado3d',
    title: 'Lado3D',
    subtitle: {
      es: 'Sistema CRM + ERP para emprendimiento de impresión 3D',
      en: 'CRM + ERP system for a 3D printing business',
    },
    category: 'saas',
    categoryLabel: { es: 'SaaS & Negocio', en: 'SaaS & Business' },
    period: { es: '2025 – 2026', en: '2025 – 2026' },
    role: { es: 'Creador y desarrollador', en: 'Creator & Developer' },
    visibility: 'public',
    visibilityLabel: { es: 'Open Source · GitHub', en: 'Open Source · GitHub' },
    repoUrl: 'https://github.com/BenjaminPolzoni/Lado3D',
    summary: {
      es: 'Sistema CRM + ERP nacido de la experiencia real con impresión 3D para gestionar clientes, pedidos, costos de producción y base de datos mediante Web API.',
      en: 'CRM + ERP system born from hands-on 3D printing experience to manage customers, print orders, production costs, and persistence through a Web API.',
    },
    problem: {
      es: 'Controlar cotizaciones, filamento, tiempos de máquina, clientes y entregas de un taller de impresión 3D fuera de planillas manuales.',
      en: 'Tracking quotes, filament usage, print time, clients, and deliveries for a 3D printing shop outside manual spreadsheets.',
    },
    architecture: {
      es: 'Web API conectada a base de datos relacional para centralizar operaciones CRM y ERP.',
      en: 'Web API backed by a relational database centralizing CRM and ERP workflows.',
    },
    highlights: {
      es: [
        'Modelado de pedidos de impresión 3D, clientes y seguimiento operativo.',
        'Nacido de una necesidad real del rubro de impresión 3D.',
      ],
      en: [
        'Modeled 3D printing orders, customer records, and operational tracking.',
        'Built from real-world 3D printing domain experience.',
      ],
    },
    metrics: [
      { label: { es: 'Dominio', en: 'Domain' }, value: 'CRM + ERP' },
    ],
    stack: ['Web API', 'SQL', 'Backend', 'CRM / ERP'],
  },
  {
    slug: 'ahiva-airtable-api',
    title: 'AhivaAirTableApi',
    subtitle: {
      es: 'Web API en C# / ASP.NET Core integrada con Airtable para paquetería',
      en: 'C# / ASP.NET Core Web API integrated with Airtable for parcel logistics',
    },
    category: 'dotnet',
    categoryLabel: { es: '.NET & Integraciones', en: '.NET & Integrations' },
    period: { es: '2025', en: '2025' },
    role: { es: 'Desarrollador Backend .NET', en: '.NET Backend Developer' },
    visibility: 'private-prod',
    visibilityLabel: { es: 'Proyecto .NET', en: '.NET Project' },
    summary: {
      es: 'Web API desarrollada en C# / ASP.NET Core integrada con Airtable para un negocio de paquetería uruguaya, aportando respaldo práctico en ecosistema .NET.',
      en: 'Web API built with C# / ASP.NET Core integrated with Airtable for a Uruguayan parcel-delivery business, providing practical production experience in the .NET ecosystem.',
    },
    problem: {
      es: 'Exponer endpoints estructurados sobre la operación logística alojada en Airtable con validaciones y persistencia en el ecosistema .NET.',
      en: 'Exposing structured API endpoints over logistics operations stored in Airtable with validation and persistence in the .NET stack.',
    },
    architecture: {
      es: 'ASP.NET Core Web API en C#, Entity Framework, T-SQL y cliente HTTP hacia Airtable API.',
      en: 'ASP.NET Core Web API in C#, Entity Framework, T-SQL, and typed HTTP integration with the Airtable API.',
    },
    highlights: {
      es: [
        'Integración directa con Airtable API desde servicios en C# / ASP.NET Core.',
        'Respaldo práctico con Entity Framework y T-SQL.',
      ],
      en: [
        'Direct Airtable API integration from C# / ASP.NET Core services.',
        'Hands-on persistence with Entity Framework and T-SQL.',
      ],
    },
    metrics: [
      { label: { es: 'Ecosistema', en: 'Ecosystem' }, value: '.NET / C#' },
    ],
    stack: ['C#', 'ASP.NET Core Web API', 'Entity Framework', 'T-SQL', 'Airtable API'],
  },
  {
    slug: 'tpi-roadmap-mocks',
    title: 'tpi-roadmap-mocks',
    subtitle: {
      es: 'Entorno dockerizado de mocks con API Gateway + Eureka',
      en: 'Dockerized mock stack with API Gateway + Eureka',
    },
    category: 'microservices',
    categoryLabel: { es: 'Microservicios & Infra', en: 'Microservices & Infra' },
    period: { es: 'Sep – Nov 2026', en: 'Sep – Nov 2026' },
    role: { es: 'Creador y mantenedor', en: 'Creator & Maintainer' },
    visibility: 'public',
    visibilityLabel: { es: 'Open Source · GitHub', en: 'Open Source · GitHub' },
    repoUrl: 'https://github.com/BenjaminPolzoni/tpi-roadmap-mocks',
    summary: {
      es: 'Stack dockerizado de servicios mock junto a Spring Cloud Gateway y Eureka para desarrollar y probar el microservicio Roadmap sin bloquearse por dependencias de otros equipos.',
      en: 'Dockerized mock services stack with Spring Cloud Gateway and Eureka enabling independent development and testing of the Roadmap microservice without external team blockers.',
    },
    problem: {
      es: 'En un proyecto de 130+ estudiantes, esperar a que todos los microservicios vecinos estén estables frenaba la entrega y las pruebas locales.',
      en: 'Across a 130+ student project, waiting on neighboring microservices to stabilize blocked local development and integration testing.',
    },
    architecture: {
      es: 'Orquestación Docker Compose levantando Eureka Service Discovery, Spring Cloud Gateway y servicios simulados por contrato.',
      en: 'Docker Compose orchestration spinning up Eureka Service Discovery, Spring Cloud Gateway, and contract-aligned mock services.',
    },
    highlights: {
      es: [
        'Desbloqueó el desarrollo paralelo e integración local del equipo.',
        'Alineado a los contratos reales del API Gateway y Eureka.',
      ],
      en: [
        'Unblocked parallel local development and integration testing for the team.',
        'Aligned with real API Gateway and Eureka service discovery contracts.',
      ],
    },
    metrics: [
      { label: { es: 'Objetivo', en: 'Goal' }, value: 'Zero blockers' },
    ],
    stack: ['Docker', 'Docker Compose', 'Spring Cloud Gateway', 'Eureka'],
  },
  {
    slug: 'base-learning-platform',
    title: 'base-learning-platform',
    subtitle: {
      es: 'Mock 3D de plataforma de e-learning con mapa interactivo en Three.js',
      en: '3D e-learning platform prototype with interactive Three.js unit map',
    },
    category: 'fullstack-3d',
    categoryLabel: { es: 'Full Stack & 3D', en: 'Full Stack & 3D' },
    period: { es: '2026', en: '2026' },
    role: { es: 'Autor', en: 'Author' },
    visibility: 'public',
    visibilityLabel: { es: 'Open Source · GitHub', en: 'Open Source · GitHub' },
    repoUrl: 'https://github.com/BenjaminPolzoni/base-learning-platform',
    summary: {
      es: 'Prototipo interactivo de plataforma educativa con mapa espacial 3D de unidades implementado en Angular, TypeScript y Three.js.',
      en: 'Interactive e-learning platform prototype featuring a 3D spatial unit map built with Angular, TypeScript, and Three.js.',
    },
    problem: {
      es: 'Validar la experiencia visual y navegación 3D de roadmaps de aprendizaje antes de llevar conceptos avanzados a producción académica.',
      en: 'Validating 3D spatial navigation and visual UX for learning roadmaps ahead of full-scale implementation.',
    },
    architecture: {
      es: 'Aplicación Angular modular con escena Three.js interactiva para navegación por unidades.',
      en: 'Modular Angular application integrating an interactive Three.js scene for unit navigation.',
    },
    highlights: {
      es: [
        'Exploración temprana de renderizado 3D con Three.js dentro de Angular.',
        'Base conceptual para los entornos visuales de Aula Quest.',
      ],
      en: [
        'Early exploration of Three.js 3D rendering integrated in Angular.',
        'Conceptual groundwork for Aula Quest visual environments.',
      ],
    },
    metrics: [
      { label: { es: 'Motor 3D', en: '3D Engine' }, value: 'Three.js' },
    ],
    stack: ['Angular', 'TypeScript', 'Three.js'],
  },
  {
    slug: 'tpi-g10-cerebro',
    title: 'tpi-g10-cerebro',
    subtitle: {
      es: 'Vault público de arquitectura, contratos y Scrum del Grupo 10',
      en: 'Public Obsidian architecture, contracts & Scrum brain for Group 10',
    },
    category: 'ai-devtools',
    categoryLabel: { es: 'IA & Arquitectura', en: 'AI & Architecture' },
    period: { es: 'Sep – Nov 2026', en: 'Sep – Nov 2026' },
    role: { es: 'Autor y curador técnico', en: 'Author & Technical Curator' },
    visibility: 'public',
    visibilityLabel: { es: 'Open Source · GitHub', en: 'Open Source · GitHub' },
    repoUrl: 'https://github.com/BenjaminPolzoni/tpi-g10-cerebro',
    summary: {
      es: 'Vault público de Obsidian del Grupo 10 que centraliza contratos de microservicios, decisiones de arquitectura (ADRs) y planificación de sprints, usado también como fuente de verdad para agentes de IA.',
      en: 'Public Obsidian knowledge vault for Group 10 centralizing microservice contracts, architecture decisions, and sprint planning—also serving as the single source of truth for AI agents.',
    },
    problem: {
      es: 'Evitar deriva documental entre múltiples desarrolladores y agentes de IA manteniendo contratos y decisiones técnicas versionadas en un solo lugar.',
      en: 'Preventing documentation drift across developers and AI agents by keeping contracts and architecture decisions versioned in one place.',
    },
    architecture: {
      es: 'Repositorio estructurado en Markdown / Obsidian versionado en Git como cerebro operativo del equipo.',
      en: 'Structured Markdown / Obsidian repository versioned in Git as the team operational brain.',
    },
    highlights: {
      es: [
        'Fuente de verdad única para humanos y agentes (Claude Code / Antigravity).',
        'Contratos de eventos Kafka, endpoints REST, decisiones de diseño y retrospectivas.',
      ],
      en: [
        'Single source of truth for both engineers and AI agents (Claude Code / Antigravity).',
        'Documents Kafka event contracts, REST endpoints, design decisions, and sprint retros.',
      ],
    },
    metrics: [
      { label: { es: 'Rol', en: 'Role' }, value: 'Source of Truth' },
    ],
    stack: ['Obsidian', 'Markdown', 'Arquitectura', 'Scrum'],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
