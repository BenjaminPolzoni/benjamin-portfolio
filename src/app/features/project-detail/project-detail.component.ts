import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Layers,
  Play,
  ShieldCheck,
} from 'lucide-angular';
import { getProjectBySlug } from '../../core/data/projects.data';
import { I18nService } from '../../core/services/i18n.service';
import { SmoothScrollService } from '../../core/services/smooth-scroll.service';
import { ContactSectionComponent } from '../../shared/components/contact-section/contact-section.component';
import { SpotlightCardDirective } from '../../shared/directives/spotlight-card.directive';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, ContactSectionComponent, SpotlightCardDirective],
  template: `
    <section class="pt-28 sm:pt-34 pb-16">
      <div class="max-w-5xl mx-auto px-4 sm:px-6">
        <a
          routerLink="/proyectos"
          class="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-[var(--brand)] transition-colors"
        >
          <lucide-icon [img]="ArrowLeftIcon" [size]="14" />
          <span>{{ i18n.ui().projects.backToList }}</span>
        </a>

        @if (project(); as item) {
          <div class="mt-6 space-y-8">
            <!-- Header -->
            <header class="liquid-glass rounded-2xl p-6 sm:p-8 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <span class="inline-block first-letter:uppercase text-sm font-semibold text-[var(--brand)]">
                  {{ i18n.t(item.categoryLabel) }} · {{ i18n.t(item.period) }}
                </span>
                <span class="px-3 py-1 rounded-lg text-xs border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)]">
                  {{ i18n.t(item.visibilityLabel) }}
                </span>
              </div>

              <h1 class="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tracking-tight">
                {{ item.title }}
              </h1>

              <p class="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                {{ i18n.t(item.subtitle) }}
              </p>

              <p class="text-xs text-[var(--text-muted)]">
                {{ i18n.t(item.role) }}
              </p>

              @if (item.clientBadge || item.demoBadge) {
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  @if (item.clientBadge) {
                    <a [attr.href]="item.clientUrl" target="_blank" rel="noopener noreferrer" class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-4 py-3 text-xs text-[var(--text-primary)] flex items-start gap-2 hover:border-[var(--brand)] transition-colors">
                      <lucide-icon [img]="ShieldCheckIcon" [size]="16" class="text-[var(--brand)] shrink-0 mt-0.5" />
                      <span>{{ i18n.t(item.clientBadge) }} ↗</span>
                    </a>
                  }
                  @if (item.demoBadge) {
                    <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-4 py-3 text-xs text-[var(--text-secondary)] flex items-start gap-2">
                      <lucide-icon [img]="LayersIcon" [size]="16" class="text-[var(--text-secondary)] shrink-0 mt-0.5" />
                      <span>{{ i18n.t(item.demoBadge) }}</span>
                    </div>
                  }
                </div>
              }

              @if (item.repoUrl || item.presentationVideos?.length) {
                <div class="pt-2 flex flex-wrap gap-3">
                  @if (item.repoUrl) {
                    <a
                      [href]="item.repoUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white transition-colors"
                    >
                      <span>{{ i18n.ui().projects.viewRepo }}</span>
                      <lucide-icon [img]="ExternalLinkIcon" [size]="14" />
                    </a>
                  }
                  @if (item.presentationVideos?.length) {
                    <button
                      type="button"
                      (click)="scrollToPresentation()"
                      class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white transition-colors cursor-pointer"
                    >
                      <lucide-icon [img]="PlayIcon" [size]="14" />
                      <span>{{ i18n.ui().projects.presentationTitle }}</span>
                    </button>
                  }
                </div>
              }
            </header>

            <!-- Verified Metrics -->
            @if (item.metrics.length > 0) {
              <div>
                <h2 class="text-xs first-letter:uppercase text-[var(--text-muted)] mb-3">
                  {{ i18n.ui().projects.metricsTitle }}
                </h2>
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  @for (m of item.metrics; track m.value + m.label.es) {
                    <div appSpotlightCard class="liquid-glass rounded-xl p-4">
                      <p class="font-[var(--font-display)] text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                        {{ m.value }}
                      </p>
                      <p class="mt-1 text-xs text-[var(--text-muted)]">
                        {{ i18n.t(m.label) }}
                      </p>
                    </div>
                  }
                </div>
              </div>
            }

            <!-- Visual Architecture Diagram for flagship projects -->
            @if (item.diagramType === 'la-pelu') {
              <div class="liquid-glass rounded-2xl p-6 space-y-4">
                <h2 class="text-xs first-letter:uppercase text-[var(--brand)] font-semibold">
                  {{ i18n.ui().projects.diagramTitle }} · La Pelu! Multi-Tenant
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                  <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 space-y-1.5">
                    <span class="text-[10px] text-[var(--brand)] uppercase font-bold">01 · Edge &amp; UI</span>
                    <p class="font-semibold text-[var(--text-primary)]">Angular 18 + Tailwind</p>
                    <p class="text-[var(--text-secondary)]">52 componentes · Guest booking, agenda, caja PDF &amp; WebSocket client</p>
                  </div>
                  <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 space-y-1.5">
                    <span class="text-[10px] text-[var(--text-secondary)] uppercase font-bold">02 · Security Gate</span>
                    <p class="font-semibold text-[var(--text-primary)]">JWT + Bucket4j</p>
                    <p class="text-[var(--text-secondary)]">Roles CLIENT/EMPLOYEE/ADMIN + X-Super-Admin-Key + lockout</p>
                  </div>
                  <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 space-y-1.5">
                    <span class="text-[10px] text-[var(--brand)] uppercase font-bold">03 · Core API</span>
                    <p class="font-semibold text-[var(--text-primary)]">Java 21 · Spring Boot 3</p>
                    <p class="text-[var(--text-secondary)]">439 clases · 26 REST · STOMP · WhatsApp opt-in · Anonymization</p>
                  </div>
                  <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 space-y-1.5">
                    <span class="text-[10px] text-[var(--text-secondary)] uppercase font-bold">04 · Data &amp; Infra</span>
                    <p class="font-semibold text-[var(--text-primary)]">PostgreSQL + Redis</p>
                    <p class="text-[var(--text-secondary)]">1 schema por tenant · 23 Flyway · Docker / Railway</p>
                  </div>
                </div>
              </div>
            } @else if (item.diagramType === 'aula-quest') {
              <div class="liquid-glass rounded-2xl p-6 space-y-4">
                <h2 class="text-xs first-letter:uppercase text-[var(--brand)] font-semibold">
                  {{ i18n.ui().projects.diagramTitle }} · Aula Quest Event-Driven
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                  <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 space-y-1.5">
                    <span class="text-[10px] text-[var(--text-secondary)] uppercase font-bold">01 · Event Bus</span>
                    <p class="font-semibold text-[var(--text-primary)]">Apache Kafka</p>
                    <p class="text-[var(--text-secondary)]">Eventos Motor de Desafíos · Schema estricto · Idempotencia</p>
                  </div>
                  <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 space-y-1.5">
                    <span class="text-[10px] text-[var(--brand)] uppercase font-bold">02 · Microservice</span>
                    <p class="font-semibold text-[var(--text-primary)]">Spring Boot + Eureka</p>
                    <p class="text-[var(--text-secondary)]">Transactional Outbox (NODE_COMPLETED / UNLOCKED) · Resilience4j</p>
                  </div>
                  <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 space-y-1.5">
                    <span class="text-[10px] text-[var(--text-secondary)] uppercase font-bold">03 · Stores &amp; Cache</span>
                    <p class="font-semibold text-[var(--text-primary)]">PostgreSQL + Neo4j</p>
                    <p class="text-[var(--text-secondary)]">Ranking con Caffeine · Flyway · BDD Cucumber 4× más rápido</p>
                  </div>
                  <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 space-y-1.5">
                    <span class="text-[10px] text-[var(--brand)] uppercase font-bold">04 · Graph UI</span>
                    <p class="font-semibold text-[var(--text-primary)]">Angular 22 + Three.js</p>
                    <p class="text-[var(--text-secondary)]">Editor visual ~16k LoC · Multi-roadmap · Bioma 3D cyberpunk</p>
                  </div>
                </div>
              </div>
            }

            <!-- Presentation Videos -->
            @if (item.presentationVideos?.length) {
              <div id="presentacion" class="liquid-glass rounded-2xl p-6 space-y-4 scroll-mt-28">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h2 class="text-xs first-letter:uppercase text-[var(--brand)] font-semibold">
                    {{ i18n.ui().projects.presentationTitle }}
                  </h2>
                  <span class="text-[11px] text-[var(--text-muted)]">
                    YouTube · TUP-FRC-UTN
                  </span>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  @for (video of item.presentationVideos!; track video.youtubeId) {
                    <a
                      [href]="video.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      appSpotlightCard
                      class="group rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] overflow-hidden flex flex-col hover:border-[var(--brand)] transition-colors"
                    >
                      <div class="relative aspect-video bg-black/40 overflow-hidden">
                        <img
                          [src]="'https://i.ytimg.com/vi/' + video.youtubeId + '/hqdefault.jpg'"
                          [alt]="i18n.t(video.title)"
                          loading="lazy"
                          class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-center justify-center">
                          <span class="w-12 h-12 rounded-full bg-[var(--brand)] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <lucide-icon [img]="PlayIcon" [size]="20" />
                          </span>
                        </div>
                        <span class="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-black/80 text-white">
                          {{ video.duration }}
                        </span>
                      </div>

                      <div class="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div class="space-y-1.5">
                          <h3 class="font-[var(--font-display)] text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--brand)] transition-colors">
                            {{ i18n.t(video.title) }}
                          </h3>
                          <p class="text-xs text-[var(--text-secondary)] leading-relaxed">
                            {{ i18n.t(video.description) }}
                          </p>
                        </div>

                        <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand)]">
                          <span>{{ i18n.ui().projects.watchOnYoutube }}</span>
                          <lucide-icon [img]="ExternalLinkIcon" [size]="13" />
                        </span>
                      </div>
                    </a>
                  }
                </div>
              </div>
            }

            <!-- Problem & Architecture -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div appSpotlightCard class="liquid-glass rounded-2xl p-6 space-y-2.5">
                <h2 class="font-[var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                  {{ i18n.ui().projects.problemTitle }}
                </h2>
                <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {{ i18n.t(item.problem) }}
                </p>
              </div>

              <div appSpotlightCard class="liquid-glass rounded-2xl p-6 space-y-2.5">
                <h2 class="font-[var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                  {{ i18n.ui().projects.architectureTitle }}
                </h2>
                <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {{ i18n.t(item.architecture) }}
                </p>
              </div>
            </div>

            <!-- Highlights & Stack -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div class="lg:col-span-7 liquid-glass rounded-2xl p-6 space-y-4">
                <h2 class="font-[var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                  {{ i18n.ui().projects.highlightsTitle }}
                </h2>
                <ul class="space-y-2.5">
                  @for (hl of item.highlights[i18n.lang()]; track hl) {
                    <li class="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                      <lucide-icon [img]="CheckCircle2Icon" [size]="16" class="text-[var(--text-muted)] shrink-0 mt-0.5" />
                      <span>{{ hl }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="lg:col-span-5 space-y-6">
                <div class="liquid-glass rounded-2xl p-6 space-y-3">
                  <h2 class="font-[var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                    {{ i18n.ui().projects.stackTitle }}
                  </h2>
                  <div class="flex flex-wrap gap-1.5">
                    @for (tech of item.stack; track tech) {
                      <span class="px-2.5 py-1 rounded-md text-xs border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)]">
                        {{ tech }}
                      </span>
                    }
                  </div>
                </div>

                @if (item.evidenceLinks?.length) {
                  <div class="liquid-glass rounded-2xl p-6 space-y-3">
                    <h2 class="font-[var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                      {{ i18n.ui().projects.evidenceTitle }}
                    </h2>
                    <div class="space-y-2">
                      @for (ev of item.evidenceLinks!; track ev.url) {
                        <a
                          [href]="ev.url"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="flex items-center justify-between p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-xs text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors"
                        >
                          <span>{{ i18n.t(ev.label) }}</span>
                          <lucide-icon [img]="ExternalLinkIcon" [size]="14" />
                        </a>
                      }
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>
        } @else {
          <div class="mt-8 liquid-glass rounded-2xl p-10 text-center space-y-4">
            <h1 class="font-[var(--font-display)] text-2xl font-semibold text-[var(--text-primary)]">
              {{ i18n.ui().projects.notFoundTitle }}
            </h1>
            <p class="text-sm text-[var(--text-secondary)]">
              {{ i18n.ui().projects.notFoundBody }}
            </p>
            <a
              routerLink="/proyectos"
              class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[var(--brand)] text-white"
            >
              {{ i18n.ui().projects.backToList }}
            </a>
          </div>
        }
      </div>
    </section>

    <app-contact-section />
  `,
})
export class ProjectDetailComponent {
  readonly i18n = inject(I18nService);
  private readonly smoothScroll = inject(SmoothScrollService);
  readonly slug = input<string>('');
  readonly project = computed(() => getProjectBySlug(this.slug()));

  readonly ArrowLeftIcon = ArrowLeft;
  readonly CheckCircle2Icon = CheckCircle2;
  readonly ExternalLinkIcon = ExternalLink;
  readonly LayersIcon = Layers;
  readonly PlayIcon = Play;
  readonly ShieldCheckIcon = ShieldCheck;

  scrollToPresentation(): void {
    this.smoothScroll.scrollToTarget('#presentacion');
  }
}
