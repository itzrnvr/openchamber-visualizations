import { asObject, readFiniteNumber, readString } from './util';

export const PLOT_KINDS = ['line', 'bar', 'area'] as const;
export type PlotKind = (typeof PLOT_KINDS)[number];

export const MAX_PLOT_SERIES = 6;
export const MAX_PLOT_LABELS = 40;

export interface PlotData {
  labels: string[];
  series: { name: string; values: (number | null)[] }[];
}

export type PlotValidation =
  | { ok: true; data: PlotData; notes: string[] }
  | { ok: false; message: string };

export interface PlotArea {
  left: number;
  right: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
}

export interface PlotPoint {
  i: number;
  value: number;
  x: number;
  y: number;
}

export interface PlotBar {
  i: number;
  value: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PlotSeriesModel {
  name: string;
  colorIndex: number;
  /** Runs of consecutive non-null values; nulls break a line into pieces. */
  segments: PlotPoint[][];
  points: PlotPoint[];
  bars: PlotBar[];
}

export interface PlotModel {
  kind: PlotKind;
  width: number;
  height: number;
  area: PlotArea;
  labels: string[];
  series: PlotSeriesModel[];
  domain: [number, number];
  barWidth: number;
}

export function isPlotKind(value: string): value is PlotKind {
  return (PLOT_KINDS as readonly string[]).includes(value);
}

export function validatePlotData(value: unknown): PlotValidation {
  const object = asObject(value);
  if (!object) return { ok: false, message: 'data must be a JSON object like {"labels":[…],"series":[…]}' };

  const labelsRaw = object.labels;
  if (!Array.isArray(labelsRaw) || labelsRaw.length === 0) {
    return { ok: false, message: 'data.labels must be a non-empty array of labels' };
  }

  const notes: string[] = [];
  let labels = labelsRaw.map((label) => (typeof label === 'string' ? label : String(label)));
  if (labels.length > MAX_PLOT_LABELS) {
    labels = labels.slice(0, MAX_PLOT_LABELS);
    notes.push(`Showing the first ${MAX_PLOT_LABELS} labels.`);
  }

  const seriesRaw = object.series;
  if (!Array.isArray(seriesRaw) || seriesRaw.length === 0) {
    return { ok: false, message: 'data.series must be a non-empty array of series' };
  }

  const series: PlotData['series'] = [];
  for (const [index, item] of seriesRaw.slice(0, MAX_PLOT_SERIES).entries()) {
    const seriesObject = asObject(item);
    if (!seriesObject) {
      return { ok: false, message: `data.series[${index}] must be an object with name and values` };
    }
    const valuesRaw = seriesObject.values;
    if (!Array.isArray(valuesRaw)) {
      return { ok: false, message: `data.series[${index}].values must be an array` };
    }
    const values = valuesRaw.slice(0, labels.length).map((raw) => readFiniteNumber(raw));
    while (values.length < labels.length) values.push(null);
    series.push({
      name: readString(seriesObject.name, `Series ${index + 1}`) || `Series ${index + 1}`,
      values,
    });
  }

  if (seriesRaw.length > MAX_PLOT_SERIES) {
    notes.push(`Showing the first ${MAX_PLOT_SERIES} series.`);
  }

  return { ok: true, data: { labels, series }, notes };
}

export function plotArea(width: number, height: number): PlotArea {
  const left = 46;
  const right = 12;
  const top = 10;
  const bottom = 24;
  return {
    left,
    right,
    top,
    bottom,
    width: Math.max(10, width - left - right),
    height: Math.max(10, height - top - bottom),
  };
}

export function yForValue(value: number, domain: [number, number], area: PlotArea): number {
  const [min, max] = domain;
  const span = max - min || 1;
  return area.top + (1 - (value - min) / span) * area.height;
}

export function xForLine(index: number, count: number, area: PlotArea): number {
  if (count <= 1) return area.left + area.width / 2;
  return area.left + (index * area.width) / (count - 1);
}

export function plotDomain(data: PlotData, kind: PlotKind): [number, number] {
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;
  for (const series of data.series) {
    for (const value of series.values) {
      if (value === null) continue;
      if (value < min) min = value;
      if (value > max) max = value;
    }
  }
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [0, 1];
  if (kind === 'bar') {
    min = Math.min(min, 0);
    max = Math.max(max, 0);
  }
  if (min === max) {
    if (min === 0) return [0, 1];
    const pad = Math.abs(min) * 0.1 || 1;
    return [min - pad, max + pad];
  }
  return [min, max];
}

export function buildPlotModel(
  data: PlotData,
  kind: PlotKind,
  width: number,
  height: number,
): PlotModel {
  const area = plotArea(width, height);
  const domain = plotDomain(data, kind);
  const count = data.labels.length;
  const seriesCount = data.series.length;

  const band = area.width / Math.max(1, count);
  const groupWidth = band * 0.72;
  const barWidth = groupWidth / Math.max(1, seriesCount);

  const seriesModels: PlotSeriesModel[] = data.series.map((series, seriesIndex) => {
    const segments: PlotPoint[][] = [];
    const points: PlotPoint[] = [];
    let current: PlotPoint[] = [];

    for (let i = 0; i < series.values.length; i += 1) {
      const value = series.values[i] ?? null;
      if (value === null) {
        if (current.length > 0) segments.push(current);
        current = [];
        continue;
      }
      const point: PlotPoint = {
        i,
        value,
        x: xForLine(i, count, area),
        y: yForValue(value, domain, area),
      };
      current.push(point);
      points.push(point);
    }
    if (current.length > 0) segments.push(current);

    const bars: PlotBar[] = [];
    if (kind === 'bar') {
      const zeroY = yForValue(0, domain, area);
      for (let i = 0; i < series.values.length; i += 1) {
        const value = series.values[i] ?? null;
        if (value === null) continue;
        const groupStart = area.left + i * band + (band - groupWidth) / 2;
        const x = groupStart + seriesIndex * barWidth;
        const valueY = yForValue(value, domain, area);
        bars.push({
          i,
          value,
          x,
          y: Math.min(valueY, zeroY),
          w: Math.max(1, barWidth - 1),
          h: Math.abs(valueY - zeroY),
        });
      }
    }

    return {
      name: series.name,
      colorIndex: seriesIndex % 6,
      segments,
      points,
      bars,
    };
  });

  return {
    kind,
    width,
    height,
    area,
    labels: data.labels,
    series: seriesModels,
    domain,
    barWidth,
  };
}
