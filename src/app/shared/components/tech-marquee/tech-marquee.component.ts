import { Component, inject } from '@angular/core';
import { I18nService } from '../../../core/services/i18n.service';

@Component({
  selector: 'app-tech-marquee',
  standalone: true,
  template: `
    <section class="py-6 border-y border-[var(--border-subtle)] overflow-hidden">
      <p class="sr-only">{{ i18n.ui().home.marqueeLabel }}</p>
      <div class="marquee-wrapper relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        <div class="marquee-track items-center gap-10 py-1">
          @for (item of repeatedItems; track $index) {
            <span class="text-sm font-medium text-[var(--text-secondary)] whitespace-nowrap">
              {{ item }}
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
    'Java 21',
    'Spring Boot 3',
    'PostgreSQL Multi-Tenant',
    'Apache Kafka',
    'Transactional Outbox',
    'Redis · WebSocket',
    'Flyway',
    'Angular (Signals)',
    'TypeScript',
    'Three.js',
    'Docker · Compose',
    'Cucumber · Testcontainers',
    'C# · ASP.NET Core',
    'Claude Code · MCP',
  ];

  readonly repeatedItems = [...this.items, ...this.items];
}
