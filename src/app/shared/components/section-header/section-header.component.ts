import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  standalone: true,
  template: `
    <div [class]="align() === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'">
      <p class="text-sm sm:text-base font-semibold text-[var(--brand)] mb-2 first-letter:uppercase">
        {{ kicker() }}
      </p>
      <h2 class="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.08]">
        {{ title() }}
      </h2>
      @if (subtitle()) {
        <p class="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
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
