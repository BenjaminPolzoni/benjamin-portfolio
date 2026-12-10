import { ChangeDetectionStrategy, Component, ElementRef, HostListener, afterNextRender, inject } from '@angular/core';

/** Línea de progreso de scroll: vertical a la izquierda en desktop, barra horizontal arriba en móvil. */
@Component({
  selector: 'app-scroll-progress',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="sp-fill"></div>`,
  styles: `
    :host {
      position: fixed;
      z-index: 60;
      pointer-events: none;
      background: var(--border-subtle);
      /* móvil: barra horizontal fina arriba */
      top: 0; left: 0; right: 0; height: 3px;
    }
    .sp-fill {
      position: absolute; inset: 0;
      background: linear-gradient(to right, var(--brand-soft), var(--brand));
      transform-origin: left; transform: scaleX(var(--p, 0));
    }
    @media (min-width: 768px) {
      :host {
        top: 18vh; bottom: 18vh; left: 20px; right: auto; width: 2px; border-radius: 2px;
      }
      .sp-fill {
        background: linear-gradient(to bottom, var(--brand-soft), var(--brand));
        transform-origin: top; transform: scaleY(var(--p, 0));
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      .sp-fill { transition: transform 0.12s linear; }
    }
  `,
})
export class ScrollProgressComponent {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    afterNextRender(() => this.update());
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  update(): void {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    this.el.style.setProperty('--p', p.toFixed(4));
  }
}
