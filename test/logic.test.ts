import { describe, expect, test } from 'bun:test';

import {
  buildDiagramModel,
  estimateMeasure,
  validateDiagramSpec,
  wrapText,
  type DiagramArrow,
  type DiagramBox,
  type DiagramModel,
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

  // ---- Arrows through the space between two rows ----------------------------------------------
  type Seg = { x: number; y1: number; y2: number } | { y: number; x1: number; x2: number };
  const centre = (model: DiagramModel, id: string): DiagramBox => model.boxes.find((box) => box.id === id)!;
  const isRail = (arrow: DiagramArrow): boolean => arrow.shape.startsWith('elbow') || arrow.shape.startsWith('jump');
  const laneOf = (arrow: DiagramArrow, model: DiagramModel): number => (arrow.shape.endsWith('down') ? centre(model, arrow.from).row : centre(model, arrow.to).row);
  /** The straight stretches of an arrow that changes rows by one, before its corners are rounded. */
  const railSegments = (arrow: DiagramArrow): Seg[] => {
    const [sx, sy] = startOf(arrow.d);
    const y = arrow.runY!;
    return ([
      { x: sx, y1: Math.min(sy, y), y2: Math.max(sy, y) },
      { y, x1: Math.min(sx, arrow.tipX), x2: Math.max(sx, arrow.tipX) },
      { x: arrow.tipX, y1: Math.min(y, arrow.tipY), y2: Math.max(y, arrow.tipY) },
    ] as Seg[]).filter((seg) => ('x' in seg ? seg.y2 - seg.y1 > 0.01 : seg.x2 - seg.x1 > 0.01));
  };
  /**
   * The straight stretches of a path with rounded corners. A rounded corner names its true corner, and the pieces
   * collinear with their neighbours are dropped, so the result is the path as it would be with square corners.
   */
  const outline = (d: string): Seg[] => {
    const points: Array<[number, number]> = [];
    for (const match of d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)|Q(-?[\d.]+) (-?[\d.]+) (-?[\d.]+) (-?[\d.]+)/g)) {
      if (match[3] !== undefined) points.push([Number(match[3]), Number(match[4])], [Number(match[5]), Number(match[6])]);
      else points.push([Number(match[1]), Number(match[2])]);
    }
    // Keep a point only where the path turns.
    const corners = points.filter(([x, y], at) => {
      const [px, py] = points[at - 1] ?? [x, y];
      const [nx, ny] = points[at + 1] ?? [x, y];
      return (x - px !== 0 || nx - x !== 0) && (y - py !== 0 || ny - y !== 0);
    });
    return corners.slice(1).flatMap(([x, y], at) => {
      const [px, py] = corners[at]!;
      return Math.abs(x - px) > 0.01 ? [{ y, x1: Math.min(px, x), x2: Math.max(px, x) } as Seg] : [{ x, y1: Math.min(py, y), y2: Math.max(py, y) } as Seg];
    });
  };
  /** Whether two upright and horizontal stretches cross each other properly. Ends that only touch do not count. */
  const crosses = (a: Seg, b: Seg): boolean => {
    const vertical = ('x' in a ? a : b) as { x: number; y1: number; y2: number };
    const horizontal = ('y' in a ? a : b) as { y: number; x1: number; x2: number };
    return vertical.x > horizontal.x1 + 0.51 && vertical.x < horizontal.x2 - 0.51 && horizontal.y > vertical.y1 + 0.51 && horizontal.y < vertical.y2 - 0.51;
  };
  /** Whether a stretch runs through a box. It does when it crosses one of the two sides that face it. */
  /** Whether two stretches lie on top of each other for more than a point. */
  const liesOn = (a: Seg, b: Seg): boolean => {
    if ('x' in a && 'x' in b) return Math.abs(a.x - b.x) < 0.5 && Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1) > 0.5;
    if ('y' in a && 'y' in b) return Math.abs(a.y - b.y) < 0.5 && Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1) > 0.5;
    return false;
  };
  const throughBox = (seg: Seg, box: DiagramBox): boolean => {
    const sides: Seg[] = 'x' in seg
      ? [{ x: box.x, y1: box.y, y2: box.y + box.h }, { x: box.x + box.w, y1: box.y, y2: box.y + box.h }]
      : [{ y: box.y, x1: box.x, x2: box.x + box.w }, { y: box.y + box.h, x1: box.x, x2: box.x + box.w }];
    return sides.some((side) => crosses(seg, side));
  };
  const arrowByLabel = (model: DiagramModel, label: string): DiagramArrow => model.arrows.find((arrow) => arrow.label === label)!;
  const byId = (model: DiagramModel, from: string, to: string): DiagramArrow => model.arrows.find((arrow) => arrow.from === from && arrow.to === to)!;
  /** Eight steps on two or more rows, with a loop back one step and a loop back to the start. */
  const flow = (): DiagramSpec => ({
    direction: 'row',
    nodes: ['Brief', 'Plan', 'Read', 'Edit', 'Test', 'Fix', 'Review', 'Ship'].map((label, at) => node(`n${at}`, label, ['what is asked', 'steps and files', 'grep and open', 'apply the change', 'run the suite', 'repair what failed', 'a second pass', 'commit and hand off'][at]!)),
    edges: [
      { from: 'n0', to: 'n1', label: '', muted: false }, { from: 'n1', to: 'n2', label: '', muted: false }, { from: 'n2', to: 'n3', label: '', muted: false },
      { from: 'n3', to: 'n4', label: '', muted: false }, { from: 'n4', to: 'n5', label: 'fails', muted: false },
      { from: 'n5', to: 'n3', label: 'again', muted: true }, { from: 'n4', to: 'n6', label: 'passes', muted: false },
      { from: 'n6', to: 'n7', label: '', muted: false }, { from: 'n7', to: 'n0', label: 'next task', muted: true },
    ],
  });
  /** Six steps in two rows of three, with two arrows that run the same way through the gap and never need to cross. */
  const ladder = (labelled: boolean): DiagramSpec => ({
    direction: 'row',
    nodes: ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => node(id, `Step ${id}`)),
    edges: [
      { from: 'a', to: 'b', label: '', muted: false }, { from: 'b', to: 'c', label: '', muted: false },
      { from: 'd', to: 'e', label: '', muted: false }, { from: 'e', to: 'f', label: '', muted: false },
      { from: 'a', to: 'e', label: labelled ? 'one' : '', muted: false }, { from: 'b', to: 'f', label: labelled ? 'two' : '', muted: false },
    ],
  });
  /** Six steps in two rows of three with four arrows through the one gap. */
  const grid = (labelled: boolean): DiagramSpec => ({
    direction: 'row',
    nodes: ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => node(id, `Step ${id}`)),
    edges: [
      { from: 'a', to: 'b', label: '', muted: false }, { from: 'b', to: 'c', label: '', muted: false },
      { from: 'd', to: 'e', label: '', muted: false }, { from: 'e', to: 'f', label: '', muted: false },
      { from: 'c', to: 'd', label: '', muted: false }, { from: 'a', to: 'e', label: labelled ? 'wide' : '', muted: false },
      { from: 'd', to: 'b', label: labelled ? 'back a' : '', muted: true }, { from: 'e', to: 'c', label: labelled ? 'back b' : '', muted: true },
    ],
  });
  /** Eight steps in two rows of four. "one" and "two" run the same way through the gap and never need to cross. */
  const stairs = (): DiagramSpec => ({
    direction: 'row',
    nodes: '01234567'.split('').map((digit) => node(`n${digit}`, `Step ${digit}`)),
    edges: [
      ...'0123456'.split('').map((digit) => ({ from: `n${digit}`, to: `n${parseInt(digit, 10) + 1}`, label: '', muted: false })),
      { from: 'n0', to: 'n6', label: 'one', muted: false }, { from: 'n1', to: 'n7', label: 'two', muted: false },
    ],
  });
  const manyRails = (): DiagramSpec => ({
    direction: 'row',
    nodes: ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => node(id, `Step ${id}`)),
    edges: [
      { from: 'a', to: 'b', label: '', muted: false }, { from: 'b', to: 'c', label: '', muted: false },
      { from: 'a', to: 'd', label: 'skip', muted: true }, { from: 'b', to: 'e', label: 'also', muted: false },
      { from: 'c', to: 'f', label: '', muted: false }, { from: 'e', to: 'c', label: 'back', muted: true },
      { from: 'f', to: 'a', label: 'again', muted: true },
    ],
  });

  test('a loop back to the first box goes around the outside: no box in the way, and it crosses no other arrow', () => {
    for (const width of [636, 312]) {
      const model = build(flow(), width);
      const loop = arrowByLabel(model, 'next task');
      expect(loop.shape).toBe('rim-right');
      const segments = outline(loop.d);
      for (const seg of segments) for (const box of model.boxes) expect(throughBox(seg, box)).toBe(false);
      for (const other of model.arrows.filter((arrow) => arrow !== loop && arrow.shape !== 'over' && arrow.shape !== 'under')) {
        const otherSegments = isRail(other) ? railSegments(other) : outline(other.d);
        for (const seg of segments) for (const that of otherSegments) expect(crosses(seg, that)).toBe(false);
      }
      // Its label sits above the top stretch and reads sideways nowhere.
      expect(loop.labels[0]?.rotate).toBeUndefined();
      expect(loop.labels[0]?.y).toBeLessThan(Math.min(...model.boxes.map((box) => box.y)));
    }
  });

  test('a loop back to a box in the middle of a row still runs down the left margin', () => {
    const spec = flow();
    spec.edges[8] = { from: 'n7', to: 'n1', label: 'next task', muted: true };
    const model = build(spec, 312);
    const loop = model.arrows.find((arrow) => arrow.label === 'next task')!;
    expect(loop.shape).toBe('bus-left');
    expect(loop.labels[0]?.rotate).toBe(-90);
    const x = loop.labels[0]!.x;
    for (const box of model.boxes) expect(x).toBeLessThan(box.x);
  });

  /** The smallest distance between two tracks of one gap, over every gap with two or more tracks. */
  const tightestTrack = (model: DiagramModel): { lane: number; gap: number; count: number } | null => {
    let worst: { lane: number; gap: number; count: number } | null = null;
    const lanes = new Map<number, number[]>();
    for (const arrow of model.arrows.filter(isRail)) {
      if (arrow.runY === undefined) continue;
      lanes.set(laneOf(arrow, model), [...(lanes.get(laneOf(arrow, model)) ?? []), arrow.runY]);
    }
    for (const [lane, tracks] of lanes) {
      if (tracks.length < 2) continue;
      const sorted = [...tracks].sort((x, y) => x - y);
      for (const [at, track] of sorted.entries()) {
        if (at === 0) continue;
        const gap = track - sorted[at - 1]!;
        if (!worst || gap < worst.gap) worst = { lane, gap, count: tracks.length };
      }
    }
    return worst;
  };

  test('arrows that cross the same gap keep to their own tracks, and the gap grows only as much as it must', () => {
    for (const [spec, width] of [[flow(), 636], [flow(), 312], [manyRails(), 312], [gates(), 312], [ladder(true), 420], [grid(true), 420], [grid(false), 420]] as const) {
      const tight = tightestTrack(build(spec, width));
      if (tight) expect(tight.gap).toBeGreaterThanOrEqual(11);
    }
    // Four tracks with labels over them need the most room. The same four without a label fit closer together.
    const labelled = tightestTrack(build(grid(true), 420))!;
    expect(labelled.count).toBe(4);
    expect(labelled.gap).toBeGreaterThanOrEqual(20);
    const plain = tightestTrack(build(grid(false), 420))!;
    expect(plain.count).toBe(4);
    expect(plain.gap).toBeLessThan(labelled.gap);
  });

  test('two arrows in one gap cross at most once, and never when they can avoid it', () => {
    for (const [spec, width] of [[flow(), 636], [flow(), 312], [flow(), 240], [manyRails(), 636], [manyRails(), 312], [manyRails(), 240], [ladder(true), 420], [grid(true), 420], [grid(false), 420], [stairs(), 520], [gates(), 312], [gates(), 240]] as const) {
      const model = build(spec, width);
      const rails = model.arrows.filter(isRail).filter((arrow) => arrow.runY !== undefined);
      for (const [at, rail] of rails.entries()) {
        for (const other of rails.slice(at + 1)) {
          if (laneOf(rail, model) !== laneOf(other, model)) continue;
          // Where each meets the row above the gap and the row below it.
          const ends = (arrow: DiagramArrow): { top: number; bottom: number } => (arrow.shape.endsWith('down') ? { top: startOf(arrow.d)[0], bottom: arrow.tipX } : { top: arrow.tipX, bottom: startOf(arrow.d)[0] });
          const a = ends(rail);
          const b = ends(other);
          // They can only avoid each other if the same one is further left at both rows.
          const avoidable = (a.top - b.top) * (a.bottom - b.bottom) > 0.5 || Math.abs(a.top - b.top) < 0.5 || Math.abs(a.bottom - b.bottom) < 0.5;
          const pairs = railSegments(rail).flatMap((seg) => railSegments(other).map((that) => [seg, that] as const));
          const shared = pairs.filter(([seg, that]) => liesOn(seg, that)).length;
          const crossed = pairs.filter(([seg, that]) => crosses(seg, that)).length;
          // Two arrows may have to cross once. They never have to run on top of each other.
          expect(shared).toBe(0);
          if (avoidable) expect(crossed).toBe(0);
          else expect(crossed).toBeLessThanOrEqual(1);
        }
      }
    }
  });

  test('two arrows on the same side of a box stand apart instead of on one line', () => {
    const model = build(flow(), 636);
    // Edit sends an arrow down into the next row, and "again" comes back up into it.
    const out = byId(model, 'n3', 'n4');
    const back = byId(model, 'n5', 'n3');
    expect(isRail(out)).toBe(true);
    expect(isRail(back)).toBe(true);
    expect(Math.abs(startOf(out.d)[0] - back.tipX)).toBeGreaterThanOrEqual(12);
    // The one that leaves takes the side it runs to: Edit sends its arrow left, so it leaves left of the middle.
    const middle = centre(model, 'n3').x + centre(model, 'n3').w / 2;
    expect(startOf(out.d)[0]).toBeLessThan(middle);
    expect(back.tipX).toBeGreaterThan(middle);
  });

  test('a bus turns inside the gaps beside its two boxes, and its line stays clear of every box', () => {
    const spec = flow();
    spec.edges[8] = { from: 'n7', to: 'n1', label: 'next task', muted: true };
    for (const [diagram, width] of [[spec, 312], [spec, 240], [manyRails(), 312]] as const) {
      const model = build(diagram, width);
      for (const arrow of model.arrows.filter((candidate) => candidate.shape.startsWith('bus'))) {
        const segments = outline(arrow.d);
        for (const seg of segments) for (const box of model.boxes) expect(throughBox(seg, box)).toBe(false);
        const turns = segments.filter((seg): seg is { y: number; x1: number; x2: number } => 'y' in seg);
        expect(turns).toHaveLength(2);
        for (const turn of turns) {
          const inAGap = model.boxes.some((upper) => model.boxes.some((lower) => lower.row === upper.row + 1 && upper.y + upper.h < turn.y && turn.y < lower.y));
          expect(inAGap).toBe(true);
        }
      }
    }
  });

  test('two boxes almost one above the other get a plain straight arrow, not a stepped one', () => {
    const model = build(flow(), 312);
    const again = arrowByLabel(model, 'again');
    expect(again.d).toMatch(/^M[\d.-]+ [\d.-]+L[\d.-]+ [\d.-]+$/);
    expect(again.runY).toBeUndefined();
  });

  test('arrows that run the same way through a gap are ordered so they do not cross', () => {
    const model = build(stairs(), 520);
    // Three arrows cross the gap: the wrap, "one" a column to the left of "two" at both ends, and "two".
    expect(model.arrows.filter(isRail).filter((arrow) => arrow.runY !== undefined)).toHaveLength(3);
    // "two" starts right of "one" and ends right of it, so it can run beside it all the way.
    const one = arrowByLabel(model, 'one');
    const two = arrowByLabel(model, 'two');
    const leftOf = (first: DiagramArrow, second: DiagramArrow): boolean => startOf(second.d)[0] - startOf(first.d)[0] > 100 && second.tipX - first.tipX > 100;
    expect(leftOf(one, two)).toBe(true);
    // The one that starts further left runs below the other, or their uprights would meet.
    expect(one.runY!).toBeGreaterThan(two.runY!);
    expect(railSegments(one).flatMap((seg) => railSegments(two).map((that) => [seg, that] as const)).filter(([seg, that]) => crosses(seg, that) || liesOn(seg, that))).toHaveLength(0);
  });

  test('a label over a track has clear space: no other track runs through the text', () => {
    for (const [spec, width] of [[flow(), 636], [flow(), 312], [grid(true), 420], [ladder(true), 420], [stairs(), 520], [manyRails(), 312], [gates(), 312], [gates(), 240]] as const) {
      const model = build(spec, width);
      const rails = model.arrows.filter(isRail).filter((arrow) => arrow.runY !== undefined);
      for (const rail of rails) {
        const lane = laneOf(rail, model);
        const others = rails.filter((other) => other !== rail && laneOf(other, model) === lane);
        for (const label of rail.labels) {
          // The ink of a line of small text: from just above its letters to just below them, around the line's base.
          const top = label.y - 9;
          const bottom = label.y + 2.5;
          const x = label.anchor === 'middle' ? label.x - estimateMeasure(label.text, 'edge') / 2 : label.anchor === 'end' ? label.x - estimateMeasure(label.text, 'edge') : label.x;
          const width = estimateMeasure(label.text, 'edge');
          for (const y of others.map((other) => other.runY!)) expect(y < top - 1 || y > bottom + 1).toBe(true);
          for (const other of others) {
            // The uprights of another arrow in the same gap stay out of the text as well.
            for (const seg of railSegments(other)) {
              if ('x' in seg && seg.x > x - 2 && seg.x < x + width + 2) expect(seg.y2 < top - 1 || seg.y1 > bottom + 1).toBe(true);
            }
          }
        }
      }
    }
  });

  test('a plain arrow in a column stays in the middle of its boxes', () => {
    for (const width of [240, 300, 420]) {
      const model = build({ ...gates(), direction: 'column' }, width);
      for (const arrow of model.arrows.filter((candidate) => candidate.shape === 'straight' && candidate.runY === undefined)) {
        expect(Math.abs(startOf(arrow.d)[0] - (centre(model, arrow.from).x + centre(model, arrow.from).w / 2))).toBeLessThan(0.6);
        expect(Math.abs(arrow.tipX - (centre(model, arrow.to).x + centre(model, arrow.to).w / 2))).toBeLessThan(0.6);
      }
    }
  });

  test('two arrows that leave the same side of a box in different directions stand apart', () => {
    const model = build({ direction: 'row', nodes: ['a', 'b', 'c', 'd'].map((id) => node(id, `Step ${id}`)), edges: [{ from: 'a', to: 'b', label: '', muted: false }, { from: 'b', to: 'c', label: 'left', muted: false }, { from: 'b', to: 'd', label: 'right', muted: false }] }, 300);
    const left = arrowByLabel(model, 'left');
    const right = arrowByLabel(model, 'right');
    // "left" goes on to the next step, "right" skips one, and both leave the underside of Step b.
    expect(left.shape).toBe('elbow-down');
    expect(right.shape).toBe('jump-down');
    for (const arrow of [left, right]) {
      const [x, y] = startOf(arrow.d);
      expect(onBorder(centre(model, 'b'), x, y)).toBe(true);
      expect(y).toBeGreaterThan(centre(model, 'b').y);
    }
    expect(Math.abs(startOf(left.d)[0] - startOf(right.d)[0])).toBeGreaterThanOrEqual(12);
  });

  test('a column with only a backward arrow between two stacked boxes joins their two facing sides', () => {
    const model = build({ direction: 'column', nodes: [node('a', 'First'), node('b', 'Second')], edges: [{ from: 'b', to: 'a', label: 'back up', muted: false }] }, 360);
    const arrow = model.arrows[0]!;
    const [sx, sy] = startOf(arrow.d);
    expect(onBorder(centre(model, 'b'), sx, sy)).toBe(true);
    expect(onBorder(centre(model, 'a'), arrow.tipX, arrow.tipY)).toBe(true);
    // It leaves the lower box and enters the upper one.
    expect(sy).toBeGreaterThan(arrow.tipY);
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
