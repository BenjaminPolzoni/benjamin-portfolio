import { Injectable, OnDestroy } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

@Injectable({ providedIn: 'root' })
export class SmoothScrollService implements OnDestroy {
  private lenis: Lenis | null = null;
  private tickerCallback: ((time: number) => void) | null = null;
  private initialized = false;

  init(): void {
    if (this.initialized || typeof window === 'undefined') {
      return;
    }
    this.initialized = true;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    this.lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    this.lenis.on('scroll', ScrollTrigger.update);

    this.tickerCallback = (time: number) => {
      this.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(this.tickerCallback);
    gsap.ticker.lagSmoothing(0);
  }

  scrollToTop(): void {
    if (this.lenis) {
      this.lenis.scrollTo(0, { immediate: false });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  scrollToTarget(selector: string): void {
    if (typeof document === 'undefined') return;
    const el = document.querySelector(selector);
    if (!el) return;

    if (this.lenis) {
      this.lenis.scrollTo(el as HTMLElement, { offset: -88 });
    } else {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }

  refreshScrollTrigger(): void {
    ScrollTrigger.refresh();
  }

  ngOnDestroy(): void {
    if (this.tickerCallback) {
      gsap.ticker.remove(this.tickerCallback);
      this.tickerCallback = null;
    }
    if (this.lenis) {
      this.lenis.destroy();
      this.lenis = null;
    }
  }
}
