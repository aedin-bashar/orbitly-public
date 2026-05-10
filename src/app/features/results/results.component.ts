import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AgeCalculatorService } from '../../core/services/age-calculator.service';
import { AgeResult } from '../../core/models/age-result.model';
import { PlanetCardComponent } from '../../shared/components/planet-card/planet-card.component';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { FormatNumberPipe } from '../../shared/pipes/format-number.pipe';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [RouterLink, PlanetCardComponent, TranslatePipe, FormatNumberPipe],
  templateUrl: './results.component.html',
  styleUrl: './results.component.scss'
})
export class ResultsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private ageCalculator = inject(AgeCalculatorService);

  results = signal<AgeResult[]>([]);
  dob = signal<Date | null>(null);
  earthAge = signal(0);
  totalDays = signal(0);
  heartbeats = signal(0);
  lunarCycles = signal(0);
  zodiacSign = signal('');
  copied = signal(false);

  formattedDob = computed(() => {
    const d = this.dob();
    if (!d) return '';
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  });

  otherResults = computed(() =>
    this.results()
      .sort((a, b) => a.planet.orbitalPeriodDays - b.planet.orbitalPeriodDays)
  );

  ngOnInit(): void {
    const dobParam = this.route.snapshot.paramMap.get('dob');
    if (!dobParam) {
      this.redirectWithError();
      return;
    }

    const date = new Date(dobParam + 'T00:00:00');
    if (isNaN(date.getTime()) || date > new Date()) {
      this.redirectWithError();
      return;
    }

    this.dob.set(date);
    const totalDays = this.ageCalculator.calculateTotalDays(date);

    this.results.set(this.ageCalculator.calculateAllResults(date));
    this.earthAge.set(Math.floor(totalDays / 365.25));
    this.totalDays.set(this.ageCalculator.calculateDaysLived(date));
    this.heartbeats.set(this.ageCalculator.calculateHeartbeats(totalDays));
    this.lunarCycles.set(Math.floor(this.ageCalculator.calculateLunarCycles(totalDays)));
    this.zodiacSign.set(this.ageCalculator.getZodiacSign(date));
  }

  async copyUrl(): Promise<void> {
    await navigator.clipboard.writeText(window.location.href);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }

  private redirectWithError(): void {
    this.router.navigate(['/'], { queryParams: { error: 'invalid-date' } });
  }
}
