import { Component, OnInit, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { I18nService } from './core/services/i18n.service';
import { SmoothScrollService } from './core/services/smooth-scroll.service';
import { ThemeService } from './core/services/theme.service';
import { FooterComponent } from './shared/components/footer/footer.component';
import { ScrollProgressComponent } from './shared/components/scroll-progress/scroll-progress.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, ScrollProgressComponent],
  template: `
    <div class="arch-grid-bg min-h-screen flex flex-col">
      <!-- Top Liquid Glass Veil for Apple-style upward scroll softening -->
      <div
        aria-hidden="true"
        class="top-liquid-veil pointer-events-none fixed top-0 inset-x-0 h-20 z-40"
      ></div>
      <app-scroll-progress />
      <app-navbar />
      <main class="flex-1">
        <router-outlet />
      </main>
      <app-footer />
    </div>
  `,
})
export class App implements OnInit {
  private readonly router = inject(Router);
  private readonly smoothScroll = inject(SmoothScrollService);
  // Instantiate root services eagerly so theme/lang sync immediately on boot.
  readonly theme = inject(ThemeService);
  readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.smoothScroll.init();

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => {
        this.smoothScroll.scrollToTop();
        setTimeout(() => this.smoothScroll.refreshScrollTrigger(), 140);
      });
  }
}
