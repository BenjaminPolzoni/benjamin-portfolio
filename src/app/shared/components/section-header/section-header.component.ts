import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  standalone: true,
  template: `
    <div [class]="align() === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'">
      <p class="font-mono text-xs sm:text-sm tracking-wider uppercase text-[var(--brand)] font-semibold mb-2">
        {{ kicker() }}
      </p>
      <h2 class="font-[var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
        {{ title() }}
      </h2>
      @if (subtitle()) {
        <p class="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {{ subtitle() }}
        </p>
      }
    </div>
  `,
})
export class SectionHeaderComponent {
  readonly kicker = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly align = input<'left' | 'center'>('left');
}
