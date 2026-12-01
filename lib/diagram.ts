import {
  buildDiagramModel,
  validateDiagramSpec,
  type DiagramArrow,
  type DiagramKind,
  type DiagramModel,
} from './diagram-model';
import { alertBadge, ensureVizStyle, svg } from './dom';
import { parseJsonArg } from './util';

const KIND_TOKEN: Record<DiagramKind, string> = {
  neutral: 'var(--muted-foreground, #64748b)',
  transform: 'var(--viz-transform, #0d9488)',
  alt: 'var(--viz-alt, #8b5cf6)',
  success: 'var(--viz-c2, #16a34a)',
  warning: 'var(--status-warning, #d97706)',
  danger: 'var(--status-error, #dc2626)',
};

const EDGE_TOKEN = 'var(--muted-foreground, #64748b)';

function contentWidth(root: HTMLElement): number {
  const width = root.clientWidth - 24;
  return Math.max(240, Math.floor(width > 0 ? width : 600));
}

function drawArrowHead(chart: SVGSVGElement, arrow: DiagramArrow, opacity: number): void {
  const dx = arrow.x2 - arrow.x1;
  const dy = arrow.y2 - arrow.y1;
  const length = Math.hypot(dx, dy) || 1;
  const ux = dx / length;
  const uy = dy / length;
  const baseX = arrow.x2 - ux * 7;
  const baseY = arrow.y2 - uy * 7;
  const perpX = -uy * 3.4;
  const perpY = ux * 3.4;
  const head = svg('polygon', {
    points: [
      `${arrow.x2},${arrow.y2}`,
      `${baseX + perpX},${baseY + perpY}`,
      `${baseX - perpX},${baseY - perpY}`,
    ].join(' '),
    style: `fill:${EDGE_TOKEN};opacity:${opacity}`,
  }, 'viz-arrow-head');
  chart.append(head);
}

function drawDiagram(root: HTMLElement, model: DiagramModel): void {
  const chart = svg('svg', {
    viewBox: `0 0 ${model.width} ${model.height}`,
    width: model.width,
    height: model.height,
    role: 'img',
    'aria-label': `Diagram with ${model.boxes.length} boxes and ${model.arrows.length} arrows`,
  }, 'viz-diagram');

  for (const arrow of model.arrows) {
    const opacity = arrow.muted ? 0.65 : 1;
    chart.append(svg('line', {
      x1: arrow.x1,
      y1: arrow.y1,
      x2: arrow.x2,
      y2: arrow.y2,
      style: `stroke:${EDGE_TOKEN};stroke-width:1.5;opacity:${opacity}`,
    }, 'viz-edge'));
    drawArrowHead(chart, arrow, opacity);

    if (arrow.label) {
      const labelY = arrow.labelAbove ? arrow.midY - 13 : arrow.midY;
      const label = svg('text', {
        x: arrow.midX,
        y: labelY + 3.3,
        'text-anchor': 'middle',
      }, 'viz-edge-label');
      label.textContent = arrow.label;
      chart.append(label);
    }
  }

  for (const box of model.boxes) {
    const token = KIND_TOKEN[box.kind] ?? KIND_TOKEN.neutral;
    const radius = box.shape === 'pill' ? box.h / 2 : box.shape === 'square' ? 2 : 8;
    const emphasis = box.emphasized ? { width: 2, fill: 0.16, weight: 700, size: 12.5 } : { width: 1.5, fill: 0.12, weight: 600, size: 11.5 };
    chart.append(svg('rect', {
      x: box.x,
      y: box.y,
      width: box.w,
      height: box.h,
      rx: radius,
      style: `fill:${token};fill-opacity:${emphasis.fill};stroke:${token};stroke-width:${emphasis.width}`,
    }, 'viz-node'));

    const centerX = box.x + box.w / 2;
    const centerY = box.y + box.h / 2;
    if (box.sub) {
      const firstY = centerY - ((box.lines.length - 1) * 13 + 15) / 2 + 4;
      for (const [index, line] of box.lines.entries()) {
        const text = svg('text', {
          x: centerX,
          y: firstY + index * 13,
          'text-anchor': 'middle',
          style: `font-weight:${emphasis.weight};font-size:${emphasis.size}px`,
        }, 'viz-node-label');
        text.textContent = line;
        chart.append(text);
      }
      const sub = svg('text', {
        x: centerX,
        y: firstY + (box.lines.length - 1) * 13 + 15,
        'text-anchor': 'middle',
        style: `fill:${token};font-size:10px`,
      }, 'viz-node-label');
      sub.textContent = box.sub;
      chart.append(sub);
    } else {
      const firstY = centerY - ((box.lines.length - 1) * 12) / 2 + 4;
      for (const [index, line] of box.lines.entries()) {
        const text = svg('text', {
          x: centerX,
          y: firstY + index * 12,
          'text-anchor': 'middle',
          style: `font-weight:${emphasis.weight}`,
        }, 'viz-node-label');
        text.textContent = line;
        chart.append(text);
      }
    }
  }

  root.append(chart);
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

  const model = buildDiagramModel(validated.spec, contentWidth(root));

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

  drawDiagram(root, model);
}
