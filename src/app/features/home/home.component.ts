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
  CheckCircle2,
  Download,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-angular';
import {
  AI_METHODOLOGY,
  EXPERIENCES,
  HERO_KPIS,
  PROFILE_IDENTITY,
  STACK_CATEGORIES,
} from '../../core/data/profile.data';
import { PROJECTS } from '../../core/data/projects.data';
import { I18nService } from '../../core/services/i18n.service';
import { SmoothScrollService } from '../../core/services/smooth-scroll.service';
import { ArchitectureGraphComponent } from '../../shared/components/architecture-graph/architecture-graph.component';
import { BorderBeamComponent } from '../../shared/components/border-beam/border-beam.component';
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
    BorderBeamComponent,
    ArchitectureGraphComponent,
    TechMarqueeComponent,
    ContactSectionComponent,
    SpotlightCardDirective,
    AnimatedCounterDirective,
    RevealOnScrollDirective,
  ],
  template: `
    <!-- HERO -->
    <section #heroSection class="relative pt-28 sm:pt-34 pb-16 sm:pb-24 overflow-hidden">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <!-- Left column -->
        <div class="lg:col-span-7 space-y-6">
          <div class="hero-stagger flex flex-wrap items-center gap-2.5">
            <span class="font-mono text-xs tracking-wider uppercase text-[var(--brand)] font-semibold">
              {{ identity.kicker }}
            </span>
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              {{ i18n.ui().hero.statusBadge }}
            </span>
          </div>

          <h1 class="hero-stagger font-[var(--font-display)] text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-[var(--text-primary)] leading-[1.1]">
            {{ i18n.t(identity.valueProposition) }}
          </h1>

          <p class="hero-stagger font-mono text-xs sm:text-sm text-[var(--tech-sky)] font-medium">
            {{ i18n.t(identity.headline) }}
          </p>

          <p class="hero-stagger text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            {{ i18n.t(identity.bio) }}
          </p>

          <div class="hero-stagger flex flex-wrap items-center gap-3 pt-1">
            <a
              routerLink="/proyectos"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white transition-colors shadow-md"
            >
              <span>{{ i18n.ui().hero.viewProjects }}</span>
              <lucide-icon [img]="ArrowRightIcon" [size]="16" />
            </a>

            <a
              routerLink="/softzoni"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
            >
              <span>{{ i18n.ui().hero.exploreSoftzoni }}</span>
            </a>

            <a
              [href]="cvHref()"
              [attr.download]="cvFileName()"
              class="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-mono font-semibold border border-[var(--border-subtle)] bg-[var(--surface-glass)] text-[var(--text-primary)] hover:border-[var(--tech-sky)] hover:text-[var(--tech-sky)] transition-colors"
            >
              <lucide-icon [img]="DownloadIcon" [size]="15" />
              <span>{{ i18n.ui().hero.downloadCv }}</span>
            </a>

            <button
              type="button"
              (click)="scrollToContact()"
              class="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <span>{{ i18n.ui().hero.contactMe }}</span>
              <lucide-icon [img]="ArrowUpRightIcon" [size]="15" />
            </button>
          </div>
        </div>

        <!-- Right column: Portrait + SoftZoni anchor card -->
        <div class="lg:col-span-5 hero-stagger">
          <div appSpotlightCard class="surface-card rounded-3xl p-6 shadow-xl space-y-5">
            <div class="flex items-center gap-4">
              <img
                [src]="identity.images.profile"
                alt="Benjamin Polzoni"
                width="88"
                height="88"
                class="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl object-cover border border-[var(--border-strong)] shadow-sm shrink-0"
              />
              <div class="min-w-0">
                <h2 class="font-[var(--font-display)] text-xl font-bold text-[var(--text-primary)] truncate">
                  {{ identity.name }}
                </h2>
                <p class="mt-0.5 inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)]">
                  <lucide-icon [img]="MapPinIcon" [size]="13" />
                  <span>{{ i18n.t(identity.location) }}</span>
                </p>
                <div class="mt-2 flex items-center gap-2">
                  <img
                    [src]="identity.images.softzoniLogo"
                    alt="SoftZoni"
                    width="22"
                    height="22"
                    class="w-5 h-5 rounded-full object-cover border border-[var(--border-subtle)]"
                  />
                  <span class="font-mono text-xs text-[var(--brand)] font-semibold">
                    SoftZoni · La Pelu!
                  </span>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--border-subtle)]">
              <div class="rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] p-3.5">
                <p class="font-mono text-[11px] uppercase text-[var(--text-muted)]">La Pelu! Prod</p>
                <p class="mt-1 font-[var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                  Walter Luque
                </p>
                <p class="text-[11px] text-[var(--text-secondary)]">Estilistas · Córdoba</p>
              </div>
              <div class="rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] p-3.5">
                <p class="font-mono text-[11px] uppercase text-[var(--text-muted)]">Core Stack</p>
                <p class="mt-1 font-[var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                  Java 21 · Spring
                </p>
                <p class="text-[11px] text-[var(--text-secondary)]">PostgreSQL · Kafka · Angular</p>
              </div>
            </div>

            <div class="rounded-2xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] p-3.5 text-xs text-[var(--text-secondary)] leading-relaxed">
              <span class="font-mono font-semibold text-[var(--text-primary)] block mb-1">
                {{ i18n.ui().hero.availabilityLabel }}
              </span>
              {{ i18n.t(identity.availability) }}
            </div>
          </div>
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

        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          @for (kpi of kpis; track kpi.id; let idx = $index) {
            <div
              appSpotlightCard
              appRevealOnScroll
              [delay]="idx * 0.07"
              class="surface-card rounded-2xl p-6 flex flex-col justify-between gap-3"
            >
              <span
                class="font-[var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]"
                [appAnimatedCounter]="kpi.value"
                [prefix]="kpi.prefix ?? ''"
                [suffix]="kpi.suffix ?? ''"
              ></span>
              <div>
                <p class="text-sm font-semibold text-[var(--text-primary)]">
                  {{ i18n.t(kpi.label) }}
                </p>
                <p class="mt-1 text-xs font-mono text-[var(--text-muted)]">
                  {{ i18n.t(kpi.detail) }}
                </p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- INTERACTIVE ARCHITECTURE GRAPH -->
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
            <div class="surface-card rounded-2xl p-10 text-center font-mono text-xs text-[var(--text-muted)]">
              Loading architecture graph...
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
            class="inline-flex items-center gap-2 self-start px-4 py-2.5 rounded-xl text-xs font-mono font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors shrink-0"
          >
            <span>{{ i18n.ui().home.allProjectsCta }}</span>
            <lucide-icon [img]="ArrowRightIcon" [size]="14" />
          </a>
        </div>

        <div class="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          @for (exp of experiences; track exp.id; let idx = $index) {
            <app-border-beam appRevealOnScroll [delay]="idx * 0.1">
              <article appSpotlightCard class="p-6 sm:p-8 h-full flex flex-col justify-between gap-6 rounded-2xl">
                <div class="space-y-4">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="font-mono text-xs font-semibold text-[var(--brand)]">
                      {{ exp.organization }} · {{ i18n.t(exp.period) }}
                    </span>
                    @if (exp.badge) {
                      <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--tech-sky)]">
                        {{ i18n.t(exp.badge) }}
                      </span>
                    }
                  </div>

                  <div>
                    <h3 class="font-[var(--font-display)] text-2xl font-bold text-[var(--text-primary)]">
                      {{ exp.project }}
                    </h3>
                    <p class="mt-1 text-xs font-mono text-[var(--text-muted)]">
                      {{ i18n.t(exp.role) }}
                    </p>
                  </div>

                  <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {{ i18n.t(exp.summary) }}
                  </p>

                  @if (exp.slug === 'la-pelu' && laPeluProject?.demoBadge) {
                    <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-xs font-mono text-[var(--text-secondary)] flex items-start gap-2">
                      <lucide-icon [img]="ShieldCheckIcon" [size]="15" class="text-[var(--brand)] shrink-0 mt-0.5" />
                      <span>{{ i18n.t(laPeluProject!.demoBadge!) }}</span>
                    </div>
                  }

                  <!-- Compact metrics row -->
                  <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                    @for (m of exp.metrics.slice(0, 6); track m.value + m.label.es) {
                      <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2">
                        <p class="font-[var(--font-display)] text-base font-bold text-[var(--text-primary)]">
                          {{ m.value }}
                        </p>
                        <p class="text-[11px] text-[var(--text-muted)] truncate">
                          {{ i18n.t(m.label) }}
                        </p>
                      </div>
                    }
                  </div>

                  <ul class="space-y-2 pt-1">
                    @for (item of exp.highlights[i18n.lang()].slice(0, 3); track item) {
                      <li class="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                        <lucide-icon [img]="CheckCircle2Icon" [size]="15" class="text-[var(--tech-sky)] shrink-0 mt-0.5" />
                        <span>{{ item }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <div class="pt-4 border-t border-[var(--border-subtle)] space-y-4">
                  <div class="flex flex-wrap gap-1.5">
                    @for (tech of exp.stack.slice(0, 8); track tech) {
                      <span class="px-2.5 py-1 rounded-md text-[11px] font-mono border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)]">
                        {{ tech }}
                      </span>
                    }
                  </div>

                  <a
                    [routerLink]="['/proyectos', exp.slug]"
                    class="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand)] hover:text-[var(--brand-hover)] transition-colors"
                  >
                    <span>{{ i18n.ui().home.viewCaseStudy }}</span>
                    <lucide-icon [img]="ArrowRightIcon" [size]="16" />
                  </a>
                </div>
              </article>
            </app-border-beam>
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
          class="mt-8 surface-card rounded-2xl p-6 sm:p-8 border-l-4 border-l-[var(--brand)]"
        >
          <div class="flex items-start gap-3">
            <lucide-icon [img]="SparklesIcon" [size]="20" class="text-[var(--brand)] shrink-0 mt-1" />
            <p class="text-base sm:text-lg text-[var(--text-primary)] leading-relaxed font-medium">
              "{{ i18n.t(aiMethodology.quote) }}"
            </p>
          </div>
        </blockquote>

        <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          @for (pillar of aiMethodology.pillars; track pillar.step; let idx = $index) {
            <div
              appSpotlightCard
              appRevealOnScroll
              [delay]="idx * 0.06"
              class="surface-card rounded-2xl p-5 space-y-2.5"
            >
              <span class="font-mono text-xs font-bold text-[var(--tech-sky)]">
                // {{ pillar.step }}
              </span>
              <h3 class="font-[var(--font-display)] text-base font-bold text-[var(--text-primary)]">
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
              class="surface-card rounded-2xl p-5 space-y-3"
              [class.lg:col-span-2]="cat.id === 'backend-java'"
            >
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-[var(--font-display)] text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <lucide-icon [img]="cat.id === 'ai' ? TerminalIcon : LayersIcon" [size]="16" class="text-[var(--brand)]" />
                  <span>{{ i18n.t(cat.name) }}</span>
                </h3>
                <span class="font-mono text-[11px] text-[var(--text-muted)]">
                  {{ cat.items.length }}
                </span>
              </div>

              <div class="flex flex-wrap gap-1.5">
                @for (skill of cat.items; track skill) {
                  <span class="px-2.5 py-1 rounded-lg text-xs font-mono border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)]">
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
  readonly laPeluProject = PROJECTS.find((p) => p.slug === 'la-pelu');

  readonly ArrowRightIcon = ArrowRight;
  readonly ArrowUpRightIcon = ArrowUpRight;
  readonly DownloadIcon = Download;
  readonly MapPinIcon = MapPin;
  readonly ShieldCheckIcon = ShieldCheck;
  readonly CheckCircle2Icon = CheckCircle2;
  readonly SparklesIcon = Sparkles;
  readonly LayersIcon = Layers;
  readonly TerminalIcon = Terminal;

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
