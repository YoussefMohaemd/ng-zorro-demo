import { Injectable, inject, signal, effect } from '@angular/core';
import { LocalStorageService } from './local-storage.service';

const isBrowser = typeof window !== 'undefined';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly localStorage = isBrowser ? inject(LocalStorageService) : null;
  isDark = signal(false);

  constructor() {
    const savedTheme = isBrowser ? this.localStorage?.getItem('theme') : null;
    const dark = savedTheme === 'dark' || (!savedTheme && isBrowser && window.matchMedia('(prefers-color-scheme: dark)').matches);
    this.isDark.set(dark);

    effect(() => {
      const darkMode = this.isDark();
      if (isBrowser) {
        document.documentElement.classList.toggle('dark', darkMode);
        this.localStorage?.setItem('theme', darkMode ? 'dark' : 'light');
      }
    });
  }

  toggleTheme() {
    this.isDark.update(value => !value);
  }
}
