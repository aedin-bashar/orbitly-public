import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { CalendarComponent } from '../../shared/components/calendar/calendar.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [TranslatePipe, CalendarComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  private router = inject(Router);
  dob = signal('');
  maxDate = new Date();

  onDateSelected(dateStr: string): void {
    this.dob.set(dateStr);
  }

  onSubmit(): void {
    const value = this.dob().trim();
    if (!value) return;

    // Validate yyyy-mm-dd pattern
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return;

    const date = new Date(value + 'T00:00:00');
    if (isNaN(date.getTime()) || date > new Date()) return;

    this.router.navigate(['/results', value]);
  }
}
