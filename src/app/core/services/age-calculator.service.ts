import { Injectable } from '@angular/core';
import { Planet, PLANETS } from '../models/planet.model';
import { AgeResult } from '../models/age-result.model';

@Injectable({ providedIn: 'root' })
export class AgeCalculatorService {

  calculateTotalDays(dob: Date): number {
    const now = new Date();
    const diffMs = now.getTime() - dob.getTime();
    return diffMs / (1000 * 60 * 60 * 24);
  }

  calculatePlanetaryAge(totalDays: number, orbitalPeriodDays: number): number {
    return totalDays / orbitalPeriodDays;
  }

  calculateDaysLived(dob: Date): number {
    return Math.floor(this.calculateTotalDays(dob));
  }

  calculateHeartbeats(totalDays: number): number {
    return Math.floor(totalDays * 24 * 60 * 70);
  }

  calculateLunarCycles(totalDays: number): number {
    const lunarCycleDays = 29.53059;
    return totalDays / lunarCycleDays;
  }

  getZodiacSign(dob: Date): string {
    const month = dob.getMonth() + 1;
    const day = dob.getDate();

    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'ZODIAC.ARIES';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'ZODIAC.TAURUS';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'ZODIAC.GEMINI';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'ZODIAC.CANCER';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'ZODIAC.LEO';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'ZODIAC.VIRGO';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'ZODIAC.LIBRA';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'ZODIAC.SCORPIO';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'ZODIAC.SAGITTARIUS';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'ZODIAC.CAPRICORN';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'ZODIAC.AQUARIUS';
    return 'ZODIAC.PISCES';
  }

  getNextBirthday(dob: Date, orbitalPeriodDays: number): number {
    const totalDays = this.calculateTotalDays(dob);
    const planetaryAge = totalDays / orbitalPeriodDays;
    const completedOrbits = Math.floor(planetaryAge);
    const nextOrbitTotal = (completedOrbits + 1) * orbitalPeriodDays;
    return Math.ceil(nextOrbitTotal - totalDays);
  }

  calculateAllResults(dob: Date): AgeResult[] {
    const totalDays = this.calculateTotalDays(dob);

    return PLANETS.map(planet => ({
      planet,
      age: this.calculatePlanetaryAge(totalDays, planet.orbitalPeriodDays),
      nextBirthdayInDays: this.getNextBirthday(dob, planet.orbitalPeriodDays)
    }));
  }
}
