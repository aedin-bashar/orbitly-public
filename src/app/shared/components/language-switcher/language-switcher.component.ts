import { Component, inject } from '@angular/core';
import { TranslationService } from '../../../core/services/translation.service';

interface LocaleOption {
  code: string;
  flag: string;
  label: string;
}

@Component({
  selector: 'app-language-switcher',
  standalone: true,
  templateUrl: './language-switcher.component.html',
  styleUrl: './language-switcher.component.scss'
})
export class LanguageSwitcherComponent {
  private translationService = inject(TranslationService);

  locales: LocaleOption[] = [
    { code: 'en', flag: 'gb', label: 'EN' },
    { code: 'sv', flag: 'se', label: 'SV' },
    { code: 'ar', flag: 'sa', label: 'AR' }
  ];

  currentLocale = this.translationService.locale;

  async selectLocale(code: string): Promise<void> {
    await this.translationService.setLocale(code);
  }
}
