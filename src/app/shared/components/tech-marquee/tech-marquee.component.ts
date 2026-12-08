import { Component, inject } from '@angular/core';
import { I18nService } from '../../../core/services/i18n.service';

@Component({
  selector: 'app-tech-marquee',
  standalone: true,
  template: `
    <section class="py-6 border-y border-[var(--border-subtle)] bg-[var(--surface-glass)] backdrop-blur-sm overflow-hidden">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 mb-3 flex items-center justify-between">
        <span class="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
          {{ i18n.ui().home.marqueeLabel }}
        </span>
        <span class="font-mono text-[11px] text-[var(--tech-sky)] hidden sm:inline">
          // verified-in-production
        </span>
      </div>

      <div class="marquee-wrapper relative overflow-hidden">
        <div class="marquee-track items-center gap-3 py-1">
          @for (item of repeatedItems; track $index) {
            <span
              class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] whitespace-nowrap shadow-xs"
            >
              <span class="w-1.5 h-1.5 rounded-full" [class]="item.dotClass"></span>
              {{ item.label }}
            </span>
          }
        </div>
      </div>
    </section>
  `,
})
export class TechMarqueeComponent {
  readonly i18n = inject(I18nService);

  private readonly items = [
    { label: 'Java 21', dotClass: 'bg-[#D94E28]' },
    { label: 'Spring Boot 3', dotClass: 'bg-[#D94E28]' },
    { label: 'PostgreSQL Multi-Tenant', dotClass: 'bg-[#38BDF8]' },
    { label: 'Apache Kafka', dotClass: 'bg-[#818CF8]' },
    { label: 'Transactional Outbox', dotClass: 'bg-[#818CF8]' },
    { label: 'Redis · WebSocket', dotClass: 'bg-[#38BDF8]' },
    { label: 'Flyway', dotClass: 'bg-[#38BDF8]' },
    { label: 'Angular 18 / 22 (Signals)', dotClass: 'bg-[#D94E28]' },
    { label: 'TypeScript', dotClass: 'bg-[#38BDF8]' },
    { label: 'Three.js', dotClass: 'bg-[#818CF8]' },
    { label: 'Docker · Compose', dotClass: 'bg-[#38BDF8]' },
    { label: 'Cucumber · Testcontainers', dotClass: 'bg-[#818CF8]' },
    { label: 'C# · ASP.NET Core', dotClass: 'bg-[#818CF8]' },
    { label: 'Claude Code · MCP', dotClass: 'bg-[#D94E28]' },
  ];

  readonly repeatedItems = [...this.items, ...this.items];
}
