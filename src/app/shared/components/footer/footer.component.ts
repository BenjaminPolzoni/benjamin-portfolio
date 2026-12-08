import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Check, Copy } from 'lucide-angular';
import { PROFILE_IDENTITY, getContactEmail } from '../../../core/data/profile.data';
import { I18nService } from '../../../core/services/i18n.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <footer class="border-t border-[var(--border-subtle)] bg-[var(--surface-glass)] backdrop-blur-md">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div class="flex items-center gap-3">
          <img
            src="/assets/images/softzoni-logo.jpg"
            alt="SoftZoni logo"
            width="36"
            height="36"
            class="w-9 h-9 rounded-[4px] object-cover border border-[var(--border-strong)]"
          />
          <div>
            <p class="font-[var(--font-display)] text-sm font-semibold text-[var(--text-primary)]">
              Benjamin Polzoni · SoftZoni
            </p>
            <p class="text-xs text-[var(--text-muted)]">
              {{ i18n.ui().footer.rights }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-4 text-xs font-mono text-[var(--text-secondary)]">
          <a routerLink="/" class="hover:text-[var(--brand)] transition-colors">
            {{ i18n.ui().nav.home }}
          </a>
          <a routerLink="/proyectos" class="hover:text-[var(--brand)] transition-colors">
            {{ i18n.ui().nav.projects }}
          </a>
          <a routerLink="/softzoni" class="hover:text-[var(--brand)] transition-colors">
            {{ i18n.ui().nav.softzoni }}
          </a>
          <a routerLink="/sobre-mi" class="hover:text-[var(--brand)] transition-colors">
            {{ i18n.ui().nav.about }}
          </a>
          <span class="text-[var(--border-strong)]">|</span>
          <a
            [href]="identity.links.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-[var(--text-primary)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            [href]="identity.links.githubPersonal"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-[var(--text-primary)] transition-colors"
          >
            GitHub
          </a>
          <button
            type="button"
            (click)="copyEmail()"
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--brand)] transition-colors cursor-pointer"
          >
            <lucide-icon [img]="copied() ? CheckIcon : CopyIcon" [size]="12" />
            <span>{{ copied() ? i18n.ui().contact.copiedToast : i18n.ui().footer.copyEmail }}</span>
          </button>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly i18n = inject(I18nService);
  readonly identity = PROFILE_IDENTITY;
  readonly CopyIcon = Copy;
  readonly CheckIcon = Check;
  readonly copied = signal(false);

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(getContactEmail());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    } catch {
      const scheme = ['mail', 'to'].join('');
      window.location.href = `${scheme}:${getContactEmail()}`;
    }
  }
}
