import { describe, expect, test } from 'bun:test';

import {
  buildDiagramModel,
  estimateMeasure,
  validateDiagramSpec,
  wrapText,
  type DiagramBox,
  type DiagramNode,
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

describe('Diagram text', () => {
  test('a line that fits is left alone, and one that does not breaks on spaces', () => {
    expect(wrapText('Chat', 80, estimateMeasure, 'label')).toEqual(['Chat']);
    expect(wrapText('allowlist, docs, gates', 76, estimateMeasure, 'sub')).toEqual(['allowlist,', 'docs, gates']);
  });

  test('a long word breaks after a hyphen, and never in the middle when the line is wide enough', () => {
    expect(wrapText('write-through', 60, estimateMeasure, 'sub')).toEqual(['write-', 'through']);
    expect(wrapText('write-through', 120, estimateMeasure, 'sub')).toEqual(['write-through']);
  });

  test('text that cannot fit in two lines is cut with an ellipsis on the last line', () => {
    const lines = wrapText('one two three four five six seven eight', 60, estimateMeasure, 'sub');
    expect(lines).toHaveLength(2);
    expect(lines[1]?.endsWith('…')).toBe(true);
    for (const line of lines) expect(estimateMeasure(line, 'sub')).toBeLessThanOrEqual(60.001);
  });

  test('text with no spaces at all still fills two lines instead of overflowing', () => {
    const lines = wrapText('x'.repeat(40), 60, estimateMeasure, 'label');
    expect(lines).toHaveLength(2);
    expect(lines.join('')).toContain('…');
    for (const line of lines) expect(estimateMeasure(line, 'label')).toBeLessThanOrEqual(60.001);
  });
});

describe('Diagram geometry', () => {
  const node = (id: string, label: string, sub = ''): DiagramNode => ({ id, label, sub, shape: 'rounded', kind: 'neutral', emphasized: false });
  const chain = (labels: string[]): DiagramSpec => ({
    direction: 'row',
    nodes: labels.map((label) => node(label.toLowerCase(), label)),
    edges: [],
  });
  const gates = (): DiagramSpec => ({
    direction: 'row',
    nodes: [
      { ...node('task', 'Task + pack', 'allowlist, docs, gates') },
      { ...node('plan', 'PLAN', 'no tools, one call'), kind: 'transform' },
      { ...node('edit', 'EDIT', 'read, grep, edit only'), kind: 'transform' },
      { ...node('check', 'CHECK', 'plugin runs the gates'), kind: 'transform', emphasized: true },
      { ...node('review', 'REVIEW', 'second model, fixed lib, not the agent'), kind: 'alt' },
      { ...node('report', 'REPORT', 'handoff + commit'), kind: 'success' },
    ],
    edges: [
      { from: 'task', to: 'plan', label: '', muted: false },
      { from: 'plan', to: 'edit', label: '', muted: false },
      { from: 'edit', to: 'check', label: 'defects', muted: false },
      { from: 'check', to: 'edit', label: 'gate failed', muted: true },
      { from: 'check', to: 'review', label: '', muted: false },
      { from: 'review', to: 'report', label: 'clean', muted: false },
    ],
  });
  const story = (): DiagramSpec => ({
    direction: 'row',
    nodes: [
      node('agent', 'Agent writes block', 'valid intent'),
      { ...node('paren', 'One ) missing', 'the cascade begins'), kind: 'danger' },
      { ...node('fix', 'closeDanglingCalls', 'PR #7971'), kind: 'transform', emphasized: true },
      { ...node('hint', 'Hint card', 'one clear error'), kind: 'success' },
    ],
    edges: [
      { from: 'agent', to: 'paren', label: 'one char off', muted: true },
      { from: 'paren', to: 'fix', label: 'diagnosed', muted: false },
      { from: 'fix', to: 'hint', label: 'ships', muted: false },
    ],
  });
  const build = (spec: DiagramSpec, width: number) => buildDiagramModel(spec, width, { measure: estimateMeasure });

  /** A point on the border of a box, within a pixel or so. */
  const onBorder = (box: DiagramBox, x: number, y: number): boolean => {
    const insideX = x >= box.x - 1.01 && x <= box.x + box.w + 1.01;
    const insideY = y >= box.y - 1.01 && y <= box.y + box.h + 1.01;
    return (insideY && (Math.abs(x - box.x) <= 1.01 || Math.abs(x - box.x - box.w) <= 1.01))
      || (insideX && (Math.abs(y - box.y) <= 1.01 || Math.abs(y - box.y - box.h) <= 1.01));
  };
  const startOf = (d: string): [number, number] => {
    const match = /^M(-?[\d.]+) (-?[\d.]+)/.exec(d);
    if (!match) throw new Error(`a path does not start with a move: ${d}`);
    return [Number(match[1]), Number(match[2])];
  };
  const overlaps = (a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }): boolean =>
    a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

  test('five short boxes share one row with four default arrows', () => {
    const model = build(chain(['Chat', 'Host', 'SDK', 'Service', 'Disk']), 636);
    expect(model.boxes).toHaveLength(5);
    expect(model.arrows).toHaveLength(4);
    expect(model.warnings).toEqual([]);
    expect(new Set(model.boxes.map((box) => box.row)).size).toBe(1);
    for (const [index, box] of model.boxes.entries()) {
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.w).toBeLessThanOrEqual(636.001);
      const next = model.boxes[index + 1];
      if (next) expect(box.x + box.w).toBeLessThanOrEqual(next.x + 0.001);
    }
    expect(model.arrows.every((arrow) => arrow.shape === 'straight')).toBe(true);
  });

  test('an edge with an unknown node id becomes a warning and is not drawn', () => {
    const model = build({ ...chain(['a', 'b', 'c']), edges: [{ from: 'a', to: 'missing-node', label: 'lost', muted: false }] }, 600);
    expect(model.warnings).toHaveLength(1);
    expect(model.warnings[0]).toContain('missing-node');
    expect(model.arrows).toHaveLength(0);
  });

  test('column direction stacks the boxes and gives them one width', () => {
    const model = build({ ...gates(), direction: 'column' }, 360);
    expect(model.boxes).toHaveLength(6);
    for (let index = 1; index < model.boxes.length; index += 1) {
      expect(model.boxes[index]!.y).toBeGreaterThan(model.boxes[index - 1]!.y);
    }
    expect(new Set(model.boxes.map((box) => box.w)).size).toBe(1);
    expect(model.arrows).toHaveLength(6);
    expect(model.arrows.filter((arrow) => arrow.shape === 'straight')).toHaveLength(5);
    // The loop back to the box above goes around the left side instead of lying on the upright arrow.
    expect(model.arrows.find((arrow) => arrow.label === 'gate failed')?.shape).toBe('side-left');
  });

  test('a row break keeps two boxes that point at each other on one row', () => {
    for (const width of [636, 312]) {
      const model = build(gates(), width);
      const edit = model.boxes.find((box) => box.id === 'edit')!;
      const check = model.boxes.find((box) => box.id === 'check')!;
      expect(check.row).toBe(edit.row);
      expect(model.arrows.find((arrow) => arrow.label === 'defects')?.shape).toBe('straight');
      expect(model.arrows.find((arrow) => arrow.label === 'gate failed')?.shape).toBe('under');
    }
  });

  test('no line of text is wider than its box, and none is cut when the rows can give it room', () => {
    for (const [spec, width] of [[gates(), 636], [gates(), 312], [story(), 636], [story(), 312]] as const) {
      const model = build(spec, width);
      const cut = model.texts.filter((text) => text.text.endsWith('…'));
      expect(cut.map((text) => text.text)).toEqual([]);
      for (const text of model.texts) {
        const box = model.boxes.find((candidate) => Math.abs(candidate.x + candidate.w / 2 - text.x) < 0.01)!;
        expect(estimateMeasure(text.text, text.style)).toBeLessThanOrEqual(box.w - 28 + 0.6);
      }
    }
  });

  test('a word of a label is never cut in two', () => {
    const model = build(story(), 636);
    const fix = model.boxes.find((box) => box.id === 'fix')!;
    expect(fix.lines).toEqual(['closeDanglingCalls']);
  });

  test('every arrow leaves its box and lands on the border of its target', () => {
    for (const [spec, width] of [[gates(), 636], [gates(), 312], [gates(), 240], [{ ...gates(), direction: 'column' }, 360]] as const) {
      const model = build(spec, width);
      for (const arrow of model.arrows) {
        const source = model.boxes.find((box) => box.id === arrow.from)!;
        const target = model.boxes.find((box) => box.id === arrow.to)!;
        const [sx, sy] = startOf(arrow.d);
        expect(onBorder(source, sx, sy)).toBe(true);
        expect(onBorder(target, arrow.tipX, arrow.tipY)).toBe(true);
        expect(arrow.d.startsWith('NaN')).toBe(false);
      }
    }
  });

  test('no arrow label sits on a box', () => {
    for (const [spec, width] of [[gates(), 636], [gates(), 312], [story(), 636]] as const) {
      const model = build(spec, width);
      for (const arrow of model.arrows) {
        for (const label of arrow.labels) {
          if (label.rotate) continue;
          const w = estimateMeasure(label.text, 'edge');
          const x = label.anchor === 'middle' ? label.x - w / 2 : label.anchor === 'end' ? label.x - w : label.x;
          const box = { x, y: label.y - 8, w, h: 10.5 };
          for (const node of model.boxes) {
            expect(overlaps(box, { x: node.x + 0.5, y: node.y + 0.5, w: node.w - 1, h: node.h - 1 })).toBe(false);
          }
          expect(x).toBeGreaterThanOrEqual(-0.01);
          expect(x + w).toBeLessThanOrEqual(model.width + 0.01);
        }
      }
    }
  });

  test('boxes and their text stay inside the diagram', () => {
    for (const width of [636, 312, 240]) {
      const model = build(gates(), width);
      for (const box of model.boxes) {
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.w).toBeLessThanOrEqual(model.width + 0.001);
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.y + box.h).toBeLessThanOrEqual(model.height + 0.001);
      }
      expect(model.height).toBeGreaterThan(0);
    }
  });

  test('an arrow that skips a box arcs over the row, and one that goes back arcs under it', () => {
    const model = build({
      direction: 'row',
      nodes: [node('a', 'Start'), node('b', 'Cache'), node('c', 'Fetch'), node('d', 'Store'), node('e', 'Reply')],
      edges: [
        { from: 'a', to: 'b', label: '', muted: false },
        { from: 'b', to: 'e', label: 'hit', muted: false },
        { from: 'a', to: 'c', label: 'bypass', muted: true },
        { from: 'd', to: 'b', label: 'invalidate', muted: true },
      ],
    }, 636);
    const shape = (label: string) => model.arrows.find((arrow) => arrow.label === label)?.shape;
    expect(shape('hit')).toBe('over');
    expect(shape('bypass')).toBe('over');
    expect(shape('invalidate')).toBe('under');
    // The longer arc swings higher than the shorter one it overlaps.
    const rise = (label: string) => model.arrows.find((arrow) => arrow.label === label)!.labels[0]!.y;
    expect(rise('hit')).toBeLessThan(rise('bypass'));
  });

  test('a loop across more than one row runs down the margin instead of through a box', () => {
    const nodes = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((id) => node(id, `Step ${id}`));
    const model = build({ direction: 'row', nodes, edges: [{ from: 'h', to: 'a', label: 'next task', muted: true }] }, 312);
    const loop = model.arrows[0]!;
    expect(loop.shape).toBe('bus-left');
    expect(loop.labels[0]?.rotate).toBe(-90);
    // The upright stretch of the bus is left of every box.
    const x = loop.labels[0]!.x;
    for (const box of model.boxes) expect(x).toBeLessThan(box.x);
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
      { id: 'c', label: 'Plain' },
    ],
    edges: [{ from: 'a', to: 'b', muted: true }, { from: 'b', to: 'c' }],
  };

  test('sub and kind reach the boxes, an unknown kind falls back with a note', () => {
    const validated = validateDiagramSpec({ ...styled, nodes: [...styled.nodes, { id: 'd', label: 'Sparkle', kind: 'sparkle' }] });
    if (!validated.ok) throw new Error(`expected ok, got ${validated.message}`);
    expect(validated.spec.nodes[0]?.sub).toBe('the mechanism');
    expect(validated.spec.nodes[1]?.kind).toBe('success');
    expect(validated.spec.nodes[3]?.kind).toBe('neutral');
    expect(validated.notes.some((note) => note.includes('sparkle'))).toBe(true);

    const model = buildDiagramModel(validated.spec, 500, { measure: estimateMeasure });
    expect(model.boxes[0]?.subLines.join(' ')).toBe('the mechanism');
    expect(model.boxes[2]?.subLines).toEqual([]);
    expect(model.arrows[0]?.muted).toBe(true);
    expect(model.arrows[1]?.muted).toBe(false);
  });
});
