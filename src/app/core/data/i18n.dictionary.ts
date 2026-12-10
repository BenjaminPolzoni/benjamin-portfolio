import { Lang } from './profile.data';

export interface UiDictionary {
  nav: {
    home: string;
    projects: string;
    softzoni: string;
    about: string;
    downloadCv: string;
    menuLabel: string;
  };
  hero: {
    statusBadge: string;
    subtitleLine: string;
    viewProjects: string;
    exploreSoftzoni: string;
    downloadCv: string;
    contactMe: string;
    scrollHint: string;
    availabilityLabel: string;
  };
  home: {
    kpisKicker: string;
    kpisTitle: string;
    graphKicker: string;
    graphTitle: string;
    graphSubtitle: string;
    featuredKicker: string;
    featuredTitle: string;
    featuredSubtitle: string;
    viewCaseStudy: string;
    allProjectsCta: string;
    aiKicker: string;
    aiTitle: string;
    aiSubtitle: string;
    stackKicker: string;
    stackTitle: string;
    stackSubtitle: string;
    marqueeLabel: string;
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    empty: string;
    viewDetail: string;
    viewRepo: string;
    backToList: string;
    notFoundTitle: string;
    notFoundBody: string;
    problemTitle: string;
    architectureTitle: string;
    highlightsTitle: string;
    metricsTitle: string;
    stackTitle: string;
    evidenceTitle: string;
    diagramTitle: string;
    presentationTitle: string;
    watchOnYoutube: string;
    presentationBadge: string;
  };
  softzoni: {
    kicker: string;
    title: string;
    subtitle: string;
    brandStoryTitle: string;
    brandStoryBody: string;
    clientSectionTitle: string;
    clientSectionBody: string;
    modulesTitle: string;
    modules: { title: string; detail: string }[];
    securityTitle: string;
    securityItems: string[];
    visualShowcaseTitle: string;
    visualShowcaseSubtitle: string;
    ctaCaseStudy: string;
    ctaContact: string;
  };
  about: {
    kicker: string;
    title: string;
    subtitle: string;
    timelineTitle: string;
    educationTitle: string;
    languagesTitle: string;
    aiSectionTitle: string;
    cvSectionTitle: string;
    cvEsButton: string;
    cvEnButton: string;
    availabilityTitle: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    copyEmail: string;
    copiedToast: string;
    sendEmail: string;
    quickMessageTitle: string;
    quickMessagePlaceholder: string;
    quickSubjectPlaceholder: string;
    openMailClient: string;
    directLinksTitle: string;
    cvEs: string;
    cvEn: string;
  };
  footer: {
    rights: string;
    builtWith: string;
    copyEmail: string;
  };
}

export const UI_DICTIONARY: Record<Lang, UiDictionary> = {
  es: {
    nav: {
      home: 'Inicio',
      projects: 'Proyectos',
      softzoni: 'SoftZoni',
      about: 'Sobre mí',
      downloadCv: 'CV PDF',
      menuLabel: 'Abrir menú de navegación',
    },
    hero: {
      statusBadge: 'Córdoba, Argentina · Remoto mundial · Inicio en 5 días',
      subtitleLine: 'Backend Java & Spring Boot · Full Stack Angular · Fundador de SoftZoni',
      viewProjects: 'Ver proyectos',
      exploreSoftzoni: 'SoftZoni',
      downloadCv: 'Descargar CV',
      contactMe: 'Contactar',
      scrollHint: 'Deslizá para ver arquitectura y métricas',
      availabilityLabel: 'Disponibilidad',
    },
    home: {
      kpisKicker: 'métricas reales verificadas',
      kpisTitle: 'Evidencia de producción y escala',
      graphKicker: 'blueprint de ingeniería',
      graphTitle: 'Arquitectura, Patrones, DevOps & Multi-Tenancy',
      graphSubtitle:
        'Explorá las tres capas reales de mis sistemas: patrones de diseño y eventos, pipeline CI/CD con Docker y QA, y el aislamiento multi-tenant de La Pelu!.',
      featuredKicker: 'proyectos insignia',
      featuredTitle: 'Software en producción y sistemas distribuidos',
      featuredSubtitle:
        'Dos sistemas centrales que resumen mi forma de construir: producto B2B real con cliente pago y microservicios coordinados a escala.',
      viewCaseStudy: 'Ver caso de estudio',
      allProjectsCta: 'Explorar los 9 proyectos',
      aiKicker: 'ingeniería asistida por IA',
      aiTitle: 'Velocidad con IA, rigor de ingeniería',
      aiSubtitle:
        'Cómo orquesto Claude Code, Antigravity y servidores MCP propios sin resignar tests, contratos ni revisiones.',
      stackKicker: 'stack técnico respaldado',
      stackTitle: 'Herramientas probadas en código real',
      stackSubtitle:
        'Organizado por capa: únicamente tecnologías respaldadas por commits, tests y sistemas desplegados.',
      marqueeLabel: 'Tecnologías en uso activo',
    },
    projects: {
      kicker: 'catálogo técnico',
      title: 'Proyectos y sistemas construidos',
      subtitle:
        'Desde un SaaS multi-tenant en producción hasta microservicios con Kafka, herramientas MCP, simuladores 3D y Web APIs en .NET.',
      empty: 'No hay proyectos en esta categoría.',
      viewDetail: 'Ver arquitectura y métricas',
      viewRepo: 'Repositorio',
      backToList: 'Volver a proyectos',
      notFoundTitle: 'Proyecto no encontrado',
      notFoundBody: 'El caso de estudio solicitado no existe en el catálogo.',
      problemTitle: 'Problema de negocio y técnico',
      architectureTitle: 'Arquitectura implementada',
      highlightsTitle: 'Decisiones y aportes clave',
      metricsTitle: 'Métricas verificadas',
      stackTitle: 'Stack utilizado',
      evidenceTitle: 'Evidencia pública relacionada',
      diagramTitle: 'Mapa visual de arquitectura',
      presentationTitle: 'Videos de presentación de la plataforma',
      watchOnYoutube: 'Ver en YouTube',
      presentationBadge: 'Presentación en YouTube · 2 videos (UTN FRC)',
    },
    softzoni: {
      kicker: 'Marca y producto SaaS',
      title: 'SoftZoni & La Pelu!',
      subtitle:
        'Software Development Zone: estudio independiente donde diseño, construyo y opero software vertical para negocios reales.',
      brandStoryTitle: 'Ingeniería aplicada al negocio',
      brandStoryBody:
        'SoftZoni nace para transformar procesos operativos desordenados en productos confiables. Su producto insignia, La Pelu!, lleva gestión multi-tenant real a peluquerías y barberías sin fricción.',
      clientSectionTitle: 'En producción con Walter Luque Estilistas',
      clientSectionBody:
        'La Pelu! opera en producción como sistema pago diario para Walter Luque Estilistas en Córdoba, resolviendo la agenda de turnos, puestos y actividades, cierres de caja diarios/mensuales con reportes PDF y branding propio del salón.',
      modulesTitle: 'Módulos operativos en producción',
      modules: [
        {
          title: 'Turnos online & Guest Checkout',
          detail: 'Reservas web para clientes registrados e invitados sin cuenta, con agenda en vivo y check-in en salón.',
        },
        {
          title: 'Caja diaria, mensual y PDFs',
          detail: 'Control de ingresos/egresos, cierres auditables y generación automática de reportes en PDF.',
        },
        {
          title: 'Comisiones, inventario y proveedores',
          detail: 'Cálculo de comisiones por profesional, stock operativo, pedidos a proveedores y métricas de retención.',
        },
        {
          title: 'Notificaciones en tiempo real',
          detail: 'Alertas WebSocket/STOMP en el panel, colas Redis, emails y recordatorios por WhatsApp (opt-in).',
        },
      ],
      securityTitle: 'Arquitectura multi-tenant & seguridad',
      securityItems: [
        'Aislamiento por schema de PostgreSQL por tenant + 23 migraciones Flyway (globales y por tenant).',
        'Feature flags por cliente y panel super-admin protegido con X-Super-Admin-Key.',
        'Autenticación JWT con roles (CLIENT, EMPLOYEE, ADMIN), rate limiting con Bucket4j y bloqueo por intentos fallidos.',
        'Anonimización de datos personales (ClientAnonymizationService) y pre-deploy con healthcheck /actuator/health.',
      ],
      visualShowcaseTitle: 'Identidad visual SoftZoni',
      visualShowcaseSubtitle:
        'El contraste entre papel editorial cálido, código limpio y terracota define la identidad de marca.',
      ctaCaseStudy: 'Ver caso técnico completo de La Pelu!',
      ctaContact: 'Hablemos de tu equipo o producto',
    },
    about: {
      kicker: 'perfil profesional',
      title: 'Sobre Benjamin Polzoni',
      subtitle:
        'Backend Developer Java / Spring Boot y Full Stack con Angular desde Córdoba, Argentina. Enfocado en arquitectura limpia, datos confiables y entrega continua.',
      timelineTitle: 'Experiencia y liderazgo técnico',
      educationTitle: 'Formación académica y certificaciones',
      languagesTitle: 'Idiomas',
      aiSectionTitle: 'Flujo de trabajo con IA y validación en 4 pilares',
      cvSectionTitle: 'Currículum Vitae descargable',
      cvEsButton: 'Descargar CV en Español (PDF)',
      cvEnButton: 'Download CV in English (PDF)',
      availabilityTitle: 'Modalidad y disponibilidad',
    },
    contact: {
      kicker: 'contacto directo',
      title: 'Construyamos software sólido juntos',
      subtitle:
        'Disponible para sumarme a equipos Backend (Java / Spring Boot) o Full Stack (Angular) en modalidad remota o con mudanza, con inicio en 5 días.',
      copyEmail: 'Copiar email',
      copiedToast: 'Email copiado al portapapeles',
      sendEmail: 'Enviar correo',
      quickMessageTitle: 'Preparar mensaje rápido',
      quickSubjectPlaceholder: 'Asunto (ej. Entrevista Backend Java / Spring Boot)',
      quickMessagePlaceholder: 'Contame brevemente sobre el equipo, proyecto o búsqueda...',
      openMailClient: 'Abrir en cliente de correo',
      directLinksTitle: 'Enlaces y CVs verificados',
      cvEs: 'CV Español (PDF)',
      cvEn: 'CV English (PDF)',
    },
    footer: {
      rights: 'Construido y operado desde Córdoba, Argentina.',
      builtWith: 'Angular 20 · Tailwind v4 · GSAP · Lenis',
      copyEmail: 'Copiar email',
    },
  },
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      softzoni: 'SoftZoni',
      about: 'About',
      downloadCv: 'Resume PDF',
      menuLabel: 'Open navigation menu',
    },
    hero: {
      statusBadge: 'Córdoba, Argentina · Worldwide Remote · 5-day notice',
      subtitleLine: 'Backend Java & Spring Boot · Full Stack Angular · Founder of SoftZoni',
      viewProjects: 'View projects',
      exploreSoftzoni: 'SoftZoni',
      downloadCv: 'Download CV',
      contactMe: 'Contact',
      scrollHint: 'Scroll for architecture & metrics',
      availabilityLabel: 'Availability',
    },
    home: {
      kpisKicker: 'verified real metrics',
      kpisTitle: 'Production & scale evidence',
      graphKicker: 'engineering blueprint',
      graphTitle: 'Architecture, Design Patterns, DevOps & Multi-Tenancy',
      graphSubtitle:
        'Switch across three live blueprints: system architecture & design patterns, Docker CI/CD & QA gates, and La Pelu! multi-tenant isolation.',
      featuredKicker: 'flagship systems',
      featuredTitle: 'Production SaaS & distributed microservices',
      featuredSubtitle:
        'Two flagship systems summarizing how I engineer: a paying-client B2B SaaS in production and large-scale event-driven microservices.',
      viewCaseStudy: 'Read case study',
      allProjectsCta: 'Explore all 9 projects',
      aiKicker: 'AI-assisted engineering',
      aiTitle: 'AI speed, engineering rigor',
      aiSubtitle:
        'How I orchestrate Claude Code, Antigravity, and custom MCP servers without compromising tests, contracts, or reviews.',
      stackKicker: 'verified tech stack',
      stackTitle: 'Battle-tested across real repositories',
      stackSubtitle:
        'Organized by layer: strictly technologies backed by commits, automated tests, and deployed systems.',
      marqueeLabel: 'Core active technologies',
    },
    projects: {
      kicker: 'engineering catalog',
      title: 'Built systems & projects',
      subtitle:
        'From a multi-tenant SaaS running in production to Kafka microservices, custom MCP servers, 3D Angular simulators, and .NET Web APIs.',
      empty: 'No projects found in this category.',
      viewDetail: 'Inspect architecture & metrics',
      viewRepo: 'Repository',
      backToList: 'Back to projects',
      notFoundTitle: 'Project not found',
      notFoundBody: 'The requested case study does not exist in the catalog.',
      problemTitle: 'Business & technical problem',
      architectureTitle: 'Implemented architecture',
      highlightsTitle: 'Key engineering highlights',
      metricsTitle: 'Verified metrics',
      stackTitle: 'Tech stack',
      evidenceTitle: 'Related public evidence',
      diagramTitle: 'Visual architecture map',
      presentationTitle: 'Platform presentation videos',
      watchOnYoutube: 'Watch on YouTube',
      presentationBadge: 'YouTube Presentation · 2 videos (UTN FRC)',
    },
    softzoni: {
      kicker: 'Brand & SaaS product',
      title: 'SoftZoni & La Pelu!',
      subtitle:
        'Software Development Zone: independent studio where I design, build, and operate vertical software for real businesses.',
      brandStoryTitle: 'Business-first software engineering',
      brandStoryBody:
        'SoftZoni turns messy manual operations into reliable vertical software. Its flagship SaaS, La Pelu!, brings true multi-tenant operations to salons and barbershops.',
      clientSectionTitle: 'In production with Walter Luque Estilistas',
      clientSectionBody:
        'La Pelu! runs in production as a paid daily system for Walter Luque Estilistas in Córdoba, handling bookings, stations and services, daily/monthly cash closings with PDF reports, and custom salon branding.',
      modulesTitle: 'Production business modules',
      modules: [
        {
          title: 'Online Booking & Guest Checkout',
          detail: 'Web reservations for registered users and no-account guests, live schedule, and salon check-in.',
        },
        {
          title: 'Daily/Monthly Cash & PDFs',
          detail: 'Cash flow tracking, auditable closings, and automated PDF financial reports.',
        },
        {
          title: 'Commissions, Inventory & Suppliers',
          detail: 'Per-stylist commission calculations, inventory tracking, supplier orders, and retention analytics.',
        },
        {
          title: 'Real-Time Notifications',
          detail: 'WebSocket/STOMP live dashboard alerts, Redis queues, transactional emails, and opt-in WhatsApp reminders.',
        },
      ],
      securityTitle: 'Multi-tenant architecture & security',
      securityItems: [
        'PostgreSQL schema-per-tenant isolation + 23 Flyway migrations (global and per-tenant).',
        'Per-client feature flags and super-admin control plane secured with X-Super-Admin-Key.',
        'Role-based JWT authentication (CLIENT, EMPLOYEE, ADMIN), Bucket4j rate limiting, and failed-attempt lockout.',
        'Personal data anonymization (ClientAnonymizationService) and automated pre-deploy with /actuator/health checks.',
      ],
      visualShowcaseTitle: 'SoftZoni visual identity',
      visualShowcaseSubtitle:
        'Warm editorial parchment, crisp engineering code, and terracotta accents define the studio aesthetic.',
      ctaCaseStudy: 'Read full La Pelu! case study',
      ctaContact: "Let's talk about your team or product",
    },
    about: {
      kicker: 'professional profile',
      title: 'About Benjamin Polzoni',
      subtitle:
        'Backend Developer Java / Spring Boot and Full Stack Angular engineer from Córdoba, Argentina. Focused on clean architecture, reliable data, and steady delivery.',
      timelineTitle: 'Experience & technical leadership',
      educationTitle: 'Education & certifications',
      languagesTitle: 'Languages',
      aiSectionTitle: 'AI workflow & 4-pillar verification',
      cvSectionTitle: 'Downloadable Resume / CV',
      cvEsButton: 'Descargar CV en Español (PDF)',
      cvEnButton: 'Download CV in English (PDF)',
      availabilityTitle: 'Work mode & availability',
    },
    contact: {
      kicker: 'direct contact',
      title: "Let's build reliable software together",
      subtitle:
        'Available to join Backend (Java / Spring Boot) or Full Stack (Angular) teams remotely or relocating, ready to start within 5 days.',
      copyEmail: 'Copy email',
      copiedToast: 'Email copied to clipboard',
      sendEmail: 'Send email',
      quickMessageTitle: 'Draft quick message',
      quickSubjectPlaceholder: 'Subject (e.g. Java / Spring Boot Backend Role)',
      quickMessagePlaceholder: 'Share a quick note about your team, architecture, or role...',
      openMailClient: 'Open in mail client',
      directLinksTitle: 'Verified links & resumes',
      cvEs: 'Resume Spanish (PDF)',
      cvEn: 'Resume English (PDF)',
    },
    footer: {
      rights: 'Built and operated from Córdoba, Argentina.',
      builtWith: 'Angular 20 · Tailwind v4 · GSAP · Lenis',
      copyEmail: 'Copy email',
    },
  },
};
