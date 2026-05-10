import {
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatePicker } from 'primeng/datepicker';
import { TranslationService } from '../../../core/services/translation.service';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [DatePicker, FormsModule],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss',
})
export class CalendarComponent {
  private translationService = inject(TranslationService);
  private platformId = inject(PLATFORM_ID);

  /** Maximum selectable date (defaults to today) */
  maxDate = input<Date>(new Date());
  /** Placeholder text shown in the input */
  placeholder = input<string>('yyyy-mm-dd');

  /** Emits the selected date formatted as YYYY-MM-DD */
  dateSelect = output<string>();

  selectedDate = signal<Date | null>(null);
  isMobile = signal(false);

  locale = computed(() => this.translationService.locale());

  isRtl = computed(() => this.locale() === 'ar');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.isMobile.set(window.matchMedia('(max-width: 767px)').matches);
    }

    effect(() => {
      const date = this.selectedDate();
      if (date) {
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        this.dateSelect.emit(`${yyyy}-${mm}-${dd}`);
      }
    });
  }

  onDateSelect(date: Date): void {
    this.selectedDate.set(date);
  }
}
