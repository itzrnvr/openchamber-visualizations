export type JsonObject = Record<string, unknown>;

export type ParseResult =
  | { ok: true; value: unknown }
  | { ok: false; name: string; message: string; preview: string };

/**
 * Block arguments arrive as strings written by a model. Parse them
 * defensively: a broken argument becomes a warning badge, never a blank
 * frame.
 */
export function parseJsonArg(raw: string | undefined, name: string): ParseResult {
  if (typeof raw !== 'string' || raw.trim() === '') {
    return { ok: false, name, message: 'is missing', preview: '(empty)' };
  }
  try {
    return { ok: true, value: JSON.parse(raw) };
  } catch {
    return {
      ok: false,
      name,
      message: 'is not valid JSON',
      preview: raw.slice(0, 80),
    };
  }
}

export function asObject(value: unknown): JsonObject | null {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as JsonObject;
  }
  return null;
}

export function readString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

export function readFiniteNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, Math.max(1, max - 1))}…`;
}

const numberFormat = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 2,
});

const integerFormat = new Intl.NumberFormat(undefined, {
  maximumFractionDigits: 0,
});

const currencyFormat = new Intl.NumberFormat(undefined, {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return numberFormat.format(value);
}

export function formatInteger(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return integerFormat.format(value);
}

export function formatCurrency(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return currencyFormat.format(value);
}
