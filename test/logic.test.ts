import { describe, expect, test } from 'bun:test';

import {
  buildDiagramModel,
  validateDiagramSpec,
  type DiagramSpec,
} from '../lib/diagram-model';
import {
  buildPlotModel,
  validatePlotData,
  type PlotData,
} from '../lib/plot-model';
import {
  compoundBalances,
  cosineForAngle,
  spiroPeriod,
  spiroPoint,
  spiroPoints,
} from '../lib/sim-model';

const labels = ['Mon', 'Tue', 'Wed', 'Thu'];

describe('Plot geometry', () => {
  test('one series and three series both draw, with narrower bars when grouped', () => {
    const one: PlotData = {
      labels,
      series: [{ name: 'Requests', values: [2, 4, 3, 6] }],
    };
    const three: PlotData = {
      labels,
      series: [
        { name: 'A', values: [2, 4, 3, 6] },
        { name: 'B', values: [1, 3, 5, 2] },
        { name: 'C', values: [4, 1, 2, 3] },
      ],
    };

    const oneLine = buildPlotModel(one, 'line', 600, 180);
    const threeLine = buildPlotModel(three, 'line', 600, 180);
    expect(oneLine.series).toHaveLength(1);
    expect(threeLine.series).toHaveLength(3);
    expect(threeLine.series.map((series) => series.colorIndex)).toEqual([0, 1, 2]);

    const oneBar = buildPlotModel(one, 'bar', 600, 180);
    const threeBar = buildPlotModel(three, 'bar', 600, 180);
    expect(oneBar.series[0]?.bars).toHaveLength(4);
    expect(threeBar.series[0]?.bars).toHaveLength(4);
    expect(threeBar.barWidth).toBeLessThan(oneBar.barWidth);

    const xs = threeBar.series.map((series) => series.bars.map((bar) => bar.x));
    expect(xs[0]?.[0]).toBeLessThan(xs[1]?.[0] ?? 0);
    expect(xs[1]?.[0]).toBeLessThan(xs[2]?.[0] ?? 0);
  });

  test('null values break lines and omit bars', () => {
    const data: PlotData = {
      labels: ['a', 'b', 'c', 'd', 'e'],
      series: [{ name: 'Sparse', values: [1, null, 3, null, 5] }],
    };
    const line = buildPlotModel(data, 'line', 600, 180);
    expect(line.series[0]?.segments.map((segment) => segment.map((point) => point.value)))
      .toEqual([[1], [3], [5]]);

    const bars = buildPlotModel(data, 'bar', 600, 180);
    expect(bars.series[0]?.bars.map((bar) => bar.value)).toEqual([1, 3, 5]);
  });

  test('forty labels stay in order and inside the plot area', () => {
    const manyLabels = Array.from({ length: 40 }, (_, index) => `L${index + 1}`);
    const values = Array.from({ length: 40 }, (_, index) => index);
    const model = buildPlotModel(
      { labels: manyLabels, series: [{ name: 'Count', values }] },
      'line',
      600,
      180,
    );

    expect(model.labels).toHaveLength(40);
    const points = model.series[0]?.points ?? [];
    expect(points).toHaveLength(40);
    for (const [index, point] of points.entries()) {
      if (index > 0) expect(point.x).toBeGreaterThan(points[index - 1]?.x ?? 0);
      expect(point.x).toBeGreaterThanOrEqual(model.area.left);
      expect(point.x).toBeLessThanOrEqual(model.area.left + model.area.width);
      expect(point.y).toBeGreaterThanOrEqual(model.area.top);
      expect(point.y).toBeLessThanOrEqual(model.area.top + model.area.height);
    }

    const validation = validatePlotData({ labels: manyLabels, series: [{ name: 'Count', values }] });
    expect(validation.ok).toBe(true);
  });

  test('more than six series or forty labels is trimmed with a note', () => {
    const parsed = validatePlotData({
      labels: Array.from({ length: 41 }, (_, index) => String(index)),
      series: Array.from({ length: 8 }, (_, index) => ({
        name: `S${index}`,
        values: Array.from({ length: 41 }, () => index),
      })),
    });
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.data.series).toHaveLength(6);
    expect(parsed.data.labels).toHaveLength(40);
    expect(parsed.notes.length).toBe(2);
  });
});

describe('Diagram geometry', () => {
  const spec: DiagramSpec = {
    direction: 'row',
    nodes: [
      { id: 'chat', label: 'Chat', sub: '', shape: 'rounded', kind: 'neutral', emphasized: false },
      { id: 'host', label: 'Host', sub: '', shape: 'rounded', kind: 'neutral', emphasized: false },
      { id: 'sdk', label: 'SDK', sub: '', shape: 'rounded', kind: 'neutral', emphasized: false },
      { id: 'svc', label: 'Service', sub: '', shape: 'rounded', kind: 'neutral', emphasized: false },
      { id: 'disk', label: 'Disk', sub: '', shape: 'rounded', kind: 'neutral', emphasized: false },
    ],
    edges: [],
  };

  test('five nodes sit in a non-overlapping row with four default arrows', () => {
    const model = buildDiagramModel(spec, 600);
    expect(model.boxes).toHaveLength(5);
    expect(model.arrows).toHaveLength(4);
    expect(model.warnings).toEqual([]);

    for (let index = 0; index < model.boxes.length; index += 1) {
      const box = model.boxes[index];
      const next = model.boxes[index + 1];
      if (!box) continue;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.w).toBeLessThanOrEqual(600.001);
      if (next) expect(box.x + box.w).toBeLessThanOrEqual(next.x + 0.001);
    }

    const validated = validateDiagramSpec(spec);
    expect(validated.ok).toBe(true);
  });

  test('an edge with an unknown node id becomes a warning and is not drawn', () => {
    const model = buildDiagramModel({
      ...spec,
      edges: [{ from: 'chat', to: 'missing-node', label: 'lost', muted: false }],
    }, 600);
    expect(model.warnings).toHaveLength(1);
    expect(model.warnings[0]).toContain('missing-node');
    expect(model.arrows).toHaveLength(0);
  });

  test('column direction stacks the boxes', () => {
    const model = buildDiagramModel({ ...spec, direction: 'column' }, 360);
    expect(model.boxes).toHaveLength(5);
    for (let index = 1; index < model.boxes.length; index += 1) {
      const previous = model.boxes[index - 1];
      const current = model.boxes[index];
      if (!previous || !current) continue;
      expect(current.y).toBeGreaterThan(previous.y);
    }
    expect(model.arrows).toHaveLength(4);
  });
});

describe('Simulation math', () => {
  test('cosine at 0, 90 and 180 degrees is 1, 0 and -1', () => {
    expect(Math.abs(cosineForAngle(0) - 1)).toBeLessThan(1e-9);
    expect(Math.abs(cosineForAngle(90) - 0)).toBeLessThan(1e-9);
    expect(Math.abs(cosineForAngle(180) - -1)).toBeLessThan(1e-9);
  });

  test('spirograph points are finite across the slider ranges', () => {
    const rings = [10, 36, 60, 93, 120];
    const rollings = [5, 36, 60];
    const pens = [0, 45, 88, 90];

    for (const ring of rings) {
      for (const rolling of rollings) {
        const period = spiroPeriod(ring, rolling);
        expect(Number.isFinite(period)).toBe(true);
        expect(period).toBeGreaterThan(0);

        for (const pen of pens) {
          for (let step = 0; step <= 24; step += 1) {
            const point = spiroPoint((period * step) / 24, ring, rolling, pen);
            expect(Number.isFinite(point.x)).toBe(true);
            expect(Number.isFinite(point.y)).toBe(true);
          }
          const points = spiroPoints(period, ring, rolling, pen, 200);
          expect(points).toHaveLength(201);
          expect(points.every((point) => Number.isFinite(point.x) && Number.isFinite(point.y))).toBe(true);
        }
      }
    }
  });

  test('compound interest at a 0% rate stays flat', () => {
    const balances = compoundBalances(1000, 0, 10);
    expect(balances).toHaveLength(11);
    expect(balances.every((balance) => Math.abs(balance - 1000) < 1e-9)).toBe(true);
  });

  test('compound interest compounds once a year', () => {
    const balances = compoundBalances(1000, 10, 2);
    expect(balances).toHaveLength(3);
    expect(balances[0]).toBeCloseTo(1000, 9);
    expect(balances[1]).toBeCloseTo(1100, 9);
    expect(balances[2]).toBeCloseTo(1210, 9);
  });
});

describe('Diagram styling fields', () => {
  const styled = {
    direction: 'row',
    nodes: [
      { id: 'a', label: 'Focus', sub: 'the mechanism' },
      { id: 'b', label: 'Outcome', sub: 'what you get', kind: 'success' },
      { id: 'c', label: 'Sparkle', kind: 'sparkle' },
    ],
    edges: [{ from: 'a', to: 'b', muted: true }],
  } as unknown as Parameters<typeof validateDiagramSpec>[0];

  test('sub and kind reach the boxes, an unknown kind falls back with a note', () => {
    const validated = validateDiagramSpec(styled);
    if (!validated.ok) throw new Error(`expected ok, got ${validated.message}`);
    expect(validated.spec.nodes[0]?.sub).toBe('the mechanism');
    expect(validated.spec.nodes[1]?.kind).toBe('success');
    expect(validated.spec.nodes[2]?.kind).toBe('neutral');
    expect(validated.notes.some((note) => note.includes('sparkle'))).toBe(true);

    const model = buildDiagramModel(validated.spec, 500);
    expect(model.boxes[0]?.h).toBe(58);
    expect(model.boxes[2]?.h).toBe(42);
    expect(model.arrows[0]?.muted).toBe(true);
  });
});
