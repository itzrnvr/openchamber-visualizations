import { clamp, readFiniteNumber } from './util';

export const SIM_KINDS = ['cosine', 'spirograph', 'compound-interest'] as const;
export type SimKind = (typeof SIM_KINDS)[number];

export interface Point {
  x: number;
  y: number;
}

export function isSimKind(value: string): value is SimKind {
  return (SIM_KINDS as readonly string[]).includes(value);
}

export function cosineForAngle(degrees: number): number {
  return Math.cos((degrees * Math.PI) / 180);
}

export function spiroPoint(t: number, ring: number, rolling: number, pen: number): Point {
  const delta = ring - rolling;
  const ratio = rolling === 0 ? 0 : delta / rolling;
  return {
    x: delta * Math.cos(t) + pen * Math.cos(ratio * t),
    y: delta * Math.sin(t) - pen * Math.sin(ratio * t),
  };
}

function gcd(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right > 1e-9) {
    const next = left % right;
    left = right;
    right = next;
  }
  return left || 1;
}

/** The t at which the traced curve closes. */
export function spiroPeriod(ring: number, rolling: number): number {
  const wholeRing = Math.max(1, Math.round(Math.abs(ring)));
  const wholeRolling = Math.max(1, Math.round(Math.abs(rolling)));
  const turns = wholeRolling / gcd(wholeRing, wholeRolling);
  return 2 * Math.PI * clamp(turns, 1, 60);
}

export function spiroPoints(
  tMax: number,
  ring: number,
  rolling: number,
  pen: number,
  steps: number,
): Point[] {
  const count = Math.max(2, Math.floor(steps));
  const points: Point[] = [];
  for (let i = 0; i <= count; i += 1) {
    points.push(spiroPoint((tMax * i) / count, ring, rolling, pen));
  }
  return points;
}

/** Balance at the end of year 0..years, compounded once a year. */
export function compoundBalances(principal: number, ratePercent: number, years: number): number[] {
  const total = Math.max(1, Math.round(years));
  const rate = Math.max(0, ratePercent) / 100;
  const balances: number[] = [];
  for (let year = 0; year <= total; year += 1) {
    balances.push(principal * Math.pow(1 + rate, year));
  }
  return balances;
}

export function snapValue(
  value: number | null,
  min: number,
  max: number,
  step: number,
  fallback: number,
): number {
  const base = clamp(value ?? fallback, min, max);
  const snapped = min + Math.round((base - min) / step) * step;
  return clamp(Number(snapped.toFixed(6)), min, max);
}

export function paramNumber(
  params: Record<string, unknown>,
  key: string,
  min: number,
  max: number,
  step: number,
  fallback: number,
): number {
  return snapValue(readFiniteNumber(params[key]), min, max, step, fallback);
}
