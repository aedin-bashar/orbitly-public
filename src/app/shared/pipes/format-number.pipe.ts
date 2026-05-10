import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslationService } from '../../core/services/translation.service';

@Pipe({
  name: 'formatNumber',
  pure: false,
  standalone: true
})
export class FormatNumberPipe implements PipeTransform {
  private translationService = inject(TranslationService);

  transform(value: number, decimals: number = 0): string {
    if (value == null || isNaN(value)) {
      return '';
    }

    const locale = this.translationService.locale();
    const numberLocale = locale === 'ar' ? 'ar-SA-u-nu-arab' : locale;

    return value.toLocaleString(numberLocale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }
}
