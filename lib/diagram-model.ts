import { asObject, readString, truncate } from './util';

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

export interface DiagramBox {
  id: string;
  label: string;
  lines: string[];
  sub: string;
  shape: string;
  kind: DiagramKind;
  emphasized: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface DiagramArrow {
  from: string;
  to: string;
  label: string;
  labelAbove: boolean;
  muted: boolean;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  midX: number;
  midY: number;
}

export interface DiagramModel {
  direction: 'row' | 'column';
  width: number;
  height: number;
  boxes: DiagramBox[];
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

export function wrapNodeLabel(label: string, maxChars: number): string[] {
  const words = label.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];
  const lines: string[] = [];
  let current = '';
  let clipped = false;

  for (const word of words) {
    if (lines.length >= 2) {
      clipped = true;
      break;
    }
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
      continue;
    }
    if (current) {
      lines.push(current);
      current = word;
    } else {
      lines.push(truncate(word, maxChars));
      current = '';
    }
  }

  if (lines.length < 2 && current) lines.push(current);
  if (lines.length === 0) lines.push(truncate(label, maxChars));
  if (clipped) {
    const last = lines[lines.length - 1] ?? '';
    lines[lines.length - 1] = truncate(last, Math.max(2, maxChars));
  }
  return lines.slice(0, 2);
}

function boxEdge(box: DiagramBox, dx: number, dy: number): { x: number; y: number } {
  const halfW = box.w / 2;
  const halfH = box.h / 2;
  const tx = dx === 0 ? Number.POSITIVE_INFINITY : halfW / Math.abs(dx);
  const ty = dy === 0 ? Number.POSITIVE_INFINITY : halfH / Math.abs(dy);
  const t = Math.min(tx, ty);
  return {
    x: box.x + halfW + dx * t,
    y: box.y + halfH + dy * t,
  };
}

export function buildDiagramModel(spec: DiagramSpec, width: number): DiagramModel {
  const warnings: string[] = [];
  const direction = spec.direction;
  const nodes = spec.nodes;
  const count = nodes.length;
  const boxes: DiagramBox[] = [];

  const svgWidth = Math.max(260, Math.floor(width));
  let height = count > 0 ? 96 : 24;
  let rowGap = 34;

  if (direction === 'row') {
    const gap = count > 1
      ? Math.max(8, Math.min(34, (svgWidth - count * 48) / (count - 1)))
      : 34;
    rowGap = gap;
    const boxW = count === 1
      ? Math.min(240, svgWidth - 16)
      : Math.max(32, (svgWidth - gap * (count - 1)) / count);
    const rowH = 58;
    const top = 20;
    const total = boxW * count + gap * (count - 1);
    const startX = (svgWidth - total) / 2;
    for (let i = 0; i < count; i += 1) {
      const node = nodes[i];
      if (!node) continue;
      const maxChars = Math.max(5, Math.floor((boxW - 10) / 6.2));
      const boxH = node.sub ? 58 : 42;
      boxes.push({
        id: node.id,
        label: node.label,
        lines: wrapNodeLabel(node.label, maxChars),
        sub: truncate(node.sub, Math.max(8, Math.floor((boxW - 10) / 4.9))),
        shape: node.shape,
        kind: node.kind,
        emphasized: node.emphasized,
        x: startX + i * (boxW + gap),
        y: top + (rowH - boxH) / 2,
        w: boxW,
        h: boxH,
      });
    }
    height = top + rowH + 22;
  } else {
    const gap = 34;
    const boxW = Math.min(300, Math.max(160, svgWidth - 16));
    const startX = (svgWidth - boxW) / 2;
    let y = 8;
    for (let i = 0; i < count; i += 1) {
      const node = nodes[i];
      if (!node) continue;
      const maxChars = Math.max(8, Math.floor((boxW - 12) / 6.2));
      const boxH = node.sub ? 58 : 46;
      boxes.push({
        id: node.id,
        label: node.label,
        lines: wrapNodeLabel(node.label, maxChars),
        sub: truncate(node.sub, Math.max(10, Math.floor((boxW - 12) / 4.9))),
        shape: node.shape,
        kind: node.kind,
        emphasized: node.emphasized,
        x: startX,
        y,
        w: boxW,
        h: boxH,
      });
      y += boxH + gap;
    }
    height = y - gap + 10;
  }

  const byId = new Map(boxes.map((box) => [box.id, box]));
  const requested = spec.edges.length > 0
    ? spec.edges
    : boxes.slice(1).map((box, index) => ({
        from: boxes[index]?.id ?? '',
        to: box.id,
        label: '',
        muted: false,
      }));

  const arrows: DiagramArrow[] = [];
  for (const edge of requested) {
    const from = byId.get(edge.from);
    const to = byId.get(edge.to);
    if (!from || !to) {
      const unknown = !from ? edge.from : edge.to;
      warnings.push(`Edge "${edge.from} → ${edge.to}" names unknown node "${unknown}".`);
      continue;
    }
    if (from === to) {
      warnings.push(`Edge "${edge.from} → ${edge.to}" loops on itself and was skipped.`);
      continue;
    }
    const fromCx = from.x + from.w / 2;
    const fromCy = from.y + from.h / 2;
    const toCx = to.x + to.w / 2;
    const toCy = to.y + to.h / 2;
    const dx = toCx - fromCx;
    const dy = toCy - fromCy;
    if (dx === 0 && dy === 0) continue;
    const start = boxEdge(from, dx, dy);
    const end = boxEdge(to, -dx, -dy);
    arrows.push({
      from: edge.from,
      to: edge.to,
      label: truncate(edge.label, 28),
      labelAbove: direction === 'row'
        && edge.label.length > 0
        && edge.label.length * 5.3 + 8 > rowGap,
      muted: edge.muted,
      x1: start.x,
      y1: start.y,
      x2: end.x,
      y2: end.y,
      midX: (start.x + end.x) / 2,
      midY: (start.y + end.y) / 2,
    });
  }

  return {
    direction,
    width: svgWidth,
    height,
    boxes,
    arrows,
    warnings,
  };
}
