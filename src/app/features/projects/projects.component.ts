import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ArrowRight,
  ExternalLink,
  FolderGit2,
  Play,
  ShieldCheck,
} from 'lucide-angular';
import { PROJECTS, PROJECT_FILTERS, ProjectCategory } from '../../core/data/projects.data';
import { I18nService } from '../../core/services/i18n.service';
import { BorderBeamComponent } from '../../shared/components/border-beam/border-beam.component';
import { ContactSectionComponent } from '../../shared/components/contact-section/contact-section.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { SpotlightCardDirective } from '../../shared/directives/spotlight-card.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule,
    SectionHeaderComponent,
    BorderBeamComponent,
    ContactSectionComponent,
    SpotlightCardDirective,
    RevealOnScrollDirective,
  ],
  template: `
    <section class="pt-28 sm:pt-34 pb-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <app-section-header
          [kicker]="i18n.ui().projects.kicker"
          [title]="i18n.ui().projects.title"
          [subtitle]="i18n.ui().projects.subtitle"
        />

        <!-- Filter pills -->
        <div class="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
          @for (filter of filters; track filter.id) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="selectedFilter() === filter.id"
              (click)="selectedFilter.set(filter.id)"
              class="px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer"
              [class]="selectedFilter() === filter.id
                ? 'bg-[var(--brand)] border-[var(--brand)] text-white'
                : 'border-[var(--border-subtle)] bg-[var(--surface-glass)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'"
            >
              {{ i18n.t(filter.label) }}
            </button>
          }
        </div>

        <!-- Projects Grid -->
        @if (filteredProjects().length === 0) {
          <div class="mt-10 liquid-glass rounded-2xl p-10 text-center text-sm text-[var(--text-muted)]">
            {{ i18n.ui().projects.empty }}
          </div>
        } @else {
          <div class="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (project of filteredProjects(); track project.slug; let idx = $index) {
              @if (project.slug === 'la-pelu' || project.slug === 'aula-quest') {
                <app-border-beam appRevealOnScroll [delay]="idx * 0.04" class="md:col-span-2 lg:col-span-1">
                  <article appSpotlightCard class="p-6 h-full flex flex-col justify-between gap-5 rounded-[15px]">
                    <div class="space-y-3.5">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="inline-block first-letter:uppercase text-xs font-semibold text-[var(--text-muted)]">
                          {{ i18n.t(project.categoryLabel) }}
                        </span>
                        <span class="px-2 py-0.5 rounded-lg text-[10px] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)]">
                          {{ i18n.t(project.visibilityLabel) }}
                        </span>
                      </div>

                      <div>
                        <h2 class="font-[var(--font-display)] text-xl font-semibold text-[var(--text-primary)]">
                          {{ project.title }}
                        </h2>
                        <p class="mt-1 text-xs text-[var(--text-muted)]">
                          {{ i18n.t(project.period) }}
                        </p>
                      </div>

                      <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {{ i18n.t(project.summary) }}
                      </p>

                      @if (project.clientBadge) {
                        <a [attr.href]="project.clientUrl" target="_blank" rel="noopener noreferrer" class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2 text-[11px] text-[var(--text-primary)] flex items-start gap-2 hover:border-[var(--brand)] transition-colors">
                          <lucide-icon [img]="ShieldCheckIcon" [size]="14" class="text-[var(--brand)] shrink-0 mt-0.5" />
                          <span>{{ i18n.t(project.clientBadge) }} ↗</span>
                        </a>
                      } @else if (project.presentationVideos?.length) {
                        <a [routerLink]="['/proyectos', project.slug]" fragment="presentacion" class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2 text-[11px] text-[var(--text-primary)] flex items-start gap-2 hover:border-[var(--brand)] transition-colors">
                          <lucide-icon [img]="PlayIcon" [size]="14" class="text-[var(--brand)] shrink-0 mt-0.5" />
                          <span>{{ i18n.ui().projects.presentationBadge }}</span>
                        </a>
                      }

                      <div class="grid grid-cols-2 gap-2">
                        @for (m of project.metrics.slice(0, 4); track m.value + m.label.es) {
                          <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-2">
                            <p class="font-[var(--font-display)] text-sm font-semibold text-[var(--text-primary)]">
                              {{ m.value }}
                            </p>
                            <p class="text-[10px] text-[var(--text-muted)] truncate">
                              {{ i18n.t(m.label) }}
                            </p>
                          </div>
                        }
                      </div>
                    </div>

                    <div class="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                      <div class="flex flex-wrap gap-1.5">
                        @for (tech of project.stack.slice(0, 5); track tech) {
                          <span class="px-2 py-0.5 rounded-md text-[11px] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)]">
                            {{ tech }}
                          </span>
                        }
                      </div>

                      <div class="flex items-center justify-between gap-2">
                        <a
                          [routerLink]="['/proyectos', project.slug]"
                          class="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand)] hover:text-[var(--brand-hover)] transition-colors"
                        >
                          <span>{{ i18n.ui().projects.viewDetail }}</span>
                          <lucide-icon [img]="ArrowRightIcon" [size]="14" />
                        </a>

                        @if (project.repoUrl) {
                          <a
                            [href]="project.repoUrl"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                          >
                            <lucide-icon [img]="FolderGit2Icon" [size]="13" />
                            <span>GitHub</span>
                          </a>
                        }
                      </div>
                    </div>
                  </article>
                </app-border-beam>
              } @else {
                <article
                  appSpotlightCard
                  appRevealOnScroll
                  [delay]="idx * 0.04"
                  class="liquid-glass rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div class="space-y-3.5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="inline-block first-letter:uppercase text-xs font-semibold text-[var(--text-muted)]">
                        {{ i18n.t(project.categoryLabel) }}
                      </span>
                      <span class="px-2 py-0.5 rounded-lg text-[10px] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-muted)]">
                        {{ i18n.t(project.visibilityLabel) }}
                      </span>
                    </div>

                    <div>
                      <h2 class="font-[var(--font-display)] text-xl font-semibold text-[var(--text-primary)]">
                        {{ project.title }}
                      </h2>
                      <p class="mt-1 text-xs text-[var(--text-muted)]">
                        {{ i18n.t(project.period) }}
                      </p>
                    </div>

                    <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {{ i18n.t(project.summary) }}
                    </p>

                    <div class="flex flex-wrap gap-2">
                      @for (m of project.metrics; track m.value + m.label.es) {
                        <span class="px-2.5 py-1 rounded-lg text-xs border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)]">
                          <strong>{{ m.value }}</strong> · {{ i18n.t(m.label) }}
                        </span>
                      }
                    </div>
                  </div>

                  <div class="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                    <div class="flex flex-wrap gap-1.5">
                      @for (tech of project.stack.slice(0, 5); track tech) {
                        <span class="px-2 py-0.5 rounded-md text-[11px] border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)]">
                          {{ tech }}
                        </span>
                      }
                    </div>

                    <div class="flex items-center justify-between gap-2">
                      <a
                        [routerLink]="['/proyectos', project.slug]"
                        class="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand)] hover:text-[var(--brand-hover)] transition-colors"
                      >
                        <span>{{ i18n.ui().projects.viewDetail }}</span>
                        <lucide-icon [img]="ArrowRightIcon" [size]="14" />
                      </a>

                      @if (project.repoUrl) {
                        <a
                          [href]="project.repoUrl"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                        >
                          <span>{{ i18n.ui().projects.viewRepo }}</span>
                          <lucide-icon [img]="ExternalLinkIcon" [size]="12" />
                        </a>
                      }
                    </div>
                  </div>
                </article>
              }
            }
          </div>
        }
      </div>
    </section>

    <app-contact-section />
  `,
})
export class ProjectsComponent {
  readonly i18n = inject(I18nService);
  readonly filters = PROJECT_FILTERS;
  readonly selectedFilter = signal<'all' | ProjectCategory>('all');

  readonly ArrowRightIcon = ArrowRight;
  readonly ExternalLinkIcon = ExternalLink;
  readonly FolderGit2Icon = FolderGit2;
  readonly PlayIcon = Play;
  readonly ShieldCheckIcon = ShieldCheck;

  readonly filteredProjects = computed(() => {
    const active = this.selectedFilter();
    if (active === 'all') {
      return PROJECTS;
    }
    return PROJECTS.filter((p) => p.category === active);
  });
}
