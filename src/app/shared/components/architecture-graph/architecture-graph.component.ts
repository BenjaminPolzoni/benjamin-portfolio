import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowUpRight, Cpu, GitBranch, Layers, Shield } from 'lucide-angular';
import { LocalizedText } from '../../../core/data/profile.data';
import { I18nService } from '../../../core/services/i18n.service';

type BlueprintTabId = 'system' | 'devops' | 'multitenancy';

interface BlueprintZone {
  id: string;
  label: LocalizedText;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface BlueprintNode {
  id: string;
  label: LocalizedText;
  sublabel: LocalizedText;
  category: LocalizedText;
  x: number;
  y: number;
  width: number;
  height: number;
  accent: 'brand' | 'silver' | 'muted';
  projectLabel: string;
  routeLink: string[];
  detail: LocalizedText;
  tags: string[];
}

interface BlueprintEdge {
  id: string;
  path: string;
  accent: 'brand' | 'silver';
  duration: string;
}

interface BlueprintTab {
  id: BlueprintTabId;
  label: LocalizedText;
  defaultNodeId: string;
  zones: BlueprintZone[];
  nodes: BlueprintNode[];
  edges: BlueprintEdge[];
}

@Component({
  selector: 'app-architecture-graph',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <div class="liquid-glass rounded-[6px] p-4 sm:p-6">
      <!-- Top Bar: 3 Square Liquid Glass Tabs + Legend -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
        <div class="flex flex-wrap gap-2" role="tablist" aria-label="Architecture Blueprint Views">
          @for (tab of tabs; track tab.id) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeTabId() === tab.id"
              (click)="selectTab(tab.id)"
              class="inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] font-mono text-xs font-semibold border transition-colors cursor-pointer"
              [class]="activeTabId() === tab.id
                ? 'bg-[var(--brand)] border-[var(--brand)] text-white'
                : 'border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'"
            >
              <lucide-icon [img]="tabIcon(tab.id)" [size]="13" />
              <span>{{ i18n.t(tab.label) }}</span>
            </button>
          }
        </div>

        <!-- Legend -->
        <div class="flex flex-wrap items-center gap-4 font-mono text-[11px] text-[var(--text-muted)]">
          <span class="inline-flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-[#D94E28]"></span>
            <span>Core / Brand</span>
          </span>
          <span class="inline-flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-[#E4E4E7] border border-black/20"></span>
            <span>Infra / Quality</span>
          </span>
          <span class="inline-flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-[#A1A1AA]"></span>
            <span>Data / Patterns</span>
          </span>
        </div>
      </div>

      <!-- High-Precision Interactive SVG Blueprint -->
      <div class="mt-4 relative w-full overflow-x-auto pb-2">
        <svg
          viewBox="0 0 980 420"
          class="w-full min-w-[760px] h-auto select-none"
          role="img"
          [attr.aria-label]="i18n.ui().home.graphTitle"
        >
          <defs>
            <filter id="bp-node-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          <!-- Hairline Zone Frames -->
          @for (zone of currentTab().zones; track zone.id) {
            <g>
              <rect
                [attr.x]="zone.x"
                [attr.y]="zone.y"
                [attr.width]="zone.width"
                [attr.height]="zone.height"
                rx="4"
                fill="none"
                stroke="var(--border-subtle)"
                stroke-width="1"
                stroke-dasharray="4 4"
              />
              <text
                [attr.x]="zone.x + 12"
                [attr.y]="zone.y + 18"
                class="font-mono text-[10px] font-semibold uppercase tracking-wider fill-[var(--text-muted)]"
              >
                {{ i18n.t(zone.label) }}
              </text>
            </g>
          }

          <!-- Edges with subtle animated pulses -->
          @for (edge of currentTab().edges; track edge.id) {
            <g>
              <path
                [attr.d]="edge.path"
                fill="none"
                [attr.stroke]="edgeStroke(edge.accent)"
                stroke-opacity="0.34"
                stroke-width="1.5"
                stroke-dasharray="5 5"
              />
              <circle r="3" [attr.fill]="edgeStroke(edge.accent)" filter="url(#bp-node-glow)">
                <animateMotion
                  [attr.dur]="edge.duration"
                  repeatCount="indefinite"
                  [attr.path]="edge.path"
                />
              </circle>
            </g>
          }

          <!-- Square Interactive Nodes -->
          @for (node of currentTab().nodes; track node.id) {
            <g
              class="cursor-pointer group"
              tabindex="0"
              role="button"
              [attr.aria-pressed]="selectedNodeId() === node.id"
              [attr.aria-label]="i18n.t(node.label)"
              (mouseenter)="selectNode(node.id)"
              (click)="selectNode(node.id)"
              (keydown.enter)="selectNode(node.id)"
              (keydown.space)="selectNode(node.id); $event.preventDefault()"
            >
              <!-- Active Halo -->
              @if (selectedNodeId() === node.id) {
                <rect
                  [attr.x]="node.x - node.width / 2 - 4"
                  [attr.y]="node.y - node.height / 2 - 4"
                  [attr.width]="node.width + 8"
                  [attr.height]="node.height + 8"
                  rx="6"
                  fill="none"
                  [attr.stroke]="accentColor(node.accent)"
                  stroke-width="1.5"
                  stroke-opacity="0.85"
                />
              }

              <!-- Main Square Node Box -->
              <rect
                [attr.x]="node.x - node.width / 2"
                [attr.y]="node.y - node.height / 2"
                [attr.width]="node.width"
                [attr.height]="node.height"
                rx="4"
                class="fill-[var(--surface)] transition-all duration-200"
                [attr.stroke]="selectedNodeId() === node.id ? accentColor(node.accent) : 'var(--border-strong)'"
                [attr.stroke-width]="selectedNodeId() === node.id ? '1.8' : '1'"
              />

              <!-- Accent Dot -->
              <circle
                [attr.cx]="node.x - node.width / 2 + 14"
                [attr.cy]="node.y - 8"
                r="3.2"
                [attr.fill]="accentColor(node.accent)"
              />

              <!-- Primary Title -->
              <text
                [attr.x]="node.x - node.width / 2 + 24"
                [attr.y]="node.y - 4"
                class="font-sans text-[12px] font-semibold fill-[var(--text-primary)]"
              >
                {{ i18n.t(node.label) }}
              </text>

              <!-- Sub-label -->
              <text
                [attr.x]="node.x - node.width / 2 + 14"
                [attr.y]="node.y + 15"
                class="font-mono text-[10px] fill-[var(--text-muted)]"
              >
                {{ i18n.t(node.sublabel) }}
              </text>
            </g>
          }
        </svg>
      </div>

      <!-- Quick Node Selector Chips (Accessible & Mobile-friendly) -->
      <div class="mt-3 flex flex-wrap gap-1.5">
        @for (node of currentTab().nodes; track node.id) {
          <button
            type="button"
            (click)="selectNode(node.id)"
            class="px-2.5 py-1 rounded-[3px] font-mono text-[11px] border transition-colors cursor-pointer"
            [class]="selectedNodeId() === node.id
              ? 'border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--text-primary)] font-semibold'
              : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'"
          >
            {{ i18n.t(node.label) }}
          </button>
        }
      </div>

      <!-- Square Liquid Glass Inspector Panel -->
      @if (activeNode(); as active) {
        <div
          class="liquid-glass mt-4 rounded-[6px] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div class="space-y-2 max-w-3xl">
            <div class="flex flex-wrap items-center gap-2">
              <span
                class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] text-[11px] font-mono font-semibold bg-[var(--brand-soft)] text-[var(--brand)]"
              >
                <lucide-icon [img]="CpuIcon" [size]="12" />
                <span>{{ i18n.t(active.category) }}</span>
              </span>
              <span class="font-mono text-xs text-[var(--text-secondary)]">
                {{ i18n.t(active.sublabel) }}
              </span>
            </div>

            <h3 class="font-[var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
              {{ i18n.t(active.label) }}
            </h3>

            <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
              {{ i18n.t(active.detail) }}
            </p>

            <div class="flex flex-wrap gap-1.5 pt-1">
              @for (tag of active.tags; track tag) {
                <span class="px-2 py-0.5 rounded-[2px] text-[11px] font-mono border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)]">
                  {{ tag }}
                </span>
              }
            </div>
          </div>

          <a
            [routerLink]="active.routeLink"
            class="inline-flex items-center gap-2 self-start md:self-center shrink-0 px-4 py-2.5 rounded-[4px] text-xs font-mono font-semibold bg-[var(--surface)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
          >
            <span>{{ active.projectLabel }}</span>
            <lucide-icon [img]="ArrowUpRightIcon" [size]="14" />
          </a>
        </div>
      }
    </div>
  `,
})
export class ArchitectureGraphComponent {
  readonly i18n = inject(I18nService);

  readonly CpuIcon = Cpu;
  readonly ArrowUpRightIcon = ArrowUpRight;

  readonly tabs: BlueprintTab[] = [
    {
      id: 'system',
      label: { es: 'Sistema & Patrones', en: 'System & Patterns' },
      defaultNodeId: 'patterns',
      zones: [
        {
          id: 'z-edge',
          label: { es: '01 · EDGE & UI', en: '01 · EDGE & UI' },
          x: 16,
          y: 18,
          width: 242,
          height: 384,
        },
        {
          id: 'z-core',
          label: { es: '02 · CORE & PATRONES DE DISEÑO', en: '02 · CORE & DESIGN PATTERNS' },
          x: 274,
          y: 18,
          width: 350,
          height: 384,
        },
        {
          id: 'z-data',
          label: { es: '03 · EVENTOS & PERSISTENCIA', en: '03 · EVENTS & PERSISTENCE' },
          x: 640,
          y: 18,
          width: 324,
          height: 384,
        },
      ],
      nodes: [
        {
          id: 'angular',
          label: { es: 'Angular 22 Signals', en: 'Angular 22 Signals' },
          sublabel: { es: 'Zoneless · Grafos ~16k · 3D', en: 'Zoneless · 16k Graph · 3D' },
          category: { es: 'Frontend & 3D', en: 'Frontend & 3D' },
          x: 137,
          y: 138,
          width: 210,
          height: 62,
          accent: 'brand',
          projectLabel: 'Aula Quest',
          routeLink: ['/proyectos', 'aula-quest'],
          detail: {
            es: 'Editor visual de grafos (~16k líneas) en Angular 22 zoneless + Three.js, y 52 componentes Angular con Tailwind CSS en La Pelu!.',
            en: 'Visual graph editor (~16k lines) in zoneless Angular 22 + Three.js, plus 52 Angular components with Tailwind CSS in La Pelu!.',
          },
          tags: ['Angular 18/22', 'Signals', 'Zoneless', 'Three.js', 'Tailwind CSS'],
        },
        {
          id: 'gateway',
          label: { es: 'API Gateway · Eureka', en: 'API Gateway · Eureka' },
          sublabel: { es: 'Service Discovery · Mocks', en: 'Service Discovery · Mocks' },
          category: { es: 'Edge & Routing', en: 'Edge & Routing' },
          x: 137,
          y: 282,
          width: 210,
          height: 62,
          accent: 'silver',
          projectLabel: 'tpi-roadmap-mocks',
          routeLink: ['/proyectos', 'tpi-roadmap-mocks'],
          detail: {
            es: 'Enrutamiento con Spring Cloud Gateway y descubrimiento Eureka; levantado en stack dockerizado mock para no bloquear equipos en Aula Quest.',
            en: 'Routing via Spring Cloud Gateway and Eureka service discovery; packaged as a dockerized mock stack to unblock parallel teams in Aula Quest.',
          },
          tags: ['Spring Cloud Gateway', 'Eureka', 'Docker Compose'],
        },
        {
          id: 'spring',
          label: { es: 'Spring Boot 3 · Java 21', en: 'Spring Boot 3 · Java 21' },
          sublabel: { es: '439 clases Java · 26 REST', en: '439 Java classes · 26 REST' },
          category: { es: 'Core Backend', en: 'Core Backend' },
          x: 449,
          y: 98,
          width: 266,
          height: 58,
          accent: 'brand',
          projectLabel: 'La Pelu! (SoftZoni)',
          routeLink: ['/proyectos', 'la-pelu'],
          detail: {
            es: 'Núcleo de dominio en Java 21 y Spring Boot 3 con APIs REST documentadas (OpenAPI/Swagger), servicios transaccionales y microservicios.',
            en: 'Domain core built on Java 21 and Spring Boot 3 with OpenAPI/Swagger REST controllers, transactional services, and microservices.',
          },
          tags: ['Java 21', 'Spring Boot 3', 'OpenAPI / Swagger', 'REST APIs'],
        },
        {
          id: 'patterns',
          label: { es: 'Patrones de Diseño', en: 'Design Patterns' },
          sublabel: { es: 'Strategy · Factory · Outbox', en: 'Strategy · Factory · Outbox' },
          category: { es: 'Arquitectura & Patrones', en: 'Architecture & Patterns' },
          x: 449,
          y: 210,
          width: 266,
          height: 62,
          accent: 'brand',
          projectLabel: 'PokéFetch / TCG',
          routeLink: ['/proyectos', 'pokefetch'],
          detail: {
            es: 'Aplicación explícita de Strategy y Factory en el motor de reglas de PokéFetch (90% cobertura), Repository, TenantFilter en La Pelu! y Transactional Outbox en Aula Quest.',
            en: 'Explicit Strategy & Factory patterns in the PokéFetch rules engine (90% coverage), Repository, TenantFilter in La Pelu!, and Transactional Outbox in Aula Quest.',
          },
          tags: ['Strategy', 'Factory', 'Repository', 'Transactional Outbox', 'TenantFilter'],
        },
        {
          id: 'security',
          label: { es: 'Seguridad & Privacidad', en: 'Security & Privacy' },
          sublabel: { es: 'JWT · Bucket4j · Anonymize', en: 'JWT · Bucket4j · Anonymize' },
          category: { es: 'Security Engineering', en: 'Security Engineering' },
          x: 449,
          y: 322,
          width: 266,
          height: 62,
          accent: 'silver',
          projectLabel: 'SoftZoni & La Pelu!',
          routeLink: ['/softzoni'],
          detail: {
            es: 'JWT con 3 roles (CLIENT, EMPLOYEE, ADMIN) + X-Super-Admin-Key, rate limiting con Bucket4j, bloqueo por intentos fallidos y anonimización (ClientAnonymizationService).',
            en: '3-role JWT (CLIENT, EMPLOYEE, ADMIN) + X-Super-Admin-Key, Bucket4j rate limiting, failed-attempt lockout, and ClientAnonymizationService.',
          },
          tags: ['Spring Security', 'JWT', 'Bucket4j', 'Resilience4j', 'Anonymization'],
        },
        {
          id: 'kafka',
          label: { es: 'Apache Kafka · Outbox', en: 'Apache Kafka · Outbox' },
          sublabel: { es: 'Schema estricto · Idempotencia', en: 'Strict schema · Idempotent' },
          category: { es: 'Event-Driven', en: 'Event-Driven' },
          x: 802,
          y: 86,
          width: 256,
          height: 56,
          accent: 'muted',
          projectLabel: 'Aula Quest',
          routeLink: ['/proyectos', 'aula-quest'],
          detail: {
            es: 'Consumo de eventos del Motor de Desafíos con validación estricta de schema, idempotencia, rectificación de XP y publicación NODE_COMPLETED / NODE_UNLOCKED.',
            en: 'Challenge Engine event consumption with strict schema validation, idempotency, XP rectification, and NODE_COMPLETED / NODE_UNLOCKED outbox events.',
          },
          tags: ['Apache Kafka', 'Transactional Outbox', 'Idempotency'],
        },
        {
          id: 'postgres',
          label: { es: 'PostgreSQL Multi-Tenant', en: 'PostgreSQL Multi-Tenant' },
          sublabel: { es: '1 schema/tenant · 23 Flyway', en: '1 schema/tenant · 23 Flyway' },
          category: { es: 'Relational Data', en: 'Relational Data' },
          x: 802,
          y: 172,
          width: 256,
          height: 56,
          accent: 'silver',
          projectLabel: 'La Pelu! (SoftZoni)',
          routeLink: ['/proyectos', 'la-pelu'],
          detail: {
            es: 'Aislamiento real por schema de PostgreSQL por peluquería y 23 migraciones Flyway globales/por tenant; también SQL Server y T-SQL en ecosistema .NET.',
            en: 'True per-salon PostgreSQL schema isolation with 23 global/tenant Flyway migrations; also SQL Server & T-SQL in .NET APIs.',
          },
          tags: ['PostgreSQL', 'Schema-per-Tenant', 'Flyway', 'Hibernate / JPA'],
        },
        {
          id: 'redis',
          label: { es: 'Redis · WebSocket / STOMP', en: 'Redis · WebSocket / STOMP' },
          sublabel: { es: 'Colas · Streams · Caffeine', en: 'Queues · Streams · Caffeine' },
          category: { es: 'Realtime & Cache', en: 'Realtime & Cache' },
          x: 802,
          y: 258,
          width: 256,
          height: 56,
          accent: 'silver',
          projectLabel: 'La Pelu! (SoftZoni)',
          routeLink: ['/proyectos', 'la-pelu'],
          detail: {
            es: 'Colas/streams en Redis junto a notificaciones en tiempo real WebSocket/STOMP en La Pelu!, y caché Caffeine para rankings de Aula Quest.',
            en: 'Redis queues/streams paired with real-time WebSocket/STOMP alerts in La Pelu!, plus Caffeine caching for Aula Quest leaderboards.',
          },
          tags: ['Redis', 'WebSocket / STOMP', 'Caffeine Cache'],
        },
        {
          id: 'neo4j',
          label: { es: 'Neo4j · Cassandra', en: 'Neo4j · Cassandra' },
          sublabel: { es: 'Grafo prerrequisitos · Cypher', en: 'Prereq Graph · Cypher' },
          category: { es: 'Graph & Columnar', en: 'Graph & Columnar' },
          x: 802,
          y: 344,
          width: 256,
          height: 56,
          accent: 'muted',
          projectLabel: 'Aula Quest',
          routeLink: ['/proyectos', 'aula-quest'],
          detail: {
            es: 'Modelado de dependencias y gates de prerrequisitos entre unidades de aprendizaje con Neo4j/Cypher y experiencia práctica en Apache Cassandra.',
            en: 'Prerequisite dependency graphs and unit unlocking gates with Neo4j/Cypher alongside hands-on Apache Cassandra work.',
          },
          tags: ['Neo4j / Cypher', 'Apache Cassandra', 'Graph Layout'],
        },
      ],
      edges: [
        { id: 's-1', path: 'M 242 138 C 280 138, 282 98, 316 98', accent: 'brand', duration: '2.6s' },
        { id: 's-2', path: 'M 242 282 C 280 282, 282 98, 316 98', accent: 'silver', duration: '3.0s' },
        { id: 's-3', path: 'M 449 127 L 449 179', accent: 'brand', duration: '2.0s' },
        { id: 's-4', path: 'M 449 241 L 449 291', accent: 'silver', duration: '2.2s' },
        { id: 's-5', path: 'M 582 98 C 630 98, 630 86, 674 86', accent: 'silver', duration: '2.5s' },
        { id: 's-6', path: 'M 582 210 C 630 210, 630 172, 674 172', accent: 'brand', duration: '2.7s' },
        { id: 's-7', path: 'M 582 210 C 630 210, 630 258, 674 258', accent: 'silver', duration: '2.9s' },
        { id: 's-8', path: 'M 582 322 C 630 322, 630 344, 674 344', accent: 'silver', duration: '3.1s' },
      ],
    },
    {
      id: 'devops',
      label: { es: 'DevOps, Docker & QA', en: 'DevOps, Docker & QA' },
      defaultNodeId: 'cucumber-bdd',
      zones: [
        {
          id: 'd-code',
          label: { es: '01 · CODE & AI', en: '01 · CODE & AI' },
          x: 14,
          y: 18,
          width: 212,
          height: 384,
        },
        {
          id: 'd-ci',
          label: { es: '02 · CI & QUALITY GATE', en: '02 · CI & QUALITY GATE' },
          x: 240,
          y: 18,
          width: 252,
          height: 384,
        },
        {
          id: 'd-cont',
          label: { es: '03 · CONTAINERS & DB', en: '03 · CONTAINERS & DB' },
          x: 506,
          y: 18,
          width: 216,
          height: 384,
        },
        {
          id: 'd-prod',
          label: { es: '04 · PROD & METRICS', en: '04 · PROD & METRICS' },
          x: 736,
          y: 18,
          width: 230,
          height: 384,
        },
      ],
      nodes: [
        {
          id: 'git-reviews',
          label: { es: 'Git · 151 Reviews', en: 'Git · 151 Reviews' },
          sublabel: { es: '90 PRs · Tags por fase', en: '90 PRs · Release Tags' },
          category: { es: 'Versionado & Review', en: 'Versioning & Review' },
          x: 120,
          y: 142,
          width: 192,
          height: 66,
          accent: 'brand',
          projectLabel: 'Aula Quest',
          routeLink: ['/proyectos', 'aula-quest'],
          detail: {
            es: '90 PRs mergeados (41 BE + 49 FE) y 151 code reviews en Aula Quest, más 690+ commits y versionado con tags por fase en La Pelu!.',
            en: '90 merged PRs (41 BE + 49 FE) and 151 code reviews in Aula Quest, plus 690+ commits and phased release tags in La Pelu!.',
          },
          tags: ['Git', '151 Code Reviews', '90 Merged PRs', 'Release Tags'],
        },
        {
          id: 'ai-mcp',
          label: { es: 'Claude · Orca · MCP', en: 'Claude · Orca · MCP' },
          sublabel: { es: 'taiga-mcp · Obsidian Brain', en: 'taiga-mcp · Obsidian Brain' },
          category: { es: 'AI Tooling & Contracts', en: 'AI Tooling & Contracts' },
          x: 120,
          y: 282,
          width: 192,
          height: 66,
          accent: 'silver',
          projectLabel: 'taiga-mcp',
          routeLink: ['/proyectos', 'taiga-mcp'],
          detail: {
            es: 'Orquestación con Claude Code, Antigravity y Orca respaldada por taiga-mcp (instalador npx + Docker) y el vault público tpi-g10-cerebro.',
            en: 'Agent orchestration via Claude Code, Antigravity & Orca backed by taiga-mcp (npx + Docker installer) and the public tpi-g10-cerebro vault.',
          },
          tags: ['Claude Code', 'Antigravity', 'Orca', 'taiga-mcp', 'tpi-g10-cerebro'],
        },
        {
          id: 'gh-actions',
          label: { es: 'GitHub Actions CI', en: 'GitHub Actions CI' },
          sublabel: { es: 'Build · Lint · PR Gates', en: 'Build · Lint · PR Gates' },
          category: { es: 'CI/CD Pipeline', en: 'CI/CD Pipeline' },
          x: 366,
          y: 86,
          width: 228,
          height: 56,
          accent: 'silver',
          projectLabel: 'Aula Quest',
          routeLink: ['/proyectos', 'aula-quest'],
          detail: {
            es: 'Integración continua automatizada en GitHub Actions validando compilación, tests y quality gates antes de cada merge.',
            en: 'Automated GitHub Actions CI pipelines validating builds, test suites, and quality gates prior to every merge.',
          },
          tags: ['GitHub Actions', 'CI/CD', 'Maven', 'Angular CLI'],
        },
        {
          id: 'junit-jacoco',
          label: { es: 'JUnit 5 · Mockito · JaCoCo', en: 'JUnit 5 · Mockito · JaCoCo' },
          sublabel: { es: '90% PokéFetch · ~140 La Pelu!', en: '90% PokéFetch · ~140 La Pelu!' },
          category: { es: 'Unit & Coverage', en: 'Unit & Coverage' },
          x: 366,
          y: 170,
          width: 228,
          height: 56,
          accent: 'brand',
          projectLabel: 'PokéFetch / TCG',
          routeLink: ['/proyectos', 'pokefetch'],
          detail: {
            es: '90% de cobertura JUnit en PokéFetch y ~140 tests automatizados (96 backend + 43 specs frontend) en La Pelu!.',
            en: '90% JUnit coverage in PokéFetch and ~140 automated tests (96 backend + 43 frontend specs) in La Pelu!.',
          },
          tags: ['JUnit 5', 'Mockito', 'JaCoCo', '90% Coverage'],
        },
        {
          id: 'cucumber-bdd',
          label: { es: 'Cucumber + Testcontainers', en: 'Cucumber + Testcontainers' },
          sublabel: { es: '4× rápido: 922s → 216s', en: '4× faster: 922s → 216s' },
          category: { es: 'BDD & Integration', en: 'BDD & Integration' },
          x: 366,
          y: 254,
          width: 228,
          height: 56,
          accent: 'brand',
          projectLabel: 'Aula Quest',
          routeLink: ['/proyectos', 'aula-quest'],
          detail: {
            es: 'Suite BDD real con Cucumber y Testcontainers optimizada 4× más rápida en Aula Quest, reduciendo el ciclo completo de 922 s a ~216 s.',
            en: 'Real Cucumber + Testcontainers BDD suite optimized 4× faster in Aula Quest, cutting full execution time from 922 s down to ~216 s.',
          },
          tags: ['Cucumber BDD', 'Testcontainers', '4× Speedup'],
        },
        {
          id: 'checkstyle',
          label: { es: 'Checkstyle · PMD', en: 'Checkstyle · PMD' },
          sublabel: { es: 'Análisis estático continuo', en: 'Continuous Static Analysis' },
          category: { es: 'Code Quality', en: 'Code Quality' },
          x: 366,
          y: 338,
          width: 228,
          height: 56,
          accent: 'muted',
          projectLabel: 'Aula Quest',
          routeLink: ['/proyectos', 'aula-quest'],
          detail: {
            es: 'Reglas automáticas de estilo y complejidad con Checkstyle y PMD integradas en el build Maven y CI.',
            en: 'Automated style and static analysis rules enforced via Checkstyle and PMD inside Maven and CI builds.',
          },
          tags: ['Checkstyle', 'PMD', 'Maven Quality'],
        },
        {
          id: 'docker',
          label: { es: 'Docker · Compose', en: 'Docker · Compose' },
          sublabel: { es: 'Mocks · taiga-mcp · Prod', en: 'Mocks · taiga-mcp · Prod' },
          category: { es: 'Containers', en: 'Containers' },
          x: 614,
          y: 142,
          width: 196,
          height: 66,
          accent: 'silver',
          projectLabel: 'tpi-roadmap-mocks',
          routeLink: ['/proyectos', 'tpi-roadmap-mocks'],
          detail: {
            es: 'Contenedores Docker reproducibles para producción (La Pelu! en Railway), mocks de microservicios (tpi-roadmap-mocks) y taiga-mcp.',
            en: 'Reproducible Docker containers for production (La Pelu! on Railway), microservice mock stacks (tpi-roadmap-mocks), and taiga-mcp.',
          },
          tags: ['Docker', 'Docker Compose', 'Multi-stage Builds'],
        },
        {
          id: 'flyway',
          label: { es: 'Flyway Pre-Deploy', en: 'Flyway Pre-Deploy' },
          sublabel: { es: '23 migraciones SQL', en: '23 SQL Migrations' },
          category: { es: 'Schema Evolution', en: 'Schema Evolution' },
          x: 614,
          y: 282,
          width: 196,
          height: 66,
          accent: 'brand',
          projectLabel: 'La Pelu! (SoftZoni)',
          routeLink: ['/proyectos', 'la-pelu'],
          detail: {
            es: 'Ejecución pre-deploy automatizada de 23 migraciones Flyway (globales y por cada schema tenant) antes de habilitar tráfico.',
            en: 'Automated pre-deploy execution of 23 Flyway migrations (global and per-tenant schemas) before serving traffic.',
          },
          tags: ['Flyway', '23 Migrations', 'Zero-Drift Schema'],
        },
        {
          id: 'railway',
          label: { es: 'Railway Prod · Health', en: 'Railway Prod · Health' },
          sublabel: { es: '/actuator/health · JVM', en: '/actuator/health · JVM' },
          category: { es: 'Production Ops', en: 'Production Ops' },
          x: 851,
          y: 142,
          width: 208,
          height: 66,
          accent: 'brand',
          projectLabel: 'SoftZoni & La Pelu!',
          routeLink: ['/softzoni'],
          detail: {
            es: 'Operación en producción sobre Railway con contenedores Docker, verificación /actuator/health y cliente pago real (Walter Luque Estilistas).',
            en: 'Production operations on Railway with Docker containers, /actuator/health probes, and a real paying client (Walter Luque Estilistas).',
          },
          tags: ['Railway', '/actuator/health', 'Production Ops'],
        },
        {
          id: 'micrometer',
          label: { es: 'Micrometer · Prometheus', en: 'Micrometer · Prometheus' },
          sublabel: { es: 'Métricas & observabilidad', en: 'Metrics & Observability' },
          category: { es: 'Observability', en: 'Observability' },
          x: 851,
          y: 282,
          width: 208,
          height: 66,
          accent: 'muted',
          projectLabel: 'Aula Quest',
          routeLink: ['/proyectos', 'aula-quest'],
          detail: {
            es: 'Instrumentación de latencias, throughput Kafka y estado de servicios mediante Micrometer y Prometheus en Aula Quest.',
            en: 'Service latency, Kafka throughput, and runtime metrics instrumented via Micrometer and Prometheus in Aula Quest.',
          },
          tags: ['Micrometer', 'Prometheus', 'Observability'],
        },
      ],
      edges: [
        { id: 'd-1', path: 'M 216 142 C 234 142, 234 86, 252 86', accent: 'brand', duration: '2.4s' },
        { id: 'd-2', path: 'M 216 282 C 234 282, 234 254, 252 254', accent: 'silver', duration: '2.8s' },
        { id: 'd-3', path: 'M 480 86 C 498 86, 498 142, 516 142', accent: 'silver', duration: '2.5s' },
        { id: 'd-4', path: 'M 480 170 C 498 170, 498 142, 516 142', accent: 'brand', duration: '2.3s' },
        { id: 'd-5', path: 'M 480 254 C 498 254, 498 282, 516 282', accent: 'brand', duration: '2.7s' },
        { id: 'd-6', path: 'M 712 142 L 747 142', accent: 'brand', duration: '2.1s' },
        { id: 'd-7', path: 'M 712 282 L 747 282', accent: 'silver', duration: '2.6s' },
        { id: 'd-8', path: 'M 712 282 C 730 282, 730 142, 747 142', accent: 'brand', duration: '2.9s' },
      ],
    },
    {
      id: 'multitenancy',
      label: { es: 'Multi-Tenancy · La Pelu!', en: 'Multi-Tenancy · La Pelu!' },
      defaultNodeId: 'pg-schema',
      zones: [
        {
          id: 'm-prod',
          label: {
            es: 'FLUJO DE PRODUCCIÓN MULTI-TENANT · LA PELU! (WALTER LUQUE ESTILISTAS)',
            en: 'PRODUCTION MULTI-TENANT FLOW · LA PELU! (WALTER LUQUE ESTILISTAS)',
          },
          x: 16,
          y: 18,
          width: 948,
          height: 264,
        },
        {
          id: 'm-demo',
          label: {
            es: 'ENTORNO DEMO AISLADO · SIN EXPOSICIÓN DE DATOS REALES',
            en: 'ISOLATED DEMO SANDBOX · ZERO REAL DATA EXPOSURE',
          },
          x: 16,
          y: 298,
          width: 948,
          height: 104,
        },
      ],
      nodes: [
        {
          id: 'tenant-filter',
          label: { es: 'TenantFilter', en: 'TenantFilter' },
          sublabel: { es: 'Contexto de peluquería', en: 'Resolve Salon Context' },
          category: { es: '01 · Tenant Resolution', en: '01 · Tenant Resolution' },
          x: 112,
          y: 152,
          width: 172,
          height: 68,
          accent: 'silver',
          projectLabel: 'SoftZoni & La Pelu!',
          routeLink: ['/softzoni'],
          detail: {
            es: 'Intercepta cada petición HTTP, resuelve el identificador del salón activo y fija el contexto de schema antes de llegar a los controladores.',
            en: 'Intercepts each HTTP request, resolves the active salon tenant, and binds the target schema context before controllers execute.',
          },
          tags: ['TenantFilter', 'HTTP Interceptor', 'Branding por salón'],
        },
        {
          id: 'security-flags',
          label: { es: 'JWT + Bucket4j + Flags', en: 'JWT + Bucket4j + Flags' },
          sublabel: { es: '3 Roles · Super-Admin', en: '3 Roles · Super-Admin' },
          category: { es: '02 · Security & Toggles', en: '02 · Security & Toggles' },
          x: 322,
          y: 152,
          width: 194,
          height: 68,
          accent: 'brand',
          projectLabel: 'La Pelu! (SoftZoni)',
          routeLink: ['/proyectos', 'la-pelu'],
          detail: {
            es: 'Valida JWT (CLIENT, EMPLOYEE, ADMIN) y X-Super-Admin-Key, aplica rate limiting por Bucket4j, bloqueo por fallos y feature flags por cliente.',
            en: 'Validates JWT (CLIENT, EMPLOYEE, ADMIN) and X-Super-Admin-Key, enforces Bucket4j rate limits, account lockouts, and per-tenant feature flags.',
          },
          tags: ['JWT', 'Bucket4j', 'Feature Flags', 'X-Super-Admin-Key'],
        },
        {
          id: 'pg-schema',
          label: { es: 'Schema PostgreSQL', en: 'PostgreSQL Schema' },
          sublabel: { es: '1 schema/tenant · 23 Flyway', en: '1 schema/tenant · 23 Flyway' },
          category: { es: '03 · Hard Isolation', en: '03 · Hard Isolation' },
          x: 544,
          y: 152,
          width: 198,
          height: 68,
          accent: 'brand',
          projectLabel: 'La Pelu! (SoftZoni)',
          routeLink: ['/proyectos', 'la-pelu'],
          detail: {
            es: 'Cada peluquería opera sobre su propio schema aislado en PostgreSQL, manteniendo separadas tablas globales y migraciones Flyway por tenant.',
            en: 'Each salon runs on its own isolated PostgreSQL schema, cleanly separating global metadata from per-tenant Flyway-migrated tables.',
          },
          tags: ['PostgreSQL', 'Schema-per-Tenant', '23 Flyway Migrations'],
        },
        {
          id: 'biz-modules',
          label: { es: 'Módulos de Negocio', en: 'Business Modules' },
          sublabel: { es: 'Turnos · Caja PDF · Stock', en: 'Bookings · Cash PDF · Stock' },
          category: { es: '04 · Domain Operations', en: '04 · Domain Operations' },
          x: 802,
          y: 96,
          width: 236,
          height: 62,
          accent: 'silver',
          projectLabel: 'SoftZoni & La Pelu!',
          routeLink: ['/softzoni'],
          detail: {
            es: 'Reservas online (incluidos invitados sin cuenta), agenda, check-in, cierres de caja con reportes PDF, comisiones, inventario y pedidos a proveedores.',
            en: 'Online booking (including guest checkout), live agenda, check-in, cash closings with PDF reports, commissions, inventory, and supplier orders.',
          },
          tags: ['Turnos & Guest', 'Caja PDF', 'Comisiones', 'Inventario'],
        },
        {
          id: 'realtime-notify',
          label: { es: 'Redis · WS · WhatsApp', en: 'Redis · WS · WhatsApp' },
          sublabel: { es: 'STOMP · Email · Opt-in', en: 'STOMP · Email · Opt-in' },
          category: { es: '05 · Async & Channels', en: '05 · Async & Channels' },
          x: 802,
          y: 212,
          width: 236,
          height: 62,
          accent: 'muted',
          projectLabel: 'La Pelu! (SoftZoni)',
          routeLink: ['/proyectos', 'la-pelu'],
          detail: {
            es: 'Notificaciones en vivo por WebSocket/STOMP, colas/streams Redis, recordatorios por email y WhatsApp (opt-in) y anonimización de clientes.',
            en: 'Live WebSocket/STOMP dashboard alerts, Redis queues/streams, email & opt-in WhatsApp reminders, plus client data anonymization.',
          },
          tags: ['Redis', 'WebSocket / STOMP', 'WhatsApp Opt-In', 'ClientAnonymizationService'],
        },
        {
          id: 'demo-sandbox',
          label: {
            es: 'READ_ONLY_DEMO (demo.softzoni.com)',
            en: 'READ_ONLY_DEMO (demo.softzoni.com)',
          },
          sublabel: {
            es: 'Datos sintéticos · Reseed nocturno automático',
            en: 'Synthetic Data · Nightly Automated Reseed',
          },
          category: { es: 'Demo Isolation', en: 'Demo Isolation' },
          x: 490,
          y: 356,
          width: 440,
          height: 62,
          accent: 'silver',
          projectLabel: 'SoftZoni & La Pelu!',
          routeLink: ['/softzoni'],
          detail: {
            es: 'Demo pública planificada en demo.softzoni.com protegida por filtro READ_ONLY_DEMO, datos sintéticos y reseed nocturno, completamente separada del cliente pago real.',
            en: 'Planned public demo at demo.softzoni.com guarded by a READ_ONLY_DEMO filter, synthetic data, and nightly reseed—completely isolated from the paying production salon.',
          },
          tags: ['READ_ONLY_DEMO', 'demo.softzoni.com', 'Synthetic Data'],
        },
      ],
      edges: [
        { id: 'm-1', path: 'M 198 152 L 225 152', accent: 'silver', duration: '2.0s' },
        { id: 'm-2', path: 'M 419 152 L 445 152', accent: 'brand', duration: '2.0s' },
        { id: 'm-3', path: 'M 643 152 C 665 152, 665 96, 684 96', accent: 'brand', duration: '2.3s' },
        { id: 'm-4', path: 'M 643 152 C 665 152, 665 212, 684 212', accent: 'silver', duration: '2.6s' },
      ],
    },
  ];

  readonly activeTabId = signal<BlueprintTabId>('system');
  readonly selectedNodeId = signal<string>('patterns');

  readonly currentTab = computed(
    () => this.tabs.find((t) => t.id === this.activeTabId()) ?? this.tabs[0]
  );

  readonly activeNode = computed(() => {
    const tab = this.currentTab();
    return tab.nodes.find((n) => n.id === this.selectedNodeId()) ?? tab.nodes[0];
  });

  selectTab(tabId: BlueprintTabId): void {
    this.activeTabId.set(tabId);
    const target = this.tabs.find((t) => t.id === tabId);
    if (target) {
      this.selectedNodeId.set(target.defaultNodeId);
    }
  }

  selectNode(nodeId: string): void {
    this.selectedNodeId.set(nodeId);
  }

  tabIcon(tabId: BlueprintTabId) {
    switch (tabId) {
      case 'system':
        return Layers;
      case 'devops':
        return GitBranch;
      case 'multitenancy':
        return Shield;
    }
  }

  accentColor(accent: BlueprintNode['accent']): string {
    switch (accent) {
      case 'brand':
        return '#D94E28';
      case 'silver':
        return '#E4E4E7';
      case 'muted':
        return '#A1A1AA';
    }
  }

  edgeStroke(accent: BlueprintEdge['accent']): string {
    return accent === 'brand' ? '#D94E28' : '#A1A1AA';
  }
}
