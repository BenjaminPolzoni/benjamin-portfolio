import { Component } from '@angular/core';

@Component({
  selector: 'app-border-beam',
  standalone: true,
  template: `
    <div class="relative rounded-2xl p-[1.5px] overflow-hidden group">
      <!-- Animated perimeter conic beam -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
      >
        <div
          class="border-beam-rotator absolute left-1/2 top-1/2 h-[220%] w-[220%] opacity-75 group-hover:opacity-100 transition-opacity duration-300"
          style="background: conic-gradient(from 0deg, transparent 0deg 250deg, #D94E28 295deg, #38BDF8 335deg, transparent 360deg);"
        ></div>
      </div>

      <!-- Inner card surface -->
      <div class="relative z-10 h-full w-full rounded-[calc(1rem-1.5px)] bg-[var(--surface)] dark:bg-[#111A2E]">
        <ng-content />
      </div>
    </div>
  `,
})
export class BorderBeamComponent {}
