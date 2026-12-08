import { DestroyRef, Directive, ElementRef, OnInit, inject } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Directive({
  selector: '[appAppleScrollFade]',
  standalone: true,
})
export class AppleScrollFadeDirective implements OnInit {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const node = this.el.nativeElement;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      return;
    }

    const tween = gsap.to(node, {
      opacity: 0,
      y: -36,
      scale: 0.975,
      filter: 'blur(12px)',
      ease: 'none',
      scrollTrigger: {
        trigger: node,
        start: 'bottom 45%',
        end: 'bottom top',
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });

    this.destroyRef.onDestroy(() => {
      tween.scrollTrigger?.kill();
      tween.kill();
    });
  }
}
