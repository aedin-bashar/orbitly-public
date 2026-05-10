import { Planet } from './planet.model';

export interface AgeResult {
  planet: Planet;
  age: number;
  nextBirthdayInDays: number;
}
