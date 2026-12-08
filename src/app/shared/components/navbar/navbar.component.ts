import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule, Download, Globe, Menu, Moon, Sun, X } from 'lucide-angular';
import { PROFILE_IDENTITY } from '../../../core/data/profile.data';
import { I18nService } from '../../../core/services/i18n.service';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LucideAngularModule],
  template: `
    <header class="fixed top-3 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary"
        class="pointer-events-auto max-w-6xl mx-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] backdrop-blur-md shadow-lg px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-3"
      >
        <!-- Brand -->
        <a
          routerLink="/"
          (click)="closeMenu()"
          class="flex items-center gap-2.5 shrink-0 group"
        >
          <img
            src="/assets/images/softzoni-logo.jpg"
            alt="SoftZoni SZ logo"
            width="34"
            height="34"
            class="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-[var(--border-strong)] group-hover:border-[var(--brand)] transition-colors"
          />
          <div class="leading-tight">
            <span class="block font-[var(--font-display)] text-sm sm:text-base font-bold text-[var(--text-primary)] tracking-tight">
              Benjamin Polzoni
            </span>
            <span class="hidden sm:block font-mono text-[10px] text-[var(--text-muted)]">
              Java · Spring · Angular · SoftZoni
            </span>
          </div>
        </a>

        <!-- Desktop Links -->
        <div class="hidden md:flex items-center gap-1">
          <a
            routerLink="/"
            routerLinkActive="bg-[var(--brand-soft)] text-[var(--brand)] font-semibold"
            [routerLinkActiveOptions]="{ exact: true }"
            class="px-3 py-1.5 rounded-xl text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            {{ i18n.ui().nav.home }}
          </a>
          <a
            routerLink="/proyectos"
            routerLinkActive="bg-[var(--brand-soft)] text-[var(--brand)] font-semibold"
            class="px-3 py-1.5 rounded-xl text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            {{ i18n.ui().nav.projects }}
          </a>
          <a
            routerLink="/softzoni"
            routerLinkActive="bg-[var(--brand-soft)] text-[var(--brand)] font-semibold"
            class="px-3 py-1.5 rounded-xl text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            {{ i18n.ui().nav.softzoni }}
          </a>
          <a
            routerLink="/sobre-mi"
            routerLinkActive="bg-[var(--brand-soft)] text-[var(--brand)] font-semibold"
            class="px-3 py-1.5 rounded-xl text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            {{ i18n.ui().nav.about }}
          </a>
        </div>

        <!-- Right Controls -->
        <div class="flex items-center gap-1.5 sm:gap-2">
          <!-- Language toggle -->
          <button
            type="button"
            (click)="i18n.toggleLang()"
            [attr.aria-label]="i18n.lang() === 'es' ? 'Switch to English' : 'Cambiar a Español'"
            class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-mono font-semibold border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors cursor-pointer"
          >
            <lucide-icon [img]="GlobeIcon" [size]="13" />
            <span>{{ i18n.lang().toUpperCase() }}</span>
          </button>

          <!-- Theme toggle -->
          <button
            type="button"
            (click)="theme.toggleTheme()"
            [attr.aria-label]="theme.isDark() ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
            class="inline-flex items-center justify-center w-8 h-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--tech-sky)] transition-colors cursor-pointer"
          >
            <lucide-icon [img]="theme.isDark() ? SunIcon : MoonIcon" [size]="15" />
          </button>

          <!-- CV Download CTA (Desktop) -->
          <a
            [href]="cvHref()"
            [attr.download]="cvFileName()"
            class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white transition-colors shadow-xs"
          >
            <lucide-icon [img]="DownloadIcon" [size]="13" />
            <span>{{ i18n.ui().nav.downloadCv }}</span>
          </a>

          <!-- Mobile drawer trigger -->
          <button
            type="button"
            (click)="toggleMenu()"
            [attr.aria-expanded]="menuOpen()"
            [attr.aria-label]="i18n.ui().nav.menuLabel"
            class="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] cursor-pointer"
          >
            <lucide-icon [img]="menuOpen() ? XIcon : MenuIcon" [size]="16" />
          </button>
        </div>
      </nav>

      <!-- Mobile Drawer -->
      @if (menuOpen()) {
        <div
          class="pointer-events-auto md:hidden mt-2 max-w-6xl mx-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]/95 backdrop-blur-md shadow-xl p-4 flex flex-col gap-2"
        >
          <a
            routerLink="/"
            (click)="closeMenu()"
            routerLinkActive="bg-[var(--brand-soft)] text-[var(--brand)] font-semibold"
            [routerLinkActiveOptions]="{ exact: true }"
            class="px-3.5 py-2.5 rounded-xl text-sm text-[var(--text-primary)]"
          >
            {{ i18n.ui().nav.home }}
          </a>
          <a
            routerLink="/proyectos"
            (click)="closeMenu()"
            routerLinkActive="bg-[var(--brand-soft)] text-[var(--brand)] font-semibold"
            class="px-3.5 py-2.5 rounded-xl text-sm text-[var(--text-primary)]"
          >
            {{ i18n.ui().nav.projects }}
          </a>
          <a
            routerLink="/softzoni"
            (click)="closeMenu()"
            routerLinkActive="bg-[var(--brand-soft)] text-[var(--brand)] font-semibold"
            class="px-3.5 py-2.5 rounded-xl text-sm text-[var(--text-primary)]"
          >
            {{ i18n.ui().nav.softzoni }}
          </a>
          <a
            routerLink="/sobre-mi"
            (click)="closeMenu()"
            routerLinkActive="bg-[var(--brand-soft)] text-[var(--brand)] font-semibold"
            class="px-3.5 py-2.5 rounded-xl text-sm text-[var(--text-primary)]"
          >
            {{ i18n.ui().nav.about }}
          </a>

          <a
            [href]="cvHref()"
            [attr.download]="cvFileName()"
            (click)="closeMenu()"
            class="mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-[var(--brand)] text-white"
          >
            <lucide-icon [img]="DownloadIcon" [size]="14" />
            <span>{{ i18n.ui().nav.downloadCv }} ({{ i18n.lang().toUpperCase() }})</span>
          </a>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent {
  readonly i18n = inject(I18nService);
  readonly theme = inject(ThemeService);

  readonly GlobeIcon = Globe;
  readonly SunIcon = Sun;
  readonly MoonIcon = Moon;
  readonly DownloadIcon = Download;
  readonly MenuIcon = Menu;
  readonly XIcon = X;

  readonly menuOpen = signal(false);

  readonly cvHref = computed(() =>
    this.i18n.lang() === 'es' ? PROFILE_IDENTITY.links.cvEs : PROFILE_IDENTITY.links.cvEn
  );

  readonly cvFileName = computed(() =>
    this.i18n.lang() === 'es' ? 'Benjamin-Polzoni-CV-es.pdf' : 'Benjamin-Polzoni-CV-en.pdf'
  );

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
