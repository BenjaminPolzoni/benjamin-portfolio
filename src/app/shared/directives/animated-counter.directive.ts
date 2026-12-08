import { DestroyRef, Directive, ElementRef, OnInit, inject, input } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Directive({
  selector: '[appAnimatedCounter]',
  standalone: true,
})
export class AnimatedCounterDirective implements OnInit {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  readonly targetValue = input.required<number>({ alias: 'appAnimatedCounter' });
  readonly prefix = input<string>('');
  readonly suffix = input<string>('');

  ngOnInit(): void {
    const node = this.el.nativeElement;
    const target = this.targetValue();
    const prefix = this.prefix();
    const suffix = this.suffix();

    const format = (num: number): string => {
      const rounded = Math.round(num);
      const formatted = rounded >= 1000 ? rounded.toLocaleString('es-AR') : String(rounded);
      return `${prefix}${formatted}${suffix}`;
    };

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      node.textContent = format(target);
      return;
    }

    const counter = { val: 0 };
    node.textContent = format(0);

    const tween = gsap.to(counter, {
      val: target,
      duration: 1.25,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: node,
        start: 'top 90%',
        once: true,
      },
      onUpdate: () => {
        node.textContent = format(counter.val);
      },
      onComplete: () => {
        node.textContent = format(target);
      },
    });

    this.destroyRef.onDestroy(() => {
      tween.scrollTrigger?.kill();
      tween.kill();
    });
  }
}
