import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgeResult } from '../../../core/models/age-result.model';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { FormatNumberPipe } from '../../pipes/format-number.pipe';

@Component({
  selector: 'app-planet-card',
  standalone: true,
  imports: [CommonModule, TranslatePipe, FormatNumberPipe],
  templateUrl: './planet-card.component.html',
  styleUrl: './planet-card.component.scss'
})
export class PlanetCardComponent {
  result = input.required<AgeResult>();
  imgLoaded = false;

  getYears(): number {
    const age = this.result().age;
    return Math.floor(age);
  }

  getRemainingDays(): number {
    const age = this.result().age;
    const years = Math.floor(age);
    const frac = age - years;
    const days = Math.round(frac * this.result().planet.orbitalPeriodDays);
    // If rounding pushed days to a full orbit, roll over into years
    if (days >= this.result().planet.orbitalPeriodDays) {
      return 0;
    }
    return days;
  }
}
