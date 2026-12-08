import { DestroyRef, Directive, ElementRef, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appSpotlightCard]',
  standalone: true,
})
export class SpotlightCardDirective implements OnInit {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const node = this.el.nativeElement;

    const onPointerMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      node.style.setProperty('--mx', `${x}px`);
      node.style.setProperty('--my', `${y}px`);
      node.style.setProperty('--spotlight-opacity', '1');
    };

    const onPointerLeave = () => {
      node.style.setProperty('--spotlight-opacity', '0');
    };

    node.addEventListener('pointermove', onPointerMove, { passive: true });
    node.addEventListener('pointerleave', onPointerLeave, { passive: true });

    this.destroyRef.onDestroy(() => {
      node.removeEventListener('pointermove', onPointerMove);
      node.removeEventListener('pointerleave', onPointerLeave);
    });
  }
}
