import { buildDiagramModel, createMeasure, HEAD, validateDiagramSpec, type DiagramArrow, type DiagramModel, type DiagramSpec, type DiagramText } from './diagram-model';
import { alertBadge, ensureVizStyle, svg } from './dom';
import { parseJsonArg } from './util';

/** The page adds 12px of padding on each side; the diagram lays out in what is left. */
function contentWidth(root: HTMLElement): number {
  const width = root.clientWidth - 24;
  return Math.max(240, Math.floor(width > 0 ? width : 600));
}

function fontOf(root: HTMLElement): string | undefined {
  try {
    return getComputedStyle(root).fontFamily || undefined;
  } catch {
    return undefined;
  }
}

function arrowHead(arrow: DiagramArrow): SVGPolygonElement {
  const angle = (arrow.tipAngle * Math.PI) / 180;
  const along = Math.cos(angle);
  const across = Math.sin(angle);
  const baseX = arrow.tipX - along * HEAD.length;
  const baseY = arrow.tipY - across * HEAD.length;
  const wingX = -across * HEAD.half;
  const wingY = along * HEAD.half;
  const n = (value: number): number => Math.round(value * 100) / 100;
  return svg('polygon', {
    points: `${n(arrow.tipX)},${n(arrow.tipY)} ${n(baseX + wingX)},${n(baseY + wingY)} ${n(baseX - wingX)},${n(baseY - wingY)}`,
  }, 'viz-arrow-head');
}

function textNode({ text, x, y, anchor, style, strong, rotate }: DiagramText): SVGTextElement {
  const attrs: Record<string, string | number> = { x, y, 'text-anchor': anchor };
  if (strong) attrs['data-strong'] = '';
  if (rotate) attrs.transform = `rotate(${rotate} ${x} ${y})`;
  const node = svg('text', attrs, `viz-text viz-text-${style}`);
  node.textContent = text;
  return node;
}

function drawDiagram(host: HTMLElement, model: DiagramModel): void {
  const chart = svg('svg', {
    viewBox: `0 0 ${model.width} ${model.height}`,
    width: model.width,
    height: model.height,
    role: 'img',
    'aria-label': `Diagram with ${model.boxes.length} boxes and ${model.arrows.length} arrows`,
  }, 'viz-diagram');

  for (const arrow of model.arrows) {
    const link = svg('g', arrow.muted ? { 'data-muted': '' } : {}, 'viz-link');
    link.append(svg('path', { d: arrow.d }, 'viz-edge'), arrowHead(arrow));
    for (const label of arrow.labels) link.append(textNode(label));
    chart.append(link);
  }

  for (const box of model.boxes) {
    const radius = box.shape === 'pill' ? box.h / 2 : box.shape === 'square' ? 3 : 10;
    const node = svg('g', box.emphasized ? { 'data-kind': box.kind, 'data-emphasized': '' } : { 'data-kind': box.kind }, 'viz-node');
    node.append(svg('rect', { x: box.x, y: box.y, width: box.w, height: box.h, rx: radius }, 'viz-node-box'));
    chart.append(node);
  }

  for (const text of model.texts) {
    chart.append(textNode(text));
  }

  host.replaceChildren(chart);
}

const watched = new WeakMap<HTMLElement, { observer: ResizeObserver; spec: DiagramSpec }>();

/** A reply column changes width with the window, and a late font changes every measured line, so both redraw. */
function keepLayoutCurrent(root: HTMLElement, host: HTMLElement, spec: DiagramSpec): void {
  watched.get(root)?.observer.disconnect();
  let width = contentWidth(root);
  let frame = 0;
  const redraw = (): void => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => drawDiagram(host, buildDiagramModel(spec, width, { measure: createMeasure(fontOf(root)) })));
  };
  const observer = new ResizeObserver(() => {
    const next = contentWidth(root);
    if (next === width) return;
    width = next;
    redraw();
  });
  observer.observe(root);
  watched.set(root, { observer, spec });
  const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
  if (fonts && fonts.size > 0) void fonts.ready.then(redraw).catch(() => {});
}

export function renderDiagram(root: HTMLElement, args: Record<string, string>): void {
  ensureVizStyle();
  root.replaceChildren();

  const specRead = parseJsonArg(args.spec, 'spec');
  if (!specRead.ok) {
    alertBadge(root, `Could not read ${specRead.name}`, `${specRead.name} ${specRead.message}: ${specRead.preview}`);
    return;
  }

  const validated = validateDiagramSpec(specRead.value);
  if (!validated.ok) {
    alertBadge(root, 'Invalid diagram', validated.message);
    return;
  }

  const width = contentWidth(root);
  const model = buildDiagramModel(validated.spec, width, { measure: createMeasure(fontOf(root)) });

  for (const note of validated.notes) {
    alertBadge(root, 'Diagram warning', note);
  }
  for (const warning of model.warnings) {
    alertBadge(root, 'Unknown node in edge', warning);
  }

  if (model.boxes.length === 0) {
    alertBadge(root, 'Nothing to draw', 'spec.nodes did not contain a usable node.');
    return;
  }

  const host = document.createElement('div');
  host.className = 'viz-diagram-frame';
  root.append(host);
  drawDiagram(host, model);
  keepLayoutCurrent(root, host, validated.spec);
}
