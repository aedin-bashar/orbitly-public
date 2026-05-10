export interface Planet {
  id: string;
  nameKey: string;
  emoji: string;
  orbitalPeriodDays: number;
  color: string;
  glowColor: string;
  funFactKey: string;
}

export const PLANETS: Planet[] = [
  {
    id: 'mercury',
    nameKey: 'PLANET.MERCURY',
    emoji: '☿️',
    orbitalPeriodDays: 87.97,
    color: '#b0b0b0',
    glowColor: 'rgba(176, 176, 176, 0.4)',
    funFactKey: 'FUN_FACT.MERCURY'
  },
  {
    id: 'venus',
    nameKey: 'PLANET.VENUS',
    emoji: '♀️',
    orbitalPeriodDays: 224.70,
    color: '#e8cda0',
    glowColor: 'rgba(232, 205, 160, 0.4)',
    funFactKey: 'FUN_FACT.VENUS'
  },
  {
    id: 'earth',
    nameKey: 'PLANET.EARTH',
    emoji: '🌍',
    orbitalPeriodDays: 365.25,
    color: '#4a90d9',
    glowColor: 'rgba(74, 144, 217, 0.4)',
    funFactKey: 'FUN_FACT.EARTH'
  },
  {
    id: 'mars',
    nameKey: 'PLANET.MARS',
    emoji: '♂️',
    orbitalPeriodDays: 686.97,
    color: '#c1440e',
    glowColor: 'rgba(193, 68, 14, 0.4)',
    funFactKey: 'FUN_FACT.MARS'
  },
  {
    id: 'jupiter',
    nameKey: 'PLANET.JUPITER',
    emoji: '♃',
    orbitalPeriodDays: 4332.59,
    color: '#c88b3a',
    glowColor: 'rgba(200, 139, 58, 0.4)',
    funFactKey: 'FUN_FACT.JUPITER'
  },
  {
    id: 'saturn',
    nameKey: 'PLANET.SATURN',
    emoji: '♄',
    orbitalPeriodDays: 10759.22,
    color: '#e0c068',
    glowColor: 'rgba(224, 192, 104, 0.4)',
    funFactKey: 'FUN_FACT.SATURN'
  },
  {
    id: 'uranus',
    nameKey: 'PLANET.URANUS',
    emoji: '♅',
    orbitalPeriodDays: 30688.50,
    color: '#73c2c6',
    glowColor: 'rgba(115, 194, 198, 0.4)',
    funFactKey: 'FUN_FACT.URANUS'
  },
  {
    id: 'neptune',
    nameKey: 'PLANET.NEPTUNE',
    emoji: '♆',
    orbitalPeriodDays: 60182.00,
    color: '#3f54ba',
    glowColor: 'rgba(63, 84, 186, 0.4)',
    funFactKey: 'FUN_FACT.NEPTUNE'
  },
  {
    id: 'moon',
    nameKey: 'PLANET.MOON',
    emoji: '🌙',
    orbitalPeriodDays: 27.32,
    color: '#c4c4c4',
    glowColor: 'rgba(196, 196, 196, 0.4)',
    funFactKey: 'FUN_FACT.MOON'
  },
  {
    id: 'pluto',
    nameKey: 'PLANET.PLUTO',
    emoji: '♇',
    orbitalPeriodDays: 90560.00,
    color: '#d2b48c',
    glowColor: 'rgba(210, 180, 140, 0.4)',
    funFactKey: 'FUN_FACT.PLUTO'
  }
];
