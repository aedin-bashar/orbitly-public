import { Injectable, signal } from '@angular/core';

interface TranslationData {
  [key: string]: string | TranslationData;
}

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private readonly storageKey = 'orbitly-lang';
  readonly locale = signal<string>(this.getStoredLocale());
  private translations = signal<Record<string, string>>({});
  private cache = new Map<string, Record<string, string>>();

  private getStoredLocale(): string {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(this.storageKey) || 'en';
    }
    return 'en';
  }

  async init(): Promise<void> {
    await this.setLocale(this.locale());
  }

  async setLocale(locale: string): Promise<void> {
    const data = await this.loadTranslations(locale);
    this.translations.set(data);
    this.locale.set(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.storageKey, locale);
    }
  }

  translate(key: string): string {
    return this.translations()[key] || key;
  }

  private async loadTranslations(locale: string): Promise<Record<string, string>> {
    if (this.cache.has(locale)) {
      return this.cache.get(locale)!;
    }
    const url = new URL(`i18n/${locale}.json`, document.baseURI).toString();
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to load translations for locale: ${locale}`);
    }
    const data: TranslationData = await response.json();
    const flat = this.flatten(data);
    this.cache.set(locale, flat);
    return flat;
  }

  private flatten(obj: TranslationData, prefix = ''): Record<string, string> {
    const result: Record<string, string> = {};
    for (const key of Object.keys(obj)) {
      const fullKey = prefix ? `${prefix}.${key}` : key;
      const value = obj[key];
      if (typeof value === 'string') {
        result[fullKey] = value;
      } else {
        Object.assign(result, this.flatten(value, fullKey));
      }
    }
    return result;
  }
}
