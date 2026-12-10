import {
  DestroyRef,
  Component,
  ElementRef,
  OnInit,
  computed,
  inject,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import {
  LucideAngularModule,
  ArrowRight,
  ArrowUpRight,
  Download,
  Play,
} from 'lucide-angular';
import {
  AI_METHODOLOGY,
  EXPERIENCES,
  HERO_KPIS,
  PROFILE_IDENTITY,
  STACK_CATEGORIES,
} from '../../core/data/profile.data';
import { I18nService } from '../../core/services/i18n.service';
import { SmoothScrollService } from '../../core/services/smooth-scroll.service';
import { ArchitectureGraphComponent } from '../../shared/components/architecture-graph/architecture-graph.component';
import { ContactSectionComponent } from '../../shared/components/contact-section/contact-section.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { TechMarqueeComponent } from '../../shared/components/tech-marquee/tech-marquee.component';
import { AnimatedCounterDirective } from '../../shared/directives/animated-counter.directive';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { SpotlightCardDirective } from '../../shared/directives/spotlight-card.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    LucideAngularModule,
    SectionHeaderComponent,
    ArchitectureGraphComponent,
    TechMarqueeComponent,
    ContactSectionComponent,
    SpotlightCardDirective,
    AnimatedCounterDirective,
    RevealOnScrollDirective,
  ],
  template: `
    <!-- HERO: BENJAMIN PROTAGONIST -->
    <section
      #heroSection
      class="relative min-h-[calc(100vh-4rem)] flex items-center pt-24 pb-16 overflow-hidden"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        <!-- Left column (7 cols) -->
        <div class="lg:col-span-7 space-y-6">
          <!-- Micro status line -->
          <div class="hero-stagger flex items-center gap-2.5 text-sm text-[var(--text-muted)]">
            <span class="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
            <span>{{ i18n.ui().hero.statusBadge }}</span>
          </div>

          <!-- Protagonist H1 -->
          <h1 class="hero-stagger font-[var(--font-display)] text-5xl sm:text-7xl lg:text-[5.25rem] font-semibold tracking-[-0.04em] leading-[0.95] text-[var(--text-primary)]">
            Benjamin<br />
            <span class="text-[var(--text-secondary)]">Polzoni</span>
          </h1>

          <!-- Single-line role & pitch -->
          <div class="hero-stagger space-y-3 max-w-2xl">
            <p class="text-2xl sm:text-3xl text-[var(--text-primary)] font-medium tracking-tight leading-snug">
              {{ i18n.t(identity.valueProposition) }}
            </p>
            <p class="text-base sm:text-lg text-[var(--text-secondary)]">
              {{ i18n.ui().hero.subtitleLine }}
            </p>
          </div>

          <div class="hero-stagger flex flex-wrap items-center gap-3 pt-2">
            <a
              routerLink="/proyectos"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white transition-colors"
            >
              <span>{{ i18n.ui().hero.viewProjects }}</span>
              <lucide-icon [img]="ArrowRightIcon" [size]="16" />
            </a>

            <a
              [href]="cvHref()"
              [attr.download]="cvFileName()"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] transition-colors"
            >
              <lucide-icon [img]="DownloadIcon" [size]="15" />
              <span>{{ i18n.ui().hero.downloadCv }}</span>
            </a>

            <button
              type="button"
              (click)="scrollToContact()"
              class="inline-flex items-center gap-1.5 px-3 py-3 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <span>{{ i18n.ui().hero.contactMe }}</span>
              <lucide-icon [img]="ArrowUpRightIcon" [size]="15" />
            </button>
          </div>
        </div>

        <div class="lg:col-span-5 hero-stagger">
          <img
            [src]="identity.images.profile"
            alt="Benjamin Polzoni"
            width="960"
            height="1200"
            fetchpriority="high"
            class="aspect-[4/5] max-w-[360px] lg:max-w-[400px] mx-auto lg:ml-auto lg:mr-0 w-full rounded-[28px] object-cover shadow-2xl shadow-black/40"
          />
        </div>
      </div>
    </section>

    <!-- MARQUEE -->
    <app-tech-marquee />

    <!-- KPIS BENTO GRID -->
    <section class="py-16 sm:py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <app-section-header
          [kicker]="i18n.ui().home.kpisKicker"
          [title]="i18n.ui().home.kpisTitle"
        />

        <div class="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-6 sm:gap-x-8 gap-y-10">
          @for (kpi of kpis; track kpi.id; let idx = $index) {
            <div
              appRevealOnScroll
              [delay]="idx * 0.07"
              class="border-t border-[var(--border-subtle)] pt-6 flex flex-col gap-3"
            >
              <span
                class="font-[var(--font-display)] text-4xl sm:text-6xl font-semibold tracking-tight text-[var(--text-primary)]"
                [appAnimatedCounter]="kpi.value"
                [prefix]="kpi.prefix ?? ''"
                [suffix]="kpi.suffix ?? ''"
              ></span>
              <div>
                <p class="text-sm font-semibold text-[var(--text-primary)]">
                  {{ i18n.t(kpi.label) }}
                </p>
                <p class="mt-1 text-xs text-[var(--text-muted)]">
                  {{ i18n.t(kpi.detail) }}
                </p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- INTERACTIVE 3-TAB ENGINEERING BLUEPRINT -->
    <section class="py-12 sm:py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <app-section-header
          [kicker]="i18n.ui().home.graphKicker"
          [title]="i18n.ui().home.graphTitle"
          [subtitle]="i18n.ui().home.graphSubtitle"
        />

        <div class="mt-8">
          @defer (on viewport) {
            <app-architecture-graph />
          } @placeholder {
            <div class="liquid-glass rounded-2xl p-10 text-center text-xs text-[var(--text-muted)]">
              Loading engineering blueprint...
            </div>
          }
        </div>
      </div>
    </section>

    <!-- FLAGSHIP EXPERIENCES / PROJECTS -->
    <section class="py-16 sm:py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <app-section-header
            [kicker]="i18n.ui().home.featuredKicker"
            [title]="i18n.ui().home.featuredTitle"
            [subtitle]="i18n.ui().home.featuredSubtitle"
          />

          <a
            routerLink="/proyectos"
            class="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[var(--brand)] hover:underline shrink-0"
          >
            <span>{{ i18n.ui().home.allProjectsCta }}</span>
            <lucide-icon [img]="ArrowRightIcon" [size]="14" />
          </a>
        </div>

        <div class="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          @for (exp of experiences; track exp.id; let idx = $index) {
            <div appRevealOnScroll [delay]="idx * 0.1">
              <article appSpotlightCard class="liquid-glass p-7 sm:p-10 h-full flex flex-col justify-between gap-8 rounded-[28px]">
                <div class="space-y-5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-sm text-[var(--text-muted)]">
                      {{ exp.organization }} · {{ i18n.t(exp.period) }}
                    </span>
                    @if (exp.badge) {
                      <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-semibold border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)]">
                        {{ i18n.t(exp.badge) }}
                      </span>
                    }
                  </div>

                  <div>
                    <h3 class="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {{ exp.project }}
                    </h3>
                    <p class="mt-2 text-sm text-[var(--text-muted)]">
                      {{ i18n.t(exp.role) }}
                    </p>
                  </div>

                  <p class="text-base text-[var(--text-secondary)] leading-relaxed">
                    {{ i18n.t(exp.summary) }}
                  </p>

                  <div class="grid grid-cols-3 gap-4 pt-2">
                    @for (m of exp.metrics.slice(0, 3); track m.value + m.label.es) {
                      <div>
                        <p class="font-[var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                          {{ m.value }}
                        </p>
                        <p class="mt-1 text-xs text-[var(--text-muted)]">
                          {{ i18n.t(m.label) }}
                        </p>
                      </div>
                    }
                  </div>
                </div>

                <div class="space-y-5">
                  <p class="text-sm text-[var(--text-muted)]">
                    {{ exp.stack.slice(0, 5).join(' · ') }}
                  </p>

                  <div class="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                    <a
                      [routerLink]="['/proyectos', exp.slug]"
                      class="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand)] hover:underline"
                    >
                      <span>{{ i18n.ui().home.viewCaseStudy }}</span>
                      <lucide-icon [img]="ArrowRightIcon" [size]="16" />
                    </a>

                    @if (exp.presentationLinks?.length) {
                      @for (vid of exp.presentationLinks!; track vid.url) {
                        <a
                          [href]="vid.url"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
                        >
                          <lucide-icon [img]="PlayIcon" [size]="12" class="text-[var(--brand)]" />
                          <span>{{ i18n.t(vid.label) }}</span>
                        </a>
                      }
                    }
                  </div>
                </div>
              </article>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- AI METHODOLOGY -->
    <section class="py-16 sm:py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <app-section-header
          [kicker]="i18n.ui().home.aiKicker"
          [title]="i18n.ui().home.aiTitle"
          [subtitle]="i18n.ui().home.aiSubtitle"
        />

        <blockquote
          appRevealOnScroll
          class="mt-10 max-w-4xl"
        >
          <p class="font-[var(--font-display)] text-xl sm:text-2xl text-[var(--text-primary)] leading-snug font-medium tracking-tight">
            “{{ i18n.t(aiMethodology.quote) }}”
          </p>
        </blockquote>

        <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          @for (pillar of aiMethodology.pillars; track pillar.step; let idx = $index) {
            <div
              appSpotlightCard
              appRevealOnScroll
              [delay]="idx * 0.06"
              class="liquid-glass rounded-2xl p-5 space-y-2.5"
            >
              <span class="text-sm font-semibold text-[var(--text-muted)]">
                {{ pillar.step }}
              </span>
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
    </section>

    <!-- VERIFIED STACK MATRIX -->
    <section class="py-16 sm:py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <app-section-header
          [kicker]="i18n.ui().home.stackKicker"
          [title]="i18n.ui().home.stackTitle"
          [subtitle]="i18n.ui().home.stackSubtitle"
        />

        <div class="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          @for (cat of stackCategories; track cat.id; let idx = $index) {
            <div
              appSpotlightCard
              appRevealOnScroll
              [delay]="idx * 0.05"
              class="liquid-glass rounded-2xl p-5 space-y-3"
              [class.lg:col-span-2]="cat.id === 'backend-java'"
            >
              <h3 class="font-[var(--font-display)] text-base font-semibold text-[var(--text-primary)]">
                {{ i18n.t(cat.name) }}
              </h3>

              <div class="flex flex-wrap gap-1.5">
                @for (skill of cat.items; track skill) {
                  <span class="px-2.5 py-1 rounded-md text-xs border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)]">
                    {{ skill }}
                  </span>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <app-contact-section />
  `,
})
export class HomeComponent implements OnInit {
  readonly i18n = inject(I18nService);
  private readonly smoothScroll = inject(SmoothScrollService);
  private readonly destroyRef = inject(DestroyRef);

  readonly heroSection = viewChild<ElementRef<HTMLElement>>('heroSection');

  readonly identity = PROFILE_IDENTITY;
  readonly kpis = HERO_KPIS;
  readonly experiences = EXPERIENCES;
  readonly aiMethodology = AI_METHODOLOGY;
  readonly stackCategories = STACK_CATEGORIES;

  readonly ArrowRightIcon = ArrowRight;
  readonly ArrowUpRightIcon = ArrowUpRight;
  readonly DownloadIcon = Download;
  readonly PlayIcon = Play;

  readonly cvHref = computed(() =>
    this.i18n.lang() === 'es' ? this.identity.links.cvEs : this.identity.links.cvEn
  );
  readonly cvFileName = computed(() =>
    this.i18n.lang() === 'es' ? 'Benjamin-Polzoni-CV-es.pdf' : 'Benjamin-Polzoni-CV-en.pdf'
  );

  ngOnInit(): void {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const container = this.heroSection()?.nativeElement;

    if (reducedMotion || !container) {
      return;
    }

    const targets = container.querySelectorAll('.hero-stagger');
    if (targets.length === 0) return;

    const tween = gsap.fromTo(
      targets,
      { autoAlpha: 0, y: 18 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
      }
    );

    this.destroyRef.onDestroy(() => tween.kill());
  }

  scrollToContact(): void {
    this.smoothScroll.scrollToTarget('#contacto');
  }
}
