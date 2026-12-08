import { Component } from '@angular/core';

@Component({
  selector: 'app-border-beam',
  standalone: true,
  template: `
    <div class="relative rounded-[6px] p-[1.5px] overflow-hidden group">
      <!-- Animated perimeter conic beam (Terracotta -> Titanium Silver) -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 overflow-hidden rounded-[6px]"
      >
        <div
          class="border-beam-rotator absolute left-1/2 top-1/2 h-[220%] w-[220%] opacity-70 group-hover:opacity-100 transition-opacity duration-300"
          style="background: conic-gradient(from 0deg, transparent 0deg 250deg, #D94E28 295deg, #E4E4E7 335deg, transparent 360deg);"
        ></div>
      </div>

      <!-- Inner card surface -->
      <div class="relative z-10 h-full w-full rounded-[5px] bg-[var(--surface)] dark:bg-[#121215]">
        <ng-content />
      </div>
    </div>
  `,
})
export class BorderBeamComponent {}
