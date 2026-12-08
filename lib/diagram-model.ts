import { asObject, readString } from './util';

export const MAX_DIAGRAM_NODES = 8;

export type DiagramKind = 'neutral' | 'transform' | 'alt' | 'success' | 'warning' | 'danger';
const DIAGRAM_KINDS: readonly string[] = ['neutral', 'transform', 'alt', 'success', 'warning', 'danger'];

export interface DiagramNode {
  id: string;
  label: string;
  sub: string;
  shape: string;
  kind: DiagramKind;
  emphasized: boolean;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label: string;
  muted: boolean;
}

export interface DiagramSpec {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  direction: 'row' | 'column';
}

export type DiagramValidation =
  | { ok: true; spec: DiagramSpec; notes: string[] }
  | { ok: false; message: string };

/** One line of text, placed and ready to draw. */
export interface DiagramText {
  text: string;
  x: number;
  y: number;
  anchor: 'start' | 'middle' | 'end';
  style: TextStyle;
  /** Set on the label of the emphasized box, which draws a little heavier. */
  strong?: boolean;
  /** Degrees to turn the text around its anchor, for a label that runs along a line. */
  rotate?: number;
}

export interface DiagramBox {
  id: string;
  label: string;
  lines: string[];
  sub: string;
  subLines: string[];
  shape: string;
  kind: DiagramKind;
  emphasized: boolean;
  row: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * How an arrow travels. `over` and `under` arc above or below one row. An
 * elbow turns a corner from one row into the next at the row's end; a jump
 * does the same between two boxes further in. Each runs on its own track in
 * the space between the rows. A side arc swings around the outside of a
 * column, and a bus runs down the margin when boxes stand in the way of an arc.
 * A rim loop goes back to the first box the long way: up the margin, over the
 * top row, and down into the box.
 */
export type ArrowShape =
  | 'straight' | 'over' | 'under'
  | 'elbow-down' | 'elbow-up'
  | 'jump-down' | 'jump-up'
  | 'rim-right'
  | 'side-left' | 'side-right'
  | 'bus-left' | 'bus-right';

export interface DiagramArrow {
  from: string;
  to: string;
  label: string;
  muted: boolean;
  shape: ArrowShape;
  /** SVG path of the line. It stops short of the head. */
  d: string;
  tipX: number;
  tipY: number;
  /** Degrees. 0 points right, 90 points down. */
  tipAngle: number;
  /** The height of the straight middle stretch, for an arrow that runs through a lane or over the top row. */
  runY?: number;
  /** The arrow's label, one entry per line, placed and ready to draw. */
  labels: DiagramText[];
}

export interface DiagramModel {
  direction: 'row' | 'column';
  width: number;
  height: number;
  boxes: DiagramBox[];
  texts: DiagramText[];
  arrows: DiagramArrow[];
  warnings: string[];
}

export function validateDiagramSpec(value: unknown): DiagramValidation {
  const object = asObject(value);
  if (!object) return { ok: false, message: 'spec must be a JSON object with nodes and edges' };

  const nodesRaw = object.nodes;
  if (!Array.isArray(nodesRaw) || nodesRaw.length === 0) {
    return { ok: false, message: 'spec.nodes must be a non-empty array of {id,label,shape}' };
  }

  const notes: string[] = [];
  const seen = new Set<string>();
  const nodes: DiagramNode[] = [];

  for (const [index, item] of nodesRaw.entries()) {
    const node = asObject(item);
    if (!node) return { ok: false, message: `spec.nodes[${index}] must be an object` };
    const id = readString(node.id).trim();
    if (!id) return { ok: false, message: `spec.nodes[${index}] has no id` };
    if (seen.has(id)) {
      notes.push(`Duplicate node id "${id}" was ignored.`);
      continue;
    }
    seen.add(id);
    const kindRaw = readString(node.kind, '').trim().toLowerCase();
    if (kindRaw && !DIAGRAM_KINDS.includes(kindRaw)) {
      notes.push(`Node "${id}" has unknown kind "${kindRaw}"; drawn neutral.`);
    }
    nodes.push({
      id,
      label: readString(node.label, id) || id,
      sub: readString(node.sub).trim(),
      shape: readString(node.shape, 'rounded'),
      kind: DIAGRAM_KINDS.includes(kindRaw) ? (kindRaw as DiagramKind) : 'neutral',
      emphasized: node.emphasized === true,
    });
  }

  if (nodes.length > MAX_DIAGRAM_NODES) {
    nodes.length = MAX_DIAGRAM_NODES;
    notes.push(`Showing the first ${MAX_DIAGRAM_NODES} nodes.`);
  }

  const edgesRaw = object.edges;
  const edges: DiagramEdge[] = [];
  if (Array.isArray(edgesRaw)) {
    for (const [index, item] of edgesRaw.entries()) {
      const edge = asObject(item);
      if (!edge) {
        notes.push(`spec.edges[${index}] is not an object and was skipped.`);
        continue;
      }
      const from = readString(edge.from).trim();
      const to = readString(edge.to).trim();
      if (!from || !to) {
        notes.push(`spec.edges[${index}] needs both from and to.`);
        continue;
      }
      edges.push({ from, to, label: readString(edge.label).trim(), muted: edge.muted === true });
    }
  }

  return {
    ok: true,
    spec: { nodes, edges, direction: object.direction === 'column' ? 'column' : 'row' },
    notes,
  };
}

// ---- Text measurement and wrapping ---------------------------------------------------------

export type TextStyle = 'label' | 'sub' | 'edge';
export type Measure = (text: string, style: TextStyle) => number;

export const TEXT = {
  label: { size: 12.5, line: 16, weight: 600 },
  sub: { size: 11, line: 14, weight: 450 },
  edge: { size: 10.5, line: 13, weight: 500 },
} as const;

/** Widths per character in em, for a renderer with no canvas (tests, exports). */
const estimateEm = (char: string): number => {
  if (char === ' ') return 0.27;
  if ('iljtfrI.,:;\'|!`'.includes(char)) return 0.3;
  if ('mwMW@%'.includes(char)) return 0.88;
  if (/[A-Z0-9]/.test(char)) return 0.65;
  return 0.53;
};

export const estimateMeasure: Measure = (text, style) => {
  let em = 0;
  for (const char of text) em += estimateEm(char);
  return em * TEXT[style].size;
};

/**
 * Measures with the canvas when the page has one, which is every block; the
 * estimate otherwise. Results are cached because wrapping measures a lot.
 */
export function createMeasure(fontFamily?: string): Measure {
  let context: CanvasRenderingContext2D | null = null;
  try {
    const canvas = typeof document === 'undefined' ? null : document.createElement('canvas');
    context = canvas?.getContext?.('2d') ?? null;
  } catch {
    context = null;
  }
  if (!context || typeof context.measureText !== 'function') return estimateMeasure;
  const family = fontFamily && fontFamily.trim() ? fontFamily : 'sans-serif';
  const cache = new Map<string, number>();
  return (text, style) => {
    const key = `${style}\u0000${text}`;
    const hit = cache.get(key);
    if (hit !== undefined) return hit;
    context.font = `${TEXT[style].weight} ${TEXT[style].size}px ${family}`;
    const width = context.measureText(text).width;
    cache.set(key, width);
    return width;
  };
}

function fitLine(text: string, maxWidth: number, measure: Measure, style: TextStyle): string {
  if (measure(text, style) <= maxWidth) return text;
  let low = 0;
  let high = text.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (measure(`${text.slice(0, mid)}…`, style) <= maxWidth) low = mid;
    else high = mid - 1;
  }
  return low === 0 ? '…' : `${text.slice(0, low)}…`;
}

/**
 * Wraps text into at most `maxLines` lines of `maxWidth`, breaking on spaces
 * and choosing the break that leaves the lines most even. A line that cannot
 * fit ends with an ellipsis.
 */
export function wrapText(text: string, maxWidth: number, measure: Measure, style: TextStyle, maxLines = 2): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  // Half a pixel of slack: a box is sized from the same measurements, and rounding must not cut a word that just fit.
  const width = Math.max(12, maxWidth + 0.5);
  if (measure(clean, style) <= width) return [clean];

  // A word may break after a hyphen or a slash, and one longer than the line is cut into pieces that fit.
  // `glue` joins a piece to the one before it without a space.
  const atoms: Array<{ text: string; glue: boolean }> = [];
  const add = (text: string, glue: boolean): void => {
    atoms.push({ text, glue });
  };
  for (const word of clean.split(' ')) {
    const parts: string[] = [];
    let part = '';
    for (const char of word) {
      part += char;
      if (char === '-' || char === '/') {
        parts.push(part);
        part = '';
      }
    }
    parts.push(part);
    let first = true;
    for (const piece of parts) {
      if (!piece) continue;
      if (measure(piece, style) <= width) {
        add(piece, !first);
        first = false;
        continue;
      }
      let chunk = '';
      for (const char of piece) {
        if (chunk && measure(chunk + char, style) > width) {
          add(chunk, !first);
          first = false;
          chunk = char;
        } else {
          chunk += char;
        }
      }
      if (chunk) {
        add(chunk, !first);
        first = false;
      }
    }
  }

  const lineText = (from: number, to: number): string => {
    let line = '';
    for (let index = from; index < to; index += 1) {
      const atom = atoms[index];
      if (!atom) continue;
      line = line && !atom.glue ? `${line} ${atom.text}` : line + atom.text;
    }
    return line;
  };

  // Least raggedness: every way of splitting into `lines` lines is scored by the square of the space left on each line.
  const count = atoms.length;
  const lines = Math.max(1, maxLines);
  const best: number[][] = Array.from({ length: lines + 1 }, () => Array<number>(count + 1).fill(Number.POSITIVE_INFINITY));
  const from: number[][] = Array.from({ length: lines + 1 }, () => Array<number>(count + 1).fill(-1));
  best[0]![0] = 0;
  for (let line = 1; line <= lines; line += 1) {
    for (let end = 1; end <= count; end += 1) {
      for (let start = end - 1; start >= 0; start -= 1) {
        if (start > 0 && atoms[start]?.glue) continue;
        const lineWidth = measure(lineText(start, end), style);
        if (lineWidth > width && start < end - 1) break;
        if (lineWidth > width) continue;
        const previous = best[line - 1]?.[start];
        if (previous === undefined || !Number.isFinite(previous)) continue;
        const last = end === count;
        // A last line much shorter than the rest reads as a stray word, so it costs too.
        const slack = width - lineWidth;
        const cost = previous + (last ? (line > 1 && slack > width * 0.6 ? slack * slack * 0.5 : 0) : slack * slack);
        if (cost < (best[line]?.[end] ?? Number.POSITIVE_INFINITY)) {
          best[line]![end] = cost;
          from[line]![end] = start;
        }
      }
    }
  }

  const laid: string[] = [];
  if (Number.isFinite(best[lines]?.[count] ?? Number.POSITIVE_INFINITY)) {
    let end = count;
    for (let line = lines; line >= 1; line -= 1) {
      const start = from[line]?.[end] ?? 0;
      laid.unshift(lineText(start, end));
      end = start;
      if (end === 0) break;
    }
  } else {
    // No split fits: fill greedily, then cut the last line.
    let line = '';
    for (const atom of atoms) {
      const candidate = line ? (atom.glue ? line + atom.text : `${line} ${atom.text}`) : atom.text;
      if (line && measure(candidate, style) > width) {
        laid.push(line);
        line = atom.text;
      } else {
        line = candidate;
      }
      if (laid.length === lines) {
        laid[lines - 1] = fitLine(`${laid[lines - 1]} ${line}`, width, measure, style);
        return laid;
      }
    }
    if (line) laid.push(line);
    if (laid.length === lines) laid[lines - 1] = fitLine(laid[lines - 1] ?? '', width, measure, style);
  }
  return laid.filter((line) => line !== '');
}

// ---- Layout --------------------------------------------------------------------------------

const PAD_X = 14;
const PAD_Y = 10;
const EDGE_PAD = 4;
const SUB_GAP = 3;
export const HEAD = { length: 6, half: 3.4 };
const BOX = { min: 96, naturalMax: 184, columnMin: 200, columnMax: 320 };
const GAP = { base: 30, slack: 14, row: 46 };
// What a row break costs, so the break falls where the fewest arrows have to cross it.
// A cut label loses words, so it costs more than any extra row.
const BREAK = { row: 2.5, lone: 1.5, ragged: 0.6, wrapLabel: 0.5, wrapSub: 0.25, cut: 3, forward: 1, loop: 4, skip: 3, arc: 0.8 };
const ARC = { base: 13, step: 11, maxLevel: 3, labelMax: 110 };
const EDGE_LABEL = { max: 92, pad: 16 };
const ELBOW_RADIUS = 7;
/**
 * Room per track in a lane. A track with a label under it needs room for the line, the label and a little air
 * before the next track: about 14 to the label's base, 3 for a letter's tail, and 3 more.
 */
const TRACK_SPACE = { plain: 12, labelled: 20 };
/** How far apart two rails part when they meet the same side of one box. */
const JOIN_GAP = 14;
/** A rim loop runs this far above the top row's arcs, and each nested one this much further. */
const RIM = { gap: 14, step: 12 };

interface Link {
  from: number;
  to: number;
  label: string;
  muted: boolean;
}

interface Placed extends DiagramBox {
  node: DiagramNode;
}

interface RowLayout {
  rows: Placed[][];
  byNode: Placed[];
}

const round = (value: number): number => Math.round(value * 100) / 100;
const clamp = (value: number, low: number, high: number): number => Math.min(high, Math.max(low, value));
const centerX = (box: DiagramBox): number => box.x + box.w / 2;
const centerY = (box: DiagramBox): number => box.y + box.h / 2;
const baseline = (style: TextStyle): number => TEXT[style].line / 2 + TEXT[style].size * 0.36;

interface NodeText {
  lines: string[];
  subLines: string[];
  height: number;
}

function nodeText(node: DiagramNode, boxWidth: number, measure: Measure): NodeText {
  const inner = boxWidth - PAD_X * 2;
  const lines = wrapText(node.label, inner, measure, 'label');
  const subLines = node.sub ? wrapText(node.sub, inner, measure, 'sub') : [];
  const height = PAD_Y * 2 + lines.length * TEXT.label.line + (subLines.length ? SUB_GAP + subLines.length * TEXT.sub.line : 0);
  return { lines, subLines, height };
}

/** The width a box needs before its text has to wrap. */
function naturalWidth(node: DiagramNode, measure: Measure): number {
  const text = Math.max(measure(node.label.replace(/\s+/g, ' ').trim(), 'label'), node.sub ? measure(node.sub, 'sub') : 0);
  return PAD_X * 2 + text;
}

function linkBetween(links: Link[], from: number, to: number): Link | undefined {
  return links.find((link) => link.from === from && link.to === to);
}

/** Room between two boxes: enough for a label that sits over the arrow between them. */
function gapBetween(links: Link[], from: number, to: number, measure: Measure): number {
  const link = linkBetween(links, from, to);
  if (!link?.label) return GAP.base;
  return Math.max(GAP.base, Math.min(measure(link.label, 'edge'), EDGE_LABEL.max) + EDGE_LABEL.pad);
}

/**
 * What a box's text costs at a width: a label on two lines makes the box tall,
 * a sub on two lines is ordinary, and a line cut with an ellipsis loses words.
 */
function textCost(node: DiagramNode, boxWidth: number, measure: Measure): number {
  const text = nodeText(node, boxWidth, measure);
  let cost = 0;
  if (text.lines.length > 1) cost += BREAK.wrapLabel;
  if (text.subLines.length > 1) cost += BREAK.wrapSub;
  for (const line of [...text.lines, ...text.subLines]) {
    if (line.endsWith('…')) cost += BREAK.cut;
  }
  return cost;
}

/** What one row of boxes looks like: each box's width, the gaps between them, and what it costs. */
interface RowPlan {
  widths: number[];
  gaps: number[];
  total: number;
  cost: number;
}

/** The narrowest a box can be without cutting a word of its label. */
function wordWidth(node: DiagramNode, measure: Measure): number {
  let widest = 0;
  for (const word of node.label.split(/\s+/)) widest = Math.max(widest, measure(word, 'label'));
  return PAD_X * 2 + widest;
}

function planRow(start: number, end: number, nodes: DiagramNode[], links: Link[], usable: number, measure: Measure, direction: DiagramSpec['direction']): RowPlan | null {
  const count = end - start;
  const members = Array.from({ length: count }, (_, at) => nodes[start + at]!);
  const natural = Math.max(...members.map((node) => naturalWidth(node, measure)));
  const floors = members.map((node) => wordWidth(node, measure));
  const gaps: number[] = [];
  for (let at = 1; at < count; at += 1) gaps.push(gapBetween(links, start + at - 1, start + at, measure));
  const gapsTotal = gaps.reduce((sum, gap) => sum + gap, 0);
  const room = (usable - gapsTotal) / count;
  const lone = count === 1;
  if (!lone && room < BOX.min - 0.5) return null;
  const [low, high] = direction === 'column' ? [BOX.columnMin, BOX.columnMax] : [BOX.min, BOX.naturalMax];
  const base = lone
    ? clamp(natural, low, Math.min(high, usable))
    : clamp(natural, low, Math.min(high, room));
  // Boxes in a row share a width, except one whose longest word needs more: that word is never cut.
  let widths = members.map((_, at) => Math.max(base, Math.min(floors[at]!, usable)));
  let total = widths.reduce((sum, width) => sum + width, 0) + gapsTotal;
  if (total > usable + 0.5) {
    // A wide box takes its room from the others, down to each one's floor.
    const floorOf = (at: number): number => Math.max(direction === 'column' ? low : BOX.min, floors[at]!);
    const giveable = widths.map((width, at) => Math.max(0, width - floorOf(at)));
    const spare = giveable.reduce((sum, give) => sum + give, 0);
    const excess = total - usable;
    if (excess > spare + 0.5) return null;
    widths = widths.map((width, at) => width - (spare > 0 ? (excess * giveable[at]!) / spare : 0));
    total = widths.reduce((sum, width) => sum + width, 0) + gapsTotal;
  }

  let cost = 0;
  members.forEach((node, at) => {
    cost += textCost(node, widths[at]!, measure);
  });
  if (lone && nodes.length > 1) cost += BREAK.lone;
  // Arrows inside the row: a straight one is free, an arc costs a little.
  for (const link of links) {
    if (link.from < start || link.from >= end || link.to < start || link.to >= end) continue;
    if (Math.abs(link.from - link.to) === 1 && link.to === link.from + 1) continue;
    cost += BREAK.arc;
  }
  return { widths, gaps, total, cost };
}

/** Arrows that would have to leave one row and come back in another, and how much each one costs. */
function crossingCost(boundary: number, links: Link[]): number {
  let cost = 0;
  for (const link of links) {
    const low = Math.min(link.from, link.to);
    const high = Math.max(link.from, link.to);
    if (!(low < boundary && boundary <= high)) continue;
    if (high - low !== 1) cost += BREAK.skip;
    else cost += link.to === link.from + 1 ? BREAK.forward : BREAK.loop;
  }
  return cost;
}

/**
 * Splits the nodes into rows. Every row holds a run of nodes in their own
 * order; a row is worth its height, the wrapping it forces, and the arrows a
 * break after it sends across rows. Two boxes that point at each other cost a
 * loop to separate, so a row that can still fit keeps them together.
 */
function planRows(nodes: DiagramNode[], links: Link[], usable: number, measure: Measure, direction: DiagramSpec['direction']): Array<{ start: number; end: number; plan: RowPlan }> {
  const count = nodes.length;
  if (direction === 'column') {
    const rows = Array.from({ length: count }, (_, at) => {
      const plan = planRow(at, at + 1, nodes, links, usable, measure, direction)!;
      return { start: at, end: at + 1, plan };
    });
    // A column reads as one stack, so every box in it is as wide as the widest.
    const shared = Math.max(...rows.map((row) => row.plan.widths[0] ?? 0));
    for (const row of rows) row.plan = { ...row.plan, widths: [shared], total: shared };
    return rows;
  }
  const best: number[] = new Array(count + 1).fill(Number.POSITIVE_INFINITY);
  const previous: number[] = new Array(count + 1).fill(-1);
  best[0] = 0;
  for (let end = 1; end <= count; end += 1) {
    for (let start = end - 1; start >= 0; start -= 1) {
      const plan = planRow(start, end, nodes, links, usable, measure, direction);
      if (!plan || !Number.isFinite(best[start]!)) continue;
      let cost = best[start]! + plan.cost;
      if (start > 0) {
        cost += BREAK.row + crossingCost(start, links);
        // Two rows of very different length look lopsided, as with four boxes over two.
        const before = start - (previous[start] ?? start);
        if (before > 0 && Math.abs((end - start) - before) >= 2) cost += BREAK.ragged;
      }
      if (cost < best[end]! - 1e-9) {
        best[end] = cost;
        previous[end] = start;
      }
    }
  }
  const rows: Array<{ start: number; end: number; plan: RowPlan }> = [];
  for (let end = count; end > 0;) {
    const start = previous[end] ?? 0;
    rows.unshift({ start, end, plan: planRow(start, end, nodes, links, usable, measure, direction)! });
    end = start;
  }
  return rows;
}

function layoutRows(nodes: DiagramNode[], links: Link[], width: number, left: number, right: number, measure: Measure, direction: DiagramSpec['direction']): RowLayout {
  const usable = Math.max(120, width - left - right);
  const byNode: Placed[] = new Array(nodes.length);
  const rows = planRows(nodes, links, usable, measure, direction).map(({ start, plan }, row) => {
    const slack = plan.gaps.length > 0 ? Math.min(GAP.slack, Math.max(0, (usable - plan.total) / plan.gaps.length)) : 0;
    let x = left + (usable - plan.total - slack * plan.gaps.length) / 2;
    const rowBoxes = plan.widths.map((width, at) => {
      const nodeIndex = start + at;
      if (at > 0) x += (plan.gaps[at - 1] ?? 0) + slack;
      const node = nodes[nodeIndex]!;
      const text = nodeText(node, width, measure);
      const box: Placed = {
        id: node.id, label: node.label, lines: text.lines, sub: node.sub, subLines: text.subLines, shape: node.shape,
        kind: node.kind, emphasized: node.emphasized, row, x, y: 0, w: width, h: text.height, node,
      };
      x += width;
      byNode[nodeIndex] = box;
      return box;
    });
    const rowHeight = Math.max(...rowBoxes.map((box) => box.h));
    for (const box of rowBoxes) box.h = rowHeight;
    return rowBoxes;
  });
  return { rows, byNode };
}

type Side = 'left' | 'right';

/**
 * Decides how every arrow travels, given where the boxes ended up.
 */
function classify(links: Link[], byNode: Placed[], rows: Placed[][]): ArrowShape[] {
  const outermost = (box: Placed, side: Side): boolean => {
    const row = rows[box.row] ?? [];
    return side === 'right' ? row.at(-1) === box : row[0] === box;
  };
  const shapes = links.map((link): ArrowShape => {
    const source = byNode[link.from]!;
    const target = byNode[link.to]!;
    const stacked = Math.abs(centerX(source) - centerX(target)) < 12;
    if (source.row === target.row) {
      if (link.to === link.from + 1) return 'straight';
      return link.to > link.from ? 'over' : 'under';
    }
    const step = link.to - link.from;
    // A long way back to the first box of the top row: around the outside and over the top, where nothing else runs.
    if (step < 0 && target.row === 0 && outermost(target, 'left') && centerX(source) - centerX(target) > (source.w + target.w) / 2 + 20) {
      return 'rim-right';
    }
    if (Math.abs(step) === 1) {
      if (stacked) return 'straight';
      return step > 0 ? 'elbow-down' : 'elbow-up';
    }
    if (Math.abs(target.row - source.row) === 1) return step > 0 ? 'jump-down' : 'jump-up';
    const side: Side = step > 0 ? 'right' : 'left';
    return outermost(source, side) && outermost(target, side) ? `side-${side}` : `bus-${side}`;
  });
  // Two arrows between the same two stacked boxes would lie on one line, so the upward one goes around.
  links.forEach((link, at) => {
    if (shapes[at] !== 'straight' || link.to < link.from) return;
    const back = links.findIndex((other, otherAt) => otherAt !== at && other.to === link.from && other.from === link.to);
    if (back < 0 || shapes[back] !== 'straight') return;
    const source = byNode[links[back]!.from]!;
    const target = byNode[links[back]!.to]!;
    shapes[back] = outermost(source, 'left') && outermost(target, 'left') ? 'side-left' : 'bus-left';
  });
  return shapes;
}

const onSide = (shape: ArrowShape, side: Side): boolean => shape === `side-${side}` || shape === `bus-${side}` || shape === `rim-${side}`;

/**
 * A path of straight stretches with rounded corners. It stops `trim` short of
 * its last point, where the arrowhead sits.
 */
function roundedPath(points: Array<[number, number]>, radius: number, trim: number): string {
  const corners = points.filter((point, at) => {
    const previous = points[at - 1];
    return !previous || Math.abs(point[0] - previous[0]) > 0.01 || Math.abs(point[1] - previous[1]) > 0.01;
  });
  if (corners.length < 2) return '';
  let d = `M${round(corners[0]![0])} ${round(corners[0]![1])}`;
  for (let at = 1; at < corners.length - 1; at += 1) {
    const [px, py] = corners[at - 1]!;
    const [cx, cy] = corners[at]!;
    const [nx, ny] = corners[at + 1]!;
    const before = Math.hypot(cx - px, cy - py);
    const after = Math.hypot(nx - cx, ny - cy);
    const ux = (cx - px) / before;
    const uy = (cy - py) / before;
    const vx = (nx - cx) / after;
    const vy = (ny - cy) / after;
    if (ux * vx + uy * vy > 0.999) continue;
    const r = Math.min(radius, before / 2, after / 2);
    d += `L${round(cx - ux * r)} ${round(cy - uy * r)}Q${round(cx)} ${round(cy)} ${round(cx + vx * r)} ${round(cy + vy * r)}`;
  }
  const [lx, ly] = corners.at(-1)!;
  const [qx, qy] = corners.at(-2)!;
  const length = Math.hypot(lx - qx, ly - qy);
  const keep = length > 0 ? Math.max(0, length - trim) / length : 0;
  return `${d}L${round(qx + (lx - qx) * keep)} ${round(qy + (ly - qy) * keep)}`;
}

/**
 * Arcs that share a side of a row nest: the shorter one stays close to the
 * boxes and the longer one swings wider. Returns the nesting level of each.
 */
function nestLevels<T extends { from: number; to: number }>(links: T[]): number[] {
  const spans = links.map((link) => [Math.min(link.from, link.to), Math.max(link.from, link.to)] as const);
  const order = spans.map((_, index) => index).sort((a, b) => (spans[a]![1] - spans[a]![0]) - (spans[b]![1] - spans[b]![0]));
  const levels: number[] = new Array(links.length).fill(0);
  order.forEach((entry, rank) => {
    const [from, to] = spans[entry]!;
    let level = 0;
    for (const before of order.slice(0, rank)) {
      const [otherFrom, otherTo] = spans[before]!;
      const overlaps = otherFrom <= to && otherTo >= from;
      if (overlaps) level = Math.max(level, (levels[before] ?? 0) + 1);
    }
    levels[entry] = Math.min(level, ARC.maxLevel);
  });
  return levels;
}

const arcRise = (level: number): number => ARC.base + ARC.step * level;
/** Height of the middle of a cubic arc whose controls are `rise` beyond its ends. */
const arcApex = (rise: number): number => rise * 0.75;

/**
 * The control points of the first part of a cubic, cut where the curve is
 * `trim` short of its end, as the rest of an SVG path after its `M`.
 */
function splitCubicEnd(p0: number[], c1: number[], c2: number[], p3: number[], trim: number): string {
  const point = (t: number): number[] => {
    const u = 1 - t;
    return [0, 1].map((axis) => u * u * u * (p0[axis] ?? 0) + 3 * u * u * t * (c1[axis] ?? 0) + 3 * u * t * t * (c2[axis] ?? 0) + t * t * t * (p3[axis] ?? 0));
  };
  const lengths = [0];
  let total = 0;
  let previous = point(0);
  for (let step = 1; step <= 40; step += 1) {
    const next = point(step / 40);
    total += Math.hypot(next[0]! - previous[0]!, next[1]! - previous[1]!);
    lengths.push(total);
    previous = next;
  }
  const wanted = Math.max(0, total - trim);
  let cut = 0;
  while (cut < 39 && (lengths[cut + 1] ?? 0) < wanted) cut += 1;
  const span = (lengths[cut + 1] ?? 1) - (lengths[cut] ?? 0);
  const t = Math.min(1, (cut + (span > 0 ? (wanted - (lengths[cut] ?? 0)) / span : 0)) / 40);
  const lerp = (a: number[], b: number[]): number[] => [a[0]! + (b[0]! - a[0]!) * t, a[1]! + (b[1]! - a[1]!) * t];
  const p01 = lerp(p0, c1);
  const p12 = lerp(c1, c2);
  const p23 = lerp(c2, p3);
  const p012 = lerp(p01, p12);
  const p123 = lerp(p12, p23);
  const end = lerp(p012, p123);
  const n = (value: number): number => Math.round(value * 10) / 10;
  return `C${n(p01[0]!)} ${n(p01[1]!)} ${n(p012[0]!)} ${n(p012[1]!)} ${n(end[0]!)} ${n(end[1]!)}`;
}

interface Lane {
  top: number;
  bottom: number;
}

/** One straight run through a lane, with the upright stretches that join it to the rows on either side. */
interface LaneUser {
  at: number;
  lane: number;
  /** x of the upright that joins the lane's top edge to the run, when there is one. */
  upper?: number;
  /** x of the upright that joins the run to the lane's bottom edge, when there is one. */
  lower?: number;
  /** Where the run leaves its first box and enters its last. */
  sx: number;
  tx: number;
  /** The run's extent, left to right. */
  x1: number;
  x2: number;
  /** The arrow's label lies over the run, so the run needs room on that side. */
  labelled: boolean;
  /** The run's height, and whether it is the topmost track of its lane. Both are set once the rows are placed. */
  y: number;
  topmost: boolean;
}

/**
 * Where an arrow meets a box by an upright stretch: the first or last stretch of a rail, a bus or a rim loop, or
 * either end of a plain upright arrow. The lane it faces is the gap between two rows that the stretch runs into,
 * or -1 above the top row.
 */
interface Join {
  /** The arrow it belongs to. */
  at: number;
  lane: number;
  /** Whether the arrow leaves its box by this stretch or enters the box by it. */
  leaves: boolean;
  /** Its place among the arrows that share a line: one that leaves toward the left, then one that enters, then one that leaves toward the right. */
  rank: number;
  /** The x of the stretch. */
  x: number;
}

/**
 * How many times two runs cross, given that `above` is the higher of the two. A run meets the lane's top edge by an
 * upright that comes down to it, and the bottom edge by one that leaves it going down.
 */
function crossings(above: LaneUser, below: LaneUser): number {
  const inside = (x: number | undefined, user: LaneUser): boolean => x !== undefined && x > user.x1 + 0.5 && x < user.x2 - 0.5;
  return (inside(below.upper, above) ? 1 : 0) + (inside(above.lower, below) ? 1 : 0);
}

/**
 * The order of the runs in one lane, top to bottom: the one with the fewest crossings. When two orders tie the first
 * stays, and it puts a run that comes down from above before one that comes up from below.
 */
function orderLane(users: LaneUser[]): LaneUser[] {
  const total = (order: LaneUser[]): number => {
    let sum = 0;
    for (let at = 0; at < order.length; at += 1) {
      for (let next = at + 1; next < order.length; next += 1) sum += crossings(order[at]!, order[next]!);
    }
    return sum;
  };
  const rank = (user: LaneUser): number => (user.lower === undefined ? 0 : user.upper === undefined ? 2 : 1);
  const best = [...users].sort((a, b) => rank(a) - rank(b) || a.x1 + a.x2 - (b.x1 + b.x2));
  if (users.length < 2 || users.length > 6) return best;
  // Every ordering, by Heap's algorithm, until one has no crossing at all.
  let fewest = total(best);
  const order = [...users];
  const seen = new Array(users.length).fill(0);
  for (let at = 0; at < order.length && fewest > 0;) {
    if (seen[at]! < at) {
      const other = at % 2 ? seen[at]! : 0;
      [order[at], order[other]] = [order[other]!, order[at]!];
      const count = total(order);
      if (count < fewest) {
        fewest = count;
        best.splice(0, best.length, ...order);
      }
      seen[at]! += 1;
      at = 0;
    } else {
      seen[at] = 0;
      at += 1;
    }
  }
  return best;
}

export function buildDiagramModel(spec: DiagramSpec, width: number, options: { measure?: Measure } = {}): DiagramModel {
  const measure = options.measure ?? estimateMeasure;
  const diagramWidth = Math.max(220, Math.floor(width));
  const nodes = spec.nodes;
  const index = new Map(nodes.map((node, at) => [node.id, at]));
  const warnings: string[] = [];

  // With no edges the boxes join into a chain, in their own order.
  const requested = spec.edges.length > 0
    ? spec.edges
    : nodes.slice(1).map((node, at) => ({ from: nodes[at]?.id ?? '', to: node.id, label: '', muted: false }));
  const links: Link[] = [];
  const seen = new Set<string>();
  for (const edge of requested) {
    const from = index.get(edge.from);
    const to = index.get(edge.to);
    if (from === undefined || to === undefined) {
      warnings.push(`Edge "${edge.from} → ${edge.to}" names unknown node "${from === undefined ? edge.from : edge.to}".`);
      continue;
    }
    if (from === to) {
      warnings.push(`Edge "${edge.from} → ${edge.to}" loops on itself and was skipped.`);
      continue;
    }
    const key = `${from}>${to}`;
    if (seen.has(key)) continue;
    seen.add(key);
    links.push({ from, to, label: edge.label, muted: edge.muted });
  }

  // A side arc swings past the boxes by this much; the shorter arc of two that share a side stays closer.
  const sideBulge = (level: number): number => arcRise(level) + 14;
  const sideMarginFor = (shapes: ArrowShape[], side: Side): number => {
    const arcs = links.filter((_, at) => onSide(shapes[at]!, side));
    if (arcs.length === 0) return 0;
    const levels = nestLevels(arcs);
    let margin = 44;
    arcs.forEach((arc, at) => {
      margin = Math.max(margin, 44 + 10 * (levels[at] ?? 0));
      // Only a side arc carries its label out in the margin.
      if (!arc.label || !shapes[links.indexOf(arc)]?.startsWith('side')) return;
      const label = Math.min(measure(arc.label, 'edge'), EDGE_LABEL.max);
      margin = Math.max(margin, arcApex(sideBulge(levels[at] ?? 0)) + label + 16);
    });
    return Math.ceil(margin);
  };

  // Where the rows break decides which arrows run around the outside, and those decide the room the rows get, so settle both together.
  let left = 0;
  let right = 0;
  let layout = layoutRows(nodes, links, diagramWidth, left, right, measure, spec.direction);
  let shapes = classify(links, layout.byNode, layout.rows);
  for (let pass = 0; pass < 4; pass += 1) {
    const nextLeft = sideMarginFor(shapes, 'left');
    const nextRight = sideMarginFor(shapes, 'right');
    if (nextLeft <= left && nextRight <= right) break;
    left = Math.max(left, nextLeft);
    right = Math.max(right, nextRight);
    layout = layoutRows(nodes, links, diagramWidth, left, right, measure, spec.direction);
    shapes = classify(links, layout.byNode, layout.rows);
  }

  const { rows, byNode } = layout;

  // Bands above and below each row hold its arcs and their labels.
  const topBand = rows.map(() => EDGE_PAD);
  const bottomBand = rows.map(() => EDGE_PAD);
  const levelOf = new Map<Link, number>();
  rows.forEach((_, row) => {
    for (const [side, band] of [['over', topBand], ['under', bottomBand]] as const) {
      const arcs = links.filter((link, at) => shapes[at] === side && byNode[link.from]!.row === row);
      if (arcs.length === 0) continue;
      const levels = nestLevels(arcs);
      let bandHeight = 0;
      arcs.forEach((arc, at) => {
        levelOf.set(arc, levels[at] ?? 0);
        const lines = arc.label ? wrapText(arc.label, ARC.labelMax, measure, 'edge').length : 0;
        bandHeight = Math.max(bandHeight, arcApex(arcRise(levels[at] ?? 0)) + (lines ? lines * TEXT.edge.line + 6 : 8));
      });
      band[row] = Math.ceil(bandHeight);
    }
  });

  // ---- Lanes ---------------------------------------------------------------------------------
  // An arrow that crosses exactly one row boundary runs through the lane below the row it leaves, on a track of its own.
  const isRail = (shape: ArrowShape): boolean => shape.startsWith('elbow') || shape.startsWith('jump');
  // Two boxes almost one above the other are joined by a plain upright arrow.
  const upright = (link: Link): boolean => Math.abs(centerX(byNode[link.from]!) - centerX(byNode[link.to]!)) < ELBOW_RADIUS * 2;

  // Each arrow's label, wrapped to the room its shape gives it.
  const labelInfo = links.map((link, at) => {
    const shape = shapes[at]!;
    const along = shape === 'straight' || shape.startsWith('side') || shape.startsWith('bus') || shape.startsWith('rim') || isRail(shape);
    const lines = link.label ? wrapText(link.label, along ? EDGE_LABEL.max : ARC.labelMax, measure, 'edge') : [];
    return { lines, width: lines.reduce((most, line) => Math.max(most, measure(line, 'edge')), 0) };
  });

  const levelOnSide = (side: Side): Map<Link, number> => {
    const arcs = links.filter((_, at) => onSide(shapes[at]!, side));
    const levels = nestLevels(arcs);
    return new Map(arcs.map((arc, at) => [arc, levels[at] ?? 0]));
  };
  const sideLevels = { left: levelOnSide('left'), right: levelOnSide('right') };
  const marginXFor = (side: Side, level: number): number => (side === 'right' ? diagramWidth - right / 2 + 10 * level : left / 2 - 10 * level);

  // Where each arrow meets its boxes by an upright stretch.
  const joins = new Map<number, { from?: Join; to?: Join }>();
  const facing = new Map<number, Join[]>();
  const meet = (at: number, box: Placed, lane: number, leaves: boolean, rank: number): Join => {
    const join: Join = { at, lane, leaves, rank, x: centerX(box) };
    facing.set(lane, [...(facing.get(lane) ?? []), join]);
    return join;
  };
  links.forEach((link, at) => {
    const source = byNode[link.from]!;
    const target = byNode[link.to]!;
    const shape = shapes[at]!;
    // A stretch that leaves a box takes the side it runs to; one that enters takes what is left.
    const runsRight = shape.endsWith('right') ? true : shape.endsWith('left') ? false : centerX(target) >= centerX(source);
    const leaves = (row: number): Join => meet(at, source, row, true, runsRight ? 2 : 0);
    const enters = (row: number): Join => meet(at, target, row, false, 1);
    // Every rail meets its boxes this way. So does a plain upright arrow, which crosses the whole gap.
    if (isRail(shape) || (shape === 'straight' && source.row !== target.row)) {
      // An arrow that leaves downward faces the gap below its row; one that leaves upward faces the gap above.
      const downward = source.row < target.row;
      joins.set(at, { from: downward ? leaves(source.row) : leaves(source.row - 1), to: downward ? enters(target.row - 1) : enters(target.row) });
    } else if (shape === 'bus-right') {
      joins.set(at, { from: leaves(source.row), to: enters(target.row - 1) });
    } else if (shape === 'bus-left') {
      joins.set(at, { from: leaves(source.row - 1), to: enters(target.row) });
    } else if (shape === 'rim-right') {
      // It comes down into the box from above the top row. It leaves by the side of its box, or through the lane above the row.
      joins.set(at, { ...(rows[source.row]?.at(-1) === source ? {} : { from: leaves(source.row - 1) }), to: enters(-1) });
    }
  });
  // Stretches that share a line in one gap would lie on top of each other, so the arrows part. One that comes within a
  // part's width of the next is taken to share its line. Both ends of one arrow move by the same amount, so a plain
  // upright arrow stays as straight as it was.
  for (const group of facing.values()) {
    let line: Join[] = [];
    const part = (): void => {
      const arrows = [...new Set(line.map((join) => join.at))];
      if (arrows.length < 2) return;
      // An arrow takes its place by the stretch it leaves by, when it has one.
      const place = (arrow: number): number => line.find((join) => join.at === arrow && join.leaves)?.rank ?? 1;
      [...arrows].sort((a, b) => place(a) - place(b)).forEach((arrow, at) => {
        for (const join of line) if (join.at === arrow) join.x += (at - (arrows.length - 1) / 2) * JOIN_GAP;
      });
    };
    for (const join of [...group].sort((a, b) => a.x - b.x)) {
      if (line.length > 0 && join.x - line.at(-1)!.x >= JOIN_GAP) {
        part();
        line = [];
      }
      line.push(join);
    }
    part();
  }

  // What runs through each lane: the rails, and the turn a bus or a rim loop makes at each of its ends.
  const users: LaneUser[] = [];
  const through = (at: number, laneIndex: number, from: number, to: number, join: { upper?: number; lower?: number }, labelled = false): void => {
    users.push({ at, lane: laneIndex, sx: from, tx: to, x1: Math.min(from, to), x2: Math.max(from, to), ...join, labelled, y: 0, topmost: false });
  };
  links.forEach((link, at) => {
    const source = byNode[link.from]!;
    const target = byNode[link.to]!;
    const shape = shapes[at]!;
    const join = joins.get(at);
    if (!join) return;
    const from = join.from?.x ?? centerX(source);
    const to = join.to?.x ?? centerX(target);
    if (isRail(shape) && !upright(link)) {
      const down = shape.endsWith('down');
      // The label lies over the run when there is one and the run is long enough to hold it.
      const { lines, width } = labelInfo[at]!;
      through(at, down ? source.row : target.row, from, to, down ? { upper: from, lower: to } : { upper: to, lower: from }, lines.length > 0 && Math.abs(to - from) >= width + 16);
    } else if (shape === 'bus-right' || shape === 'bus-left') {
      const side: Side = shape === 'bus-right' ? 'right' : 'left';
      const marginX = marginXFor(side, sideLevels[side].get(link) ?? 0);
      if (side === 'right') {
        through(at, source.row, from, marginX, { upper: from });
        through(at, target.row - 1, to, marginX, { lower: to });
      } else {
        through(at, source.row - 1, from, marginX, { lower: from });
        through(at, target.row, to, marginX, { upper: to });
      }
    } else if (join.from) {
      // A rim loop that leaves through the lane above its row.
      through(at, source.row - 1, from, marginXFor('right', sideLevels.right.get(link) ?? 0), { lower: from });
    }
  });

  // A rim loop runs over the top row, above anything the row's own arcs need.
  const rimBase = topBand[0]!;
  links.forEach((link, at) => {
    if (shapes[at] !== 'rim-right') return;
    const lines = labelInfo[at]!.lines.length;
    topBand[0] = Math.max(topBand[0]!, Math.ceil(rimBase + RIM.gap + RIM.step * (sideLevels.right.get(link) ?? 0) + (lines ? 20 + (lines - 1) * TEXT.edge.line : 0)));
  });

  // A lane holds one track per run through it, with room for a label over a track.
  const laneExtra = rows.map((_, row) => {
    const inLane = users.filter((user) => user.lane === row);
    if (inLane.length === 0) return 0;
    return Math.max(0, Math.ceil((inLane.length + 1) * (inLane.some((user) => user.labelled) ? TRACK_SPACE.labelled : TRACK_SPACE.plain) - GAP.row));
  });

  let cursor = EDGE_PAD;
  rows.forEach((rowBoxes, row) => {
    for (const box of rowBoxes) box.y = cursor + topBand[row]!;
    cursor += topBand[row]! + (rowBoxes[0]?.h ?? 0) + bottomBand[row]! + GAP.row + laneExtra[row]!;
  });
  const height = Math.round(cursor - GAP.row + EDGE_PAD);

  // The lane is the clear space between one row and the next, where everything that changes rows travels.
  const lane = (row: number): Lane => ({
    top: rows[row]![0]!.y + rows[row]![0]!.h + bottomBand[row]!,
    bottom: rows[row + 1]![0]!.y - topBand[row + 1]!,
  });
  rows.slice(0, -1).forEach((_, row) => {
    const { top, bottom } = lane(row);
    const ordered = orderLane(users.filter((user) => user.lane === row));
    ordered.forEach((user, at) => {
      user.y = top + (bottom - top) * ((at + 1) / (ordered.length + 1));
      user.topmost = at === 0;
    });
  });
  const track = (at: number, laneIndex: number): LaneUser | undefined => users.find((user) => user.at === at && user.lane === laneIndex);

  // ---- Text ---------------------------------------------------------------------------------
  const texts: DiagramText[] = [];
  for (const box of byNode) {
    if (!box) continue;
    const x = centerX(box);
    const content = box.lines.length * TEXT.label.line + (box.subLines.length ? SUB_GAP + box.subLines.length * TEXT.sub.line : 0);
    let top = box.y + (box.h - content) / 2;
    for (const line of box.lines) {
      texts.push({ text: line, x, y: round(top + baseline('label')), anchor: 'middle', style: 'label', ...(box.emphasized ? { strong: true } : {}) });
      top += TEXT.label.line;
    }
    top += SUB_GAP;
    for (const line of box.subLines) {
      texts.push({ text: line, x, y: round(top + baseline('sub')), anchor: 'middle', style: 'sub' });
      top += TEXT.sub.line;
    }
  }

  // ---- Arrows -------------------------------------------------------------------------------
  const arrows: DiagramArrow[] = links.map((link, at) => {
    const source = byNode[link.from]!;
    const target = byNode[link.to]!;
    const shape = shapes[at]!;
    const sx = centerX(source);
    const tx = centerX(target);
    const sy = centerY(source);
    const ty = centerY(target);
    const { lines: labelLines, width: labelWidth } = labelInfo[at]!;
    const lines = labelLines.length;
    // Three ways to place a label's lines: over a line, under one, or beside one.
    const stack = (x: number, y: number, anchor: DiagramText['anchor'], rotate?: number): DiagramText[] => labelLines.map((text, line) => ({
      text, x: round(x), y: round(y + line * TEXT.edge.line), anchor, style: 'edge' as const, ...(rotate === undefined ? {} : { rotate }),
    }));
    const above = (y: number): number => y - 6 - (lines - 1) * TEXT.edge.line;
    const below = (y: number): number => y + baseline('edge') + 4;
    const beside = (y: number): number => y + baseline('edge') - TEXT.edge.line / 2 - ((lines - 1) * TEXT.edge.line) / 2;

    let d = '';
    let tipX = 0;
    let tipY = 0;
    let tipAngle = 0;
    let runY: number | undefined;
    let labels: DiagramText[] = [];

    if (shape === 'straight' && source.row === target.row) {
      const startX = source.x + source.w + 1;
      tipX = target.x - 1;
      tipY = sy;
      d = `M${round(startX)} ${round(sy)}H${round(tipX - HEAD.length)}`;
      labels = stack((startX + tipX) / 2, above(sy), 'middle');
    } else if (shape === 'straight' || (isRail(shape) && upright(link))) {
      // One box almost straight above the other: a plain upright arrow, leaning a little if they sit a few pixels apart
      // or another arrow pushed it sideways.
      const down = source.row < target.row;
      const join = joins.get(at)!;
      const startX = join.from!.x;
      const endX = join.to!.x;
      const startY = down ? source.y + source.h + 1 : source.y - 1;
      tipX = endX;
      tipY = down ? target.y - 1 : target.y + target.h + 1;
      const angle = Math.atan2(tipY - startY, tipX - startX);
      tipAngle = (angle * 180) / Math.PI;
      d = `M${round(startX)} ${round(startY)}L${round(tipX - Math.cos(angle) * HEAD.length)} ${round(tipY - Math.sin(angle) * HEAD.length)}`;
      // Beside the arrow, on the right when the label fits there and on the left otherwise.
      const right = diagramWidth - (Math.max(startX, endX) + 8) >= labelWidth;
      labels = stack(right ? Math.max(startX, endX) + 8 : Math.min(startX, endX) - 8, beside((startY + tipY) / 2), right ? 'start' : 'end');
    } else if (shape === 'over' || shape === 'under') {
      const rise = arcRise(levelOf.get(link) ?? 0);
      const over = shape === 'over';
      const startY = over ? source.y : source.y + source.h;
      const bend = over ? startY - rise : startY + rise;
      tipX = tx;
      tipY = over ? target.y - 1 : target.y + target.h + 1;
      tipAngle = over ? 90 : 270;
      d = `M${round(sx)} ${round(startY)} ${splitCubicEnd([sx, startY], [sx, bend], [tx, bend], [tx, tipY], HEAD.length)}`;
      labels = stack((sx + tx) / 2, over ? above(startY - arcApex(rise)) : below(startY + arcApex(rise)), 'middle');
    } else if (isRail(shape)) {
      // Through the lane: out of the side of one box, along its track, into the side of the other.
      const down = shape.endsWith('down');
      const rail = track(at, down ? source.row : target.row)!;
      runY = rail.y;
      // The two ends sit on the box centres, or a few pixels apart from another rail that meets the same side.
      const startX = rail.sx;
      const endX = rail.tx;
      const startY = down ? source.y + source.h + 1 : source.y - 1;
      tipX = endX;
      tipY = down ? target.y - 1 : target.y + target.h + 1;
      tipAngle = down ? 90 : 270;
      d = roundedPath([[startX, startY], [startX, runY], [endX, runY], [endX, tipY]], ELBOW_RADIUS, HEAD.length);
      const span = Math.abs(endX - startX);
      if (lines && span >= labelWidth + 16) {
        // Over the track. The topmost track has its label above it; the others have it below, clear of the track above.
        labels = stack((startX + endX) / 2, rail.topmost ? above(runY) : below(runY), 'middle');
      } else if (lines) {
        // Beside the first upright stretch: on the side the run leaves free, or the side with room when there is no run.
        const leftRoom = startX - 8;
        const rightRoom = diagramWidth - (startX + 8);
        const wantRight = span > 0 ? endX >= startX : rightRoom >= leftRoom;
        const right = (wantRight ? rightRoom : leftRoom) >= labelWidth ? wantRight : !wantRight;
        labels = stack(startX + (right ? 8 : -8), beside((startY + runY) / 2), right ? 'start' : 'end');
      }
    } else if (shape === 'rim-right') {
      // Around the outside: up the right margin, over the top row, and down into the box.
      const level = sideLevels.right.get(link) ?? 0;
      const marginX = marginXFor('right', level);
      runY = rows[0]![0]!.y - rimBase - RIM.gap - RIM.step * level;
      tipY = target.y - 1;
      tipAngle = 90;
      const join = joins.get(at)!;
      const endX = join.to!.x;
      tipX = endX;
      // A box at the end of its row leaves by its side; one with a neighbour turns through the lane above the row.
      const jog = join.from ? track(at, source.row - 1) : undefined;
      const startX = join.from?.x ?? 0;
      d = jog && join.from
        ? roundedPath([[startX, source.y - 1], [startX, jog.y], [marginX, jog.y], [marginX, runY], [endX, runY], [endX, tipY]], ELBOW_RADIUS, HEAD.length)
        : roundedPath([[source.x + source.w + 1, sy], [marginX, sy], [marginX, runY], [endX, runY], [endX, tipY]], ELBOW_RADIUS, HEAD.length);
      labels = stack((marginX + endX) / 2, above(runY), 'middle');
    } else if (shape === 'side-left' || shape === 'side-right') {
      const side: Side = shape === 'side-left' ? 'left' : 'right';
      const leftSide = side === 'left';
      const bulge = sideBulge(sideLevels[side].get(link) ?? 0);
      const startX = leftSide ? source.x : source.x + source.w;
      const c = bulge * (leftSide ? -1 : 1);
      tipX = leftSide ? target.x - 1 : target.x + target.w + 1;
      tipY = ty;
      tipAngle = leftSide ? 0 : 180;
      d = `M${round(startX)} ${round(sy)} ${splitCubicEnd([startX, sy], [startX + c, sy], [tipX + c, ty], [tipX, ty], HEAD.length)}`;
      if (lines) {
        const x = (leftSide ? Math.min(startX, tipX) : Math.max(startX, tipX)) + c * 0.75 + (leftSide ? -6 : 6);
        labels = stack(x, beside((sy + ty) / 2), leftSide ? 'end' : 'start');
      }
    } else {
      // A bus: down the margin, turning through the lanes at each end, around every box in between.
      const down = shape === 'bus-right';
      const side: Side = down ? 'right' : 'left';
      const level = sideLevels[side].get(link) ?? 0;
      const marginX = marginXFor(side, level);
      // An upward bus leaves through the lane above its own row and arrives through the lane under the target's.
      const leave = track(at, down ? source.row : source.row - 1)!;
      const arrive = track(at, down ? target.row - 1 : target.row)!;
      const join = joins.get(at)!;
      const startY = down ? source.y + source.h + 1 : source.y - 1;
      tipX = join.to!.x;
      tipY = down ? target.y - 1 : target.y + target.h + 1;
      tipAngle = down ? 90 : 270;
      d = roundedPath([[join.from!.x, startY], [join.from!.x, leave.y], [marginX, leave.y], [marginX, arrive.y], [tipX, arrive.y], [tipX, tipY]], ELBOW_RADIUS, HEAD.length);
      if (lines) {
        // The label runs along the upright stretch in the margin.
        const mid = (leave.y + arrive.y) / 2;
        labels = labelLines.map((text, line) => ({
          text, x: round(marginX + (down ? 4 + line * TEXT.edge.line : -4 - line * TEXT.edge.line)), y: round(mid),
          anchor: 'middle' as const, style: 'edge' as const, rotate: down ? 90 : -90,
        }));
      }
    }

    return {
      from: nodes[link.from]!.id,
      to: nodes[link.to]!.id,
      label: link.label,
      muted: link.muted,
      shape,
      d,
      tipX: round(tipX),
      tipY: round(tipY),
      tipAngle,
      ...(runY === undefined ? {} : { runY: round(runY) }),
      labels,
    };
  });

  return {
    direction: spec.direction,
    width: diagramWidth,
    height,
    boxes: byNode.filter((box): box is Placed => Boolean(box)).map(({ node: _node, ...box }) => box),
    texts,
    arrows,
    warnings,
  };
}
