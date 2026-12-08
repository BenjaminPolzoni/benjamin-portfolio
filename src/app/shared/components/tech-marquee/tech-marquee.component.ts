import { Component, inject } from '@angular/core';
import { I18nService } from '../../../core/services/i18n.service';

@Component({
  selector: 'app-tech-marquee',
  standalone: true,
  template: `
    <section class="py-5 border-y border-[var(--border-subtle)] bg-[var(--surface-glass)] backdrop-blur-md overflow-hidden">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 mb-3 flex items-center justify-between">
        <span class="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
          {{ i18n.ui().home.marqueeLabel }}
        </span>
        <span class="font-mono text-[11px] text-[var(--text-secondary)] hidden sm:inline">
          // verified-in-production
        </span>
      </div>

      <div class="marquee-wrapper relative overflow-hidden">
        <div class="marquee-track items-center gap-2.5 py-1">
          @for (item of repeatedItems; track $index) {
            <span
              class="inline-flex items-center gap-2 px-3 py-1.5 rounded-[3px] text-xs font-mono border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] whitespace-nowrap"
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
    { label: 'PostgreSQL Multi-Tenant', dotClass: 'bg-[#D4D4D8]' },
    { label: 'Apache Kafka', dotClass: 'bg-[#A1A1AA]' },
    { label: 'Transactional Outbox', dotClass: 'bg-[#A1A1AA]' },
    { label: 'Redis · WebSocket', dotClass: 'bg-[#D4D4D8]' },
    { label: 'Flyway', dotClass: 'bg-[#D4D4D8]' },
    { label: 'Angular 18 / 22 (Signals)', dotClass: 'bg-[#D94E28]' },
    { label: 'TypeScript', dotClass: 'bg-[#E4E4E7]' },
    { label: 'Three.js', dotClass: 'bg-[#A1A1AA]' },
    { label: 'Docker · Compose', dotClass: 'bg-[#D4D4D8]' },
    { label: 'Cucumber · Testcontainers', dotClass: 'bg-[#A1A1AA]' },
    { label: 'C# · ASP.NET Core', dotClass: 'bg-[#D4D4D8]' },
    { label: 'Claude Code · MCP', dotClass: 'bg-[#D94E28]' },
  ];

  readonly repeatedItems = [...this.items, ...this.items];
}
