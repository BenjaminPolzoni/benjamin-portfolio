import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  ShieldCheck,
} from 'lucide-angular';
import { PROFILE_IDENTITY } from '../../core/data/profile.data';
import { PROJECTS } from '../../core/data/projects.data';
import { I18nService } from '../../core/services/i18n.service';
import { SmoothScrollService } from '../../core/services/smooth-scroll.service';
import { BorderBeamComponent } from '../../shared/components/border-beam/border-beam.component';
import { ContactSectionComponent } from '../../shared/components/contact-section/contact-section.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';
import { SpotlightCardDirective } from '../../shared/directives/spotlight-card.directive';

@Component({
  selector: 'app-softzoni',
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
      <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        <!-- Brand Hero -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 space-y-5">
            <div class="flex items-center gap-3">
              <img
                [src]="identity.images.softzoniLogo"
                alt="SoftZoni Logo"
                width="52"
                height="52"
                class="w-13 h-13 rounded-full object-cover border-2 border-[var(--brand)] shadow-md"
              />
              <div>
                <p class="font-mono text-xs uppercase tracking-wider text-[var(--brand)] font-semibold">
                  {{ i18n.ui().softzoni.kicker }}
                </p>
                <p class="font-mono text-xs text-[var(--text-muted)]">
                  Software Development Zone · Córdoba, Argentina
                </p>
              </div>
            </div>

            <h1 class="font-[var(--font-display)] text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
              {{ i18n.ui().softzoni.title }}
            </h1>

            <p class="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {{ i18n.ui().softzoni.subtitle }}
            </p>

            <div class="flex flex-wrap gap-3 pt-1">
              <a
                routerLink="/proyectos/la-pelu"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white transition-colors shadow-md"
              >
                <span>{{ i18n.ui().softzoni.ctaCaseStudy }}</span>
                <lucide-icon [img]="ArrowRightIcon" [size]="16" />
              </a>

              <a
                [href]="identity.links.githubOrg"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-mono font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors"
              >
                <span>GitHub &#64;SoftZoni</span>
                <lucide-icon [img]="ExternalLinkIcon" [size]="14" />
              </a>

              <button
                type="button"
                (click)="scrollToContact()"
                class="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <span>{{ i18n.ui().softzoni.ctaContact }}</span>
              </button>
            </div>
          </div>

          <div class="lg:col-span-5">
            <app-border-beam>
              <div class="p-3 rounded-2xl">
                <img
                  [src]="identity.images.softzoniBrandHero"
                  alt="SoftZoni editorial code brand showcase"
                  class="w-full h-auto rounded-xl object-cover shadow-sm"
                />
              </div>
            </app-border-beam>
          </div>
        </div>

        <!-- Client in Production + Demo Policy -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div appSpotlightCard appRevealOnScroll class="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--brand-soft)] text-[var(--brand)]">
              <lucide-icon [img]="ShieldCheckIcon" [size]="14" />
              <span>{{ i18n.ui().softzoni.clientSectionTitle }}</span>
            </div>

            <h2 class="font-[var(--font-display)] text-2xl font-bold text-[var(--text-primary)]">
              {{ i18n.ui().softzoni.brandStoryTitle }}
            </h2>

            <p class="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {{ i18n.ui().softzoni.brandStoryBody }}
            </p>

            <p class="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {{ i18n.ui().softzoni.clientSectionBody }}
            </p>

            @if (laPelu?.demoBadge) {
              <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 text-xs font-mono text-[var(--text-primary)] flex items-start gap-2.5">
                <lucide-icon [img]="LayersIcon" [size]="16" class="text-[var(--tech-sky)] shrink-0 mt-0.5" />
                <span>{{ i18n.t(laPelu!.demoBadge!) }}</span>
              </div>
            }
          </div>

          <!-- Metrics & Code Visual -->
          <div class="lg:col-span-5 flex flex-col gap-6">
            <div appSpotlightCard appRevealOnScroll class="surface-card rounded-2xl p-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
              @for (m of laPelu?.metrics ?? []; track m.value + m.label.es) {
                <div class="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3">
                  <p class="font-[var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                    {{ m.value }}
                  </p>
                  <p class="text-[11px] text-[var(--text-muted)]">
                    {{ i18n.t(m.label) }}
                  </p>
                </div>
              }
            </div>

            <div class="surface-card rounded-2xl p-3 overflow-hidden">
              <img
                [src]="identity.images.softzoniBrandCode"
                alt="SoftZoni TypeScript engineering visual"
                class="w-full h-48 sm:h-52 object-cover rounded-xl"
              />
            </div>
          </div>
        </div>

        <!-- Production Modules -->
        <div>
          <app-section-header
            kicker="// la pelu! · saas"
            [title]="i18n.ui().softzoni.modulesTitle"
          />

          <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            @for (mod of i18n.ui().softzoni.modules; track mod.title; let idx = $index) {
              <div
                appSpotlightCard
                appRevealOnScroll
                [delay]="idx * 0.06"
                class="surface-card rounded-2xl p-6 space-y-2"
              >
                <span class="font-mono text-xs font-bold text-[var(--brand)]">0{{ idx + 1 }}</span>
                <h3 class="font-[var(--font-display)] text-lg font-bold text-[var(--text-primary)]">
                  {{ mod.title }}
                </h3>
                <p class="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {{ mod.detail }}
                </p>
              </div>
            }
          </div>
        </div>

        <!-- Security & Multi-Tenancy -->
        <div appSpotlightCard appRevealOnScroll class="surface-card rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 class="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {{ i18n.ui().softzoni.securityTitle }}
          </h2>
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            @for (item of i18n.ui().softzoni.securityItems; track item) {
              <li class="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                <lucide-icon [img]="CheckCircle2Icon" [size]="16" class="text-[var(--tech-sky)] shrink-0 mt-0.5" />
                <span>{{ item }}</span>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>

    <app-contact-section />
  `,
})
export class SoftzoniComponent {
  readonly i18n = inject(I18nService);
  private readonly smoothScroll = inject(SmoothScrollService);

  readonly identity = PROFILE_IDENTITY;
  readonly laPelu = PROJECTS.find((p) => p.slug === 'la-pelu');

  readonly ArrowRightIcon = ArrowRight;
  readonly ExternalLinkIcon = ExternalLink;
  readonly ShieldCheckIcon = ShieldCheck;
  readonly LayersIcon = Layers;
  readonly CheckCircle2Icon = CheckCircle2;

  scrollToContact(): void {
    this.smoothScroll.scrollToTarget('#contacto');
  }
}
