import { Component, inject, signal } from '@angular/core';
import {
  LucideAngularModule,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Send,
} from 'lucide-angular';
import { PROFILE_IDENTITY, getContactEmail } from '../../../core/data/profile.data';
import { I18nService } from '../../../core/services/i18n.service';
import { SpotlightCardDirective } from '../../directives/spotlight-card.directive';
import { SectionHeaderComponent } from '../section-header/section-header.component';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [LucideAngularModule, SpotlightCardDirective, SectionHeaderComponent],
  template: `
    <section id="contacto" class="py-16 sm:py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        <app-section-header
          [kicker]="i18n.ui().contact.kicker"
          [title]="i18n.ui().contact.title"
          [subtitle]="i18n.ui().contact.subtitle"
        />

        <div class="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <!-- Left: Anti-scraping actions & composer -->
          <div
            appSpotlightCard
            class="lg:col-span-7 liquid-glass rounded-[6px] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <div class="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  (click)="copyEmail()"
                  class="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] text-sm font-semibold bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white transition-colors cursor-pointer"
                >
                  <lucide-icon [img]="copied() ? CheckIcon : CopyIcon" [size]="16" />
                  <span>{{ copied() ? i18n.ui().contact.copiedToast : i18n.ui().contact.copyEmail }}</span>
                </button>

                <button
                  type="button"
                  (click)="openMailClient()"
                  class="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] text-sm font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors cursor-pointer"
                >
                  <lucide-icon [img]="MailIcon" [size]="16" />
                  <span>{{ i18n.ui().contact.sendEmail }}</span>
                </button>
              </div>

              @if (copied()) {
                <p
                  role="status"
                  class="mt-3 inline-flex items-center gap-2 text-xs font-mono text-[var(--text-primary)]"
                >
                  <lucide-icon [img]="CheckIcon" [size]="14" class="text-[var(--brand)]" />
                  <span>{{ i18n.ui().contact.copiedToast }}</span>
                </p>
              }

              <!-- Quick message composer (constructs mailto dynamically on submit) -->
              <div class="mt-6 pt-6 border-t border-[var(--border-subtle)]">
                <h3 class="text-sm font-mono uppercase tracking-wider text-[var(--text-muted)] mb-3">
                  {{ i18n.ui().contact.quickMessageTitle }}
                </h3>

                <div class="space-y-3">
                  <input
                    type="text"
                    [value]="subject()"
                    (input)="subject.set($any($event.target).value)"
                    [placeholder]="i18n.ui().contact.quickSubjectPlaceholder"
                    class="w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand)] focus:outline-none"
                  />
                  <textarea
                    rows="3"
                    [value]="message()"
                    (input)="message.set($any($event.target).value)"
                    [placeholder]="i18n.ui().contact.quickMessagePlaceholder"
                    class="w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand)] focus:outline-none resize-none"
                  ></textarea>
                  <button
                    type="button"
                    (click)="openMailClient(subject(), message())"
                    class="inline-flex items-center gap-2 px-4 py-2 rounded-[4px] text-xs font-mono font-semibold border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors cursor-pointer"
                  >
                    <lucide-icon [img]="SendIcon" [size]="14" />
                    <span>{{ i18n.ui().contact.openMailClient }}</span>
                  </button>
                </div>
              </div>
            </div>

            <p class="text-xs font-mono text-[var(--text-muted)]">
              {{ i18n.t(identity.availability) }}
            </p>
          </div>

          <!-- Right: Verified links & CVs -->
          <div
            appSpotlightCard
            class="lg:col-span-5 liquid-glass rounded-[6px] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <h3 class="text-sm font-mono uppercase tracking-wider text-[var(--text-muted)] mb-4">
                {{ i18n.ui().contact.directLinksTitle }}
              </h3>

              <div class="space-y-2.5">
                <a
                  [href]="identity.links.linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center justify-between p-3.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--surface)] hover:border-[var(--brand)] transition-colors group"
                >
                  <div>
                    <p class="text-sm font-semibold text-[var(--text-primary)]">LinkedIn</p>
                    <p class="text-xs font-mono text-[var(--text-muted)]">/in/benjamin-polzoni</p>
                  </div>
                  <lucide-icon
                    [img]="ExternalLinkIcon"
                    [size]="16"
                    class="text-[var(--text-muted)] group-hover:text-[var(--brand)]"
                  />
                </a>

                <a
                  [href]="identity.links.githubPersonal"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center justify-between p-3.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--surface)] hover:border-[var(--border-strong)] transition-colors group"
                >
                  <div>
                    <p class="text-sm font-semibold text-[var(--text-primary)]">GitHub Personal</p>
                    <p class="text-xs font-mono text-[var(--text-muted)]">&#64;BenjaminPolzoni</p>
                  </div>
                  <lucide-icon
                    [img]="ExternalLinkIcon"
                    [size]="16"
                    class="text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                  />
                </a>

                <a
                  [href]="identity.links.githubOrg"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center justify-between p-3.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--surface)] hover:border-[var(--brand)] transition-colors group"
                >
                  <div>
                    <p class="text-sm font-semibold text-[var(--text-primary)]">GitHub SoftZoni</p>
                    <p class="text-xs font-mono text-[var(--text-muted)]">&#64;SoftZoni</p>
                  </div>
                  <lucide-icon
                    [img]="ExternalLinkIcon"
                    [size]="16"
                    class="text-[var(--text-muted)] group-hover:text-[var(--brand)]"
                  />
                </a>
              </div>
            </div>

            <div class="pt-4 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                [href]="identity.links.cvEs"
                download="Benjamin-Polzoni-CV-es.pdf"
                class="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-[4px] text-xs font-mono font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
              >
                <lucide-icon [img]="DownloadIcon" [size]="14" />
                <span>{{ i18n.ui().contact.cvEs }}</span>
              </a>

              <a
                [href]="identity.links.cvEn"
                download="Benjamin-Polzoni-CV-en.pdf"
                class="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-[4px] text-xs font-mono font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:text-[var(--brand)] transition-colors"
              >
                <lucide-icon [img]="DownloadIcon" [size]="14" />
                <span>{{ i18n.ui().contact.cvEn }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactSectionComponent {
  readonly i18n = inject(I18nService);
  readonly identity = PROFILE_IDENTITY;

  readonly CopyIcon = Copy;
  readonly CheckIcon = Check;
  readonly MailIcon = Mail;
  readonly SendIcon = Send;
  readonly ExternalLinkIcon = ExternalLink;
  readonly DownloadIcon = Download;

  readonly copied = signal(false);
  readonly subject = signal('');
  readonly message = signal('');

  async copyEmail(): Promise<void> {
    const email = getContactEmail();
    try {
      await navigator.clipboard.writeText(email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 3000);
    } catch {
      this.openMailClient();
    }
  }

  openMailClient(customSubject = '', customBody = ''): void {
    const email = getContactEmail();
    const params = new URLSearchParams();
    if (customSubject.trim()) {
      params.set('subject', customSubject.trim());
    }
    if (customBody.trim()) {
      params.set('body', customBody.trim());
    }
    const query = params.toString();
    const scheme = ['mail', 'to'].join('');
    window.location.href = query ? `${scheme}:${email}?${query}` : `${scheme}:${email}`;
  }
}
