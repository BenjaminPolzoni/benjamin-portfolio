import { Injectable, computed, effect, signal } from '@angular/core';
import { Lang, LocalizedText } from '../data/profile.data';
import { UI_DICTIONARY, UiDictionary } from '../data/i18n.dictionary';

const STORAGE_KEY = 'bp_portfolio_lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly lang = signal<Lang>(this.readInitialLang());
  readonly ui = computed<UiDictionary>(() => UI_DICTIONARY[this.lang()]);

  constructor() {
    effect(() => {
      const current = this.lang();
      if (typeof document !== 'undefined') {
        document.documentElement.lang = current;
      }
      try {
        localStorage.setItem(STORAGE_KEY, current);
      } catch {
        // Ignore storage errors in restricted environments.
      }
    });
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
  }

  toggleLang(): void {
    this.lang.update((current) => (current === 'es' ? 'en' : 'es'));
  }

  t(text: LocalizedText): string {
    return text[this.lang()];
  }

  private readInitialLang(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'es' || saved === 'en') {
        return saved;
      }
    } catch {
      // Fallback to default.
    }
    return 'es';
  }
}
