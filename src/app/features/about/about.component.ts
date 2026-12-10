import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  GraduationCap,
  Languages,
  MapPin,
  Play,
  Sparkles,
} from 'lucide-angular';
import {
  AI_METHODOLOGY,
  EDUCATION_LIST,
  EXPERIENCES,
  LANGUAGES_SPOKEN,
  PROFILE_IDENTITY,
} from '../../core/data/profile.data';
import { I18nService } from '../../core/services/i18n.service';
import { ContactSectionComponent } from '../../shared/components/contact-section/contact-section.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { SpotlightCardDirective } from '../../shared/directives/spotlight-card.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule,
    SectionHeaderComponent,
    ContactSectionComponent,
    SpotlightCardDirective,
    RevealOnScrollDirective,
  ],
  template: `
    <section class="pt-28 sm:pt-34 pb-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        <!-- Header / Bio -->
        <div class="liquid-glass rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-4 flex flex-col items-start gap-4">
            <img
              [src]="identity.images.profile"
              alt="Benjamin Polzoni"
              width="240"
              height="280"
              class="w-44 h-52 sm:w-52 sm:h-60 rounded-2xl object-cover object-top border border-[var(--border-strong)]"
            />
            <div class="space-y-1">
              <p class="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                <lucide-icon [img]="MapPinIcon" [size]="14" class="text-[var(--brand)]" />
                <span>{{ i18n.t(identity.location) }}</span>
              </p>
              <p class="text-xs text-[var(--text-muted)]">
                {{ identity.kicker }}
              </p>
            </div>
          </div>

          <div class="lg:col-span-8 space-y-5">
            <div>
              <p class="text-xs first-letter:uppercase text-[var(--brand)] font-semibold mb-2">
                {{ i18n.ui().about.kicker }}
              </p>
              <h1 class="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tracking-tight">
                {{ i18n.ui().about.title }}
              </h1>
              <p class="mt-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                {{ i18n.t(identity.headline) }}
              </p>
            </div>

            <p class="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {{ i18n.t(identity.bio) }}
            </p>

            <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4">
              <p class="text-xs font-semibold text-[var(--text-primary)] mb-1">
                {{ i18n.ui().about.availabilityTitle }}
              </p>
              <p class="text-xs sm:text-sm text-[var(--text-secondary)]">
                {{ i18n.t(identity.availability) }}
              </p>
            </div>

            <!-- Dual CV downloads -->
            <div class="flex flex-wrap gap-3">
              <a
                [href]="identity.links.cvEs"
                download="Benjamin-Polzoni-CV-es.pdf"
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white transition-colors"
              >
                <lucide-icon [img]="DownloadIcon" [size]="14" />
                <span>{{ i18n.ui().about.cvEsButton }}</span>
              </a>
              <a
                [href]="identity.links.cvEn"
                download="Benjamin-Polzoni-CV-en.pdf"
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors"
              >
                <lucide-icon [img]="DownloadIcon" [size]="14" />
                <span>{{ i18n.ui().about.cvEnButton }}</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Experience Timeline -->
        <div>
          <app-section-header
            [kicker]="i18n.lang() === 'es' ? 'Trayectoria' : 'Timeline'"
            [title]="i18n.ui().about.timelineTitle"
          />

          <div class="mt-8 space-y-6">
            @for (exp of experiences; track exp.id; let idx = $index) {
              <article
                appSpotlightCard
                appRevealOnScroll
                [delay]="idx * 0.08"
                class="liquid-glass rounded-2xl p-6 sm:p-8 space-y-4"
              >
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p class="text-xs font-semibold text-[var(--brand)]">
                      {{ exp.organization }} · {{ i18n.t(exp.period) }}
                    </p>
                    <h2 class="font-[var(--font-display)] text-2xl font-semibold text-[var(--text-primary)] mt-1">
                      {{ exp.project }}
                    </h2>
                    <p class="text-xs text-[var(--text-muted)] mt-0.5">
                      {{ i18n.t(exp.role) }} · {{ i18n.t(exp.location) }}
                    </p>
                  </div>

                  <a
                    [routerLink]="['/proyectos', exp.slug]"
                    class="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand)] hover:underline"
                  >
                    <span>{{ i18n.ui().home.viewCaseStudy }}</span>
                    <lucide-icon [img]="ArrowRightIcon" [size]="14" />
                  </a>
                </div>

                <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {{ i18n.t(exp.summary) }}
                </p>

                <ul class="space-y-2">
                  @for (h of exp.highlights[i18n.lang()]; track h) {
                    <li class="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                      <lucide-icon [img]="CheckCircle2Icon" [size]="15" class="text-[var(--text-muted)] shrink-0 mt-0.5" />
                      <span>{{ h }}</span>
                    </li>
                  }
                </ul>

                @if (exp.presentationLinks?.length) {
                  <div class="pt-2 flex flex-wrap gap-2.5">
                    @for (vid of exp.presentationLinks!; track vid.url) {
                      <a
                        [href]="vid.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
                      >
                        <lucide-icon [img]="PlayIcon" [size]="13" class="text-[var(--brand)]" />
                        <span>YouTube · {{ i18n.t(vid.label) }}</span>
                      </a>
                    }
                  </div>
                }
              </article>
            }
          </div>
        </div>

        <!-- Education & Languages -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-8 space-y-4">
            <h2 class="font-[var(--font-display)] text-2xl font-semibold text-[var(--text-primary)] flex items-center gap-2.5">
              <lucide-icon [img]="GraduationCapIcon" [size]="22" class="text-[var(--brand)]" />
              <span>{{ i18n.ui().about.educationTitle }}</span>
            </h2>

            @for (edu of education; track edu.id; let idx = $index) {
              <div
                appSpotlightCard
                appRevealOnScroll
                [delay]="idx * 0.06"
                class="liquid-glass rounded-2xl p-5 sm:p-6 space-y-2"
              >
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-[var(--brand)]">
                    {{ edu.institution }}
                  </span>
                  <span class="text-xs text-[var(--text-muted)]">
                    {{ i18n.t(edu.period) }}
                  </span>
                </div>
                <h3 class="font-[var(--font-display)] text-lg font-semibold text-[var(--text-primary)]">
                  {{ i18n.t(edu.title) }}
                </h3>
                <p class="text-xs text-[var(--text-secondary)] flex items-center gap-1.5">
                  <lucide-icon [img]="AwardIcon" [size]="13" class="text-[var(--brand)]" />
                  <span>{{ i18n.t(edu.status) }}</span>
                </p>
                <p class="text-sm text-[var(--text-secondary)]">
                  {{ i18n.t(edu.details) }}
                </p>
              </div>
            }
          </div>

          <div class="lg:col-span-4 space-y-4">
            <h2 class="font-[var(--font-display)] text-2xl font-semibold text-[var(--text-primary)] flex items-center gap-2.5">
              <lucide-icon [img]="LanguagesIcon" [size]="22" class="text-[var(--text-secondary)]" />
              <span>{{ i18n.ui().about.languagesTitle }}</span>
            </h2>

            <div class="liquid-glass rounded-2xl p-6 space-y-4">
              @for (langItem of languages; track langItem.name.es) {
                <div class="pb-3 last:pb-0 border-b last:border-b-0 border-[var(--border-subtle)]">
                  <p class="font-[var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
                    {{ i18n.t(langItem.name) }}
                  </p>
                  <p class="mt-0.5 text-sm text-[var(--text-secondary)]">
                    {{ i18n.t(langItem.level) }}
                  </p>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- AI Methodology -->
        <div class="space-y-6">
          <h2 class="font-[var(--font-display)] text-2xl font-semibold text-[var(--text-primary)] flex items-center gap-2.5">
            <lucide-icon [img]="SparklesIcon" [size]="22" class="text-[var(--brand)]" />
            <span>{{ i18n.ui().about.aiSectionTitle }}</span>
          </h2>

          <blockquote class="liquid-glass rounded-2xl p-6 border-l-4 border-l-[var(--brand)] text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
            "{{ i18n.t(aiMethodology.quote) }}"
          </blockquote>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            @for (pillar of aiMethodology.pillars; track pillar.step) {
              <div appSpotlightCard class="liquid-glass rounded-2xl p-5 space-y-2">
                <span class="text-xs font-semibold text-[var(--text-muted)]">{{ pillar.step }}</span>
                <h3 class="font-[var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
                  {{ i18n.t(pillar.title) }}
                </h3>
                <p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {{ i18n.t(pillar.description) }}
                </p>
              </div>
            }
          </div>
        </div>
      </div>
    </section>

    <app-contact-section />
  `,
})
export class AboutComponent {
  readonly i18n = inject(I18nService);
  readonly identity = PROFILE_IDENTITY;
  readonly experiences = EXPERIENCES;
  readonly education = EDUCATION_LIST;
  readonly languages = LANGUAGES_SPOKEN;
  readonly aiMethodology = AI_METHODOLOGY;

  readonly MapPinIcon = MapPin;
  readonly DownloadIcon = Download;
  readonly ArrowRightIcon = ArrowRight;
  readonly CheckCircle2Icon = CheckCircle2;
  readonly GraduationCapIcon = GraduationCap;
  readonly AwardIcon = Award;
  readonly LanguagesIcon = Languages;
  readonly PlayIcon = Play;
  readonly SparklesIcon = Sparkles;
}
