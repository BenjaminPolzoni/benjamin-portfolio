import { DestroyRef, Directive, ElementRef, OnInit, inject, input } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Directive({
  selector: '[appRevealOnScroll]',
  standalone: true,
})
export class RevealOnScrollDirective implements OnInit {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  readonly delay = input<number>(0);
  readonly yOffset = input<number>(28);

  ngOnInit(): void {
    const node = this.el.nativeElement;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      return;
    }

    const tween = gsap.fromTo(
      node,
      { autoAlpha: 0, y: this.yOffset(), filter: 'blur(8px)' },
      {
        autoAlpha: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.7,
        delay: this.delay(),
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility,filter',
        scrollTrigger: {
          trigger: node,
          start: 'top 90%',
          once: true,
        },
      }
    );

    this.destroyRef.onDestroy(() => {
      tween.scrollTrigger?.kill();
      tween.kill();
    });
  }
}
