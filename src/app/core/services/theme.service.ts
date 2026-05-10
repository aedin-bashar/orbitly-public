import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'orbitly-theme';
  readonly theme = signal<string>(this.getStoredTheme());

  private getStoredTheme(): string {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(this.storageKey) || 'dark';
    }
    return 'dark';
  }

  toggle(): void {
    const next = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.apply(next);
  }

  init(): void {
    this.apply(this.theme());
  }

  private apply(theme: string): void {
    document.documentElement.setAttribute('data-theme', theme);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.storageKey, theme);
    }
  }
}
