import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowUpRight, Cpu } from 'lucide-angular';
import { I18nService } from '../../../core/services/i18n.service';
import { LocalizedText } from '../../../core/data/profile.data';

interface GraphNode {
  id: string;
  label: string;
  shortTag: string;
  x: number;
  y: number;
  accent: 'brand' | 'sky' | 'indigo';
  role: LocalizedText;
  projectLabel: string;
  projectSlug: string;
  detail: LocalizedText;
}

interface GraphEdge {
  id: string;
  from: string;
  to: string;
  path: string;
  color: string;
  duration: string;
}

@Component({
  selector: 'app-architecture-graph',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <div class="surface-card rounded-2xl p-4 sm:p-6 shadow-lg">
      <!-- Interactive SVG topology -->
      <div class="relative w-full overflow-x-auto pb-2">
        <svg
          viewBox="0 0 880 340"
          class="w-full min-w-[660px] h-auto select-none"
          role="img"
          [attr.aria-label]="i18n.ui().home.graphTitle"
        >
          <defs>
            <filter id="node-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          <!-- Subtle background grid inside SVG -->
          <g opacity="0.18" stroke="currentColor" stroke-width="0.6" class="text-[var(--text-muted)]">
            @for (gx of gridX; track gx) {
              <line [attr.x1]="gx" y1="16" [attr.x2]="gx" y2="324" stroke-dasharray="3 5" />
            }
            @for (gy of gridY; track gy) {
              <line x1="16" [attr.y1]="gy" x2="864" [attr.y2]="gy" stroke-dasharray="3 5" />
            }
          </g>

          <!-- Edges with animated light packets -->
          @for (edge of edges; track edge.id) {
            <g>
              <path
                [attr.d]="edge.path"
                fill="none"
                [attr.stroke]="edge.color"
                stroke-opacity="0.32"
                stroke-width="2"
                stroke-dasharray="5 5"
              />
              <circle r="3.5" [attr.fill]="edge.color" filter="url(#node-glow)">
                <animateMotion
                  [attr.dur]="edge.duration"
                  repeatCount="indefinite"
                  [attr.path]="edge.path"
                />
              </circle>
            </g>
          }

          <!-- Interactive Nodes -->
          @for (node of nodes; track node.id) {
            <g
              class="cursor-pointer group"
              tabindex="0"
              role="button"
              [attr.aria-pressed]="selectedId() === node.id"
              [attr.aria-label]="node.label"
              (mouseenter)="selectNode(node.id)"
              (click)="selectNode(node.id)"
              (keydown.enter)="selectNode(node.id)"
              (keydown.space)="selectNode(node.id); $event.preventDefault()"
            >
              <!-- Outer halo when active -->
              @if (selectedId() === node.id) {
                <rect
                  [attr.x]="node.x - 92"
                  [attr.y]="node.y - 34"
                  width="184"
                  height="68"
                  rx="16"
                  fill="none"
                  [attr.stroke]="accentColor(node.accent)"
                  stroke-width="2"
                  stroke-opacity="0.7"
                />
              }

              <rect
                [attr.x]="node.x - 86"
                [attr.y]="node.y - 28"
                width="172"
                height="56"
                rx="13"
                class="fill-[var(--surface)] transition-all duration-200"
                [attr.stroke]="selectedId() === node.id ? accentColor(node.accent) : 'var(--border-strong)'"
                [attr.stroke-width]="selectedId() === node.id ? '2' : '1.2'"
              />

              <circle
                [attr.cx]="node.x - 68"
                [attr.cy]="node.y - 10"
                r="4"
                [attr.fill]="accentColor(node.accent)"
              />

              <text
                [attr.x]="node.x - 56"
                [attr.y]="node.y - 6"
                class="font-mono text-[10px] uppercase tracking-wider fill-[var(--text-muted)]"
              >
                {{ node.shortTag }}
              </text>

              <text
                [attr.x]="node.x - 72"
                [attr.y]="node.y + 14"
                class="font-sans text-[11.5px] font-semibold fill-[var(--text-primary)]"
              >
                {{ node.label }}
              </text>
            </g>
          }
        </svg>
      </div>

      <!-- Quick pill selector for small screens / keyboard -->
      <div class="mt-3 flex flex-wrap gap-1.5">
        @for (node of nodes; track node.id) {
          <button
            type="button"
            (click)="selectNode(node.id)"
            class="px-2.5 py-1 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer"
            [class]="selectedId() === node.id
              ? 'border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--text-primary)] font-semibold'
              : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'"
          >
            {{ node.label }}
          </button>
        }
      </div>

      <!-- Selected Node Inspector -->
      @if (activeNode(); as active) {
        <div
          class="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all"
        >
          <div class="space-y-1.5 max-w-2xl">
            <div class="flex flex-wrap items-center gap-2">
              <span
                class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold"
                [style.background-color]="'var(--brand-soft)'"
                [style.color]="'var(--brand)'"
              >
                <lucide-icon [img]="CpuIcon" [size]="12" />
                {{ active.shortTag }}
              </span>
              <span class="text-xs font-mono text-[var(--tech-sky)]">
                {{ i18n.t(active.role) }}
              </span>
            </div>
            <h3 class="font-[var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
              {{ active.label }}
            </h3>
            <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
              {{ i18n.t(active.detail) }}
            </p>
          </div>

          <a
            [routerLink]="['/proyectos', active.projectSlug]"
            class="inline-flex items-center gap-2 self-start md:self-center shrink-0 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-[var(--surface)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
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

  readonly gridX = [110, 290, 470, 650, 790];
  readonly gridY = [65, 170, 275];

  readonly nodes: GraphNode[] = [
    {
      id: 'gateway',
      label: 'API Gateway / Eureka',
      shortTag: 'EDGE · DISCOVERY',
      x: 105,
      y: 170,
      accent: 'sky',
      role: { es: 'Enrutamiento & Service Discovery', en: 'Routing & Service Discovery' },
      projectLabel: 'tpi-roadmap-mocks',
      projectSlug: 'tpi-roadmap-mocks',
      detail: {
        es: 'Spring Cloud Gateway + Eureka para descubrir servicios y levantar entornos mock dockerizados sin bloquear entregas entre equipos.',
        en: 'Spring Cloud Gateway + Eureka for service discovery and dockerized mock stacks that prevent cross-team blockers.',
      },
    },
    {
      id: 'spring',
      label: 'Spring Boot 3 (Java 21)',
      shortTag: 'CORE BACKEND',
      x: 315,
      y: 170,
      accent: 'brand',
      role: { es: 'Lógica de dominio, JWT & REST', en: 'Domain Logic, JWT & REST' },
      projectLabel: 'La Pelu! (SoftZoni)',
      projectSlug: 'la-pelu',
      detail: {
        es: '439 clases Java y 26 controladores REST en La Pelu!, con Bucket4j rate limiting, roles JWT y pruebas JUnit/Cucumber/Testcontainers.',
        en: '439 Java classes & 26 REST controllers in La Pelu!, featuring Bucket4j rate limiting, role-based JWT, and JUnit/Cucumber/Testcontainers tests.',
      },
    },
    {
      id: 'kafka',
      label: 'Kafka · Outbox',
      shortTag: 'EVENT STREAM',
      x: 530,
      y: 78,
      accent: 'indigo',
      role: { es: 'Consistencia eventual & eventos', en: 'Eventual Consistency & Events' },
      projectLabel: 'Aula Quest',
      projectSlug: 'aula-quest',
      detail: {
        es: 'Consumo de eventos de desafíos por Apache Kafka con schema estricto, idempotencia, rectificación de XP y Transactional Outbox.',
        en: 'Apache Kafka event consumption with strict schemas, idempotency, XP rectification, and Transactional Outbox publishing.',
      },
    },
    {
      id: 'postgres',
      label: 'PostgreSQL Multi-Tenant',
      shortTag: 'PERSISTENCE',
      x: 530,
      y: 262,
      accent: 'sky',
      role: { es: 'Schema por tenant + Flyway', en: 'Schema-per-Tenant + Flyway' },
      projectLabel: 'La Pelu! (SoftZoni)',
      projectSlug: 'la-pelu',
      detail: {
        es: 'Aislamiento real con un schema PostgreSQL por peluquería y 23 migraciones Flyway globales/por tenant; además Neo4j en Aula Quest.',
        en: 'True isolation with one PostgreSQL schema per salon and 23 global/tenant Flyway migrations; plus Neo4j in Aula Quest.',
      },
    },
    {
      id: 'redis',
      label: 'Redis · WebSocket',
      shortTag: 'REALTIME · CACHE',
      x: 765,
      y: 78,
      accent: 'sky',
      role: { es: 'Colas, caché & tiempo real', en: 'Queues, Cache & Live Updates' },
      projectLabel: 'La Pelu! (SoftZoni)',
      projectSlug: 'la-pelu',
      detail: {
        es: 'Colas y streams en Redis junto a notificaciones WebSocket/STOMP en tiempo real, más caché Caffeine en rankings de Aula Quest.',
        en: 'Redis queues/streams paired with live WebSocket/STOMP alerts in La Pelu!, plus Caffeine caching in Aula Quest leaderboards.',
      },
    },
    {
      id: 'angular',
      label: 'Angular 22 Signals',
      shortTag: 'FRONTEND · 3D',
      x: 765,
      y: 175,
      accent: 'brand',
      role: { es: 'Zoneless UI, grafos & Three.js', en: 'Zoneless UI, Graphs & Three.js' },
      projectLabel: 'Aula Quest',
      projectSlug: 'aula-quest',
      detail: {
        es: 'Editor visual de grafos (~16k líneas) en Angular 22 zoneless + Three.js, y 52 componentes Angular en La Pelu! con Tailwind CSS.',
        en: 'Visual graph editor (~16k lines) in zoneless Angular 22 + Three.js, and 52 Angular components with Tailwind CSS in La Pelu!.',
      },
    },
    {
      id: 'ai',
      label: 'Claude Code · MCP',
      shortTag: 'AI TOOLING',
      x: 765,
      y: 272,
      accent: 'indigo',
      role: { es: 'Agentes, Skills & Taiga MCP', en: 'Agents, Skills & Taiga MCP' },
      projectLabel: 'taiga-mcp',
      projectSlug: 'taiga-mcp',
      detail: {
        es: 'Servidor taiga-mcp en Python/Docker con instalador npx usado por todo el equipo y vault tpi-g10-cerebro como fuente de verdad.',
        en: 'Python/Docker taiga-mcp server with one-command npx setup used across the team and tpi-g10-cerebro as source of truth.',
      },
    },
  ];

  readonly edges: GraphEdge[] = [
    {
      id: 'e-gw-spring',
      from: 'gateway',
      to: 'spring',
      path: 'M 191 170 L 229 170',
      color: '#38BDF8',
      duration: '2.4s',
    },
    {
      id: 'e-spring-kafka',
      from: 'spring',
      to: 'kafka',
      path: 'M 401 154 C 425 130, 424 78, 444 78',
      color: '#818CF8',
      duration: '2.8s',
    },
    {
      id: 'e-spring-pg',
      from: 'spring',
      to: 'postgres',
      path: 'M 401 186 C 425 210, 424 262, 444 262',
      color: '#38BDF8',
      duration: '3.0s',
    },
    {
      id: 'e-kafka-redis',
      from: 'kafka',
      to: 'redis',
      path: 'M 616 78 L 679 78',
      color: '#38BDF8',
      duration: '2.2s',
    },
    {
      id: 'e-spring-angular',
      from: 'spring',
      to: 'angular',
      path: 'M 401 170 L 679 175',
      color: '#D94E28',
      duration: '3.2s',
    },
    {
      id: 'e-pg-ai',
      from: 'postgres',
      to: 'ai',
      path: 'M 616 262 L 679 272',
      color: '#818CF8',
      duration: '2.9s',
    },
  ];

  readonly selectedId = signal<string>('spring');
  readonly activeNode = computed(() => this.nodes.find((n) => n.id === this.selectedId()) ?? this.nodes[1]);

  selectNode(id: string): void {
    this.selectedId.set(id);
  }

  accentColor(accent: GraphNode['accent']): string {
    switch (accent) {
      case 'brand':
        return '#D94E28';
      case 'sky':
        return '#38BDF8';
      case 'indigo':
        return '#818CF8';
    }
  }
}
