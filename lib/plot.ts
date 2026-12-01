import { buildPlotModel, isPlotKind, PLOT_KINDS, validatePlotData, type PlotKind } from './plot-model';
import { alertBadge, ensureVizStyle, h, makeHead, svg } from './dom';
import { asObject, formatNumber, parseJsonArg, readString, truncate } from './util';

function contentWidth(root: HTMLElement): number {
  const width = root.clientWidth - 24;
  return Math.max(240, Math.floor(width > 0 ? width : 600));
}

function drawSvg(root: HTMLElement, title: string, kind: PlotKind, data: ReturnType<typeof validatePlotData>): void {
  if (!data.ok) return;
  const width = contentWidth(root);
  const height = width >= 420 ? 168 : 148;
  const model = buildPlotModel(data.data, kind, width, height);
  const label = `${title || 'Chart'}: ${kind} chart with ${data.data.series.length} series`;

  const chart = svg('svg', {
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    role: 'img',
    'aria-label': label,
  }, 'viz-chart');

  const { area, domain } = model;

  for (const fraction of [0.25, 0.5, 0.75]) {
    chart.append(svg('line', {
      x1: area.left,
      x2: area.left + area.width,
      y1: area.top + area.height * fraction,
      y2: area.top + area.height * fraction,
    }, 'viz-grid'));
  }

  const maxLabel = svg('text', {
    x: area.left - 8,
    y: area.top + 4,
    'text-anchor': 'end',
  }, 'viz-axis');
  maxLabel.textContent = formatNumber(domain[1]);

  const minLabel = svg('text', {
    x: area.left - 8,
    y: area.top + area.height + 4,
    'text-anchor': 'end',
  }, 'viz-axis');
  minLabel.textContent = formatNumber(domain[0]);
  chart.append(maxLabel, minLabel);

  if (model.labels.length === 1) {
    const only = svg('text', {
      x: area.left + area.width / 2,
      y: height - 6,
      'text-anchor': 'middle',
    }, 'viz-axis');
    only.textContent = truncate(model.labels[0] ?? '', 22);
    chart.append(only);
  } else {
    const first = svg('text', {
      x: area.left,
      y: height - 6,
      'text-anchor': 'start',
    }, 'viz-axis');
    first.textContent = truncate(model.labels[0] ?? '', 22);

    const last = svg('text', {
      x: area.left + area.width,
      y: height - 6,
      'text-anchor': 'end',
    }, 'viz-axis');
    last.textContent = truncate(model.labels[model.labels.length - 1] ?? '', 22);
    chart.append(first, last);
  }

  if (kind === 'line' || kind === 'area') {
    if (kind === 'area') {
      for (const series of model.series) {
        for (const segment of series.segments) {
          if (segment.length < 2) continue;
          const first = segment[0];
          const last = segment[segment.length - 1];
          if (!first || !last) continue;
          const points = [
            ...segment.map((point) => `${point.x},${point.y}`),
            `${last.x},${area.top + area.height}`,
            `${first.x},${area.top + area.height}`,
          ].join(' ');
          chart.append(svg('polygon', { points }, `viz-area viz-fill-${series.colorIndex + 1}`));
        }
      }
    }

    for (const series of model.series) {
      for (const segment of series.segments) {
        if (segment.length >= 2) {
          chart.append(svg('polyline', {
            points: segment.map((point) => `${point.x},${point.y}`).join(' '),
          }, `viz-line viz-stroke-${series.colorIndex + 1}`));
        }
        for (const point of segment) {
          chart.append(svg('circle', {
            cx: point.x,
            cy: point.y,
            r: 2.4,
          }, `viz-dot-point viz-fill-${series.colorIndex + 1}`));
        }
      }
    }
  } else {
    for (const series of model.series) {
      for (const bar of series.bars) {
        chart.append(svg('rect', {
          x: bar.x,
          y: bar.y,
          width: bar.w,
          height: bar.h,
          rx: 2,
        }, `viz-bar viz-fill-${series.colorIndex + 1}`));
      }
    }
  }

  root.append(chart);
}

function drawTable(root: HTMLElement, data: ReturnType<typeof validatePlotData>): void {
  if (!data.ok) return;
  const wrap = h('div', 'viz-table-wrap');
  const table = h('table', 'viz-table');
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  const corner = document.createElement('th');
  corner.scope = 'col';
  corner.textContent = 'Series';
  headRow.append(corner);

  for (const label of data.data.labels) {
    const cell = document.createElement('th');
    cell.scope = 'col';
    cell.textContent = label;
    cell.title = label;
    headRow.append(cell);
  }
  thead.append(headRow);

  const tbody = document.createElement('tbody');
  for (const series of data.data.series) {
    const row = document.createElement('tr');
    const name = document.createElement('th');
    name.scope = 'row';
    name.textContent = series.name;
    name.title = series.name;
    row.append(name);
    for (const value of series.values) {
      const cell = document.createElement('td');
      if (value === null) {
        cell.textContent = '—';
        cell.className = 'viz-null';
      } else {
        cell.textContent = formatNumber(value);
        cell.title = String(value);
      }
      row.append(cell);
    }
    tbody.append(row);
  }

  table.append(thead, tbody);
  wrap.append(table);
  root.append(wrap);
}

export function renderPlot(root: HTMLElement, args: Record<string, string>): void {
  ensureVizStyle();
  root.replaceChildren();

  const rawKind = readString(args.kind).trim().toLowerCase();
  const kind: PlotKind = rawKind === '' ? 'line' : isPlotKind(rawKind) ? rawKind : 'line';
  if (rawKind !== '' && !isPlotKind(rawKind)) {
    alertBadge(
      root,
      `Unknown chart kind "${truncate(rawKind, 24)}"`,
      `Use one of: ${PLOT_KINDS.join(', ')}.`,
    );
    return;
  }

  const dataRead = parseJsonArg(args.data, 'data');
  if (!dataRead.ok) {
    alertBadge(root, `Could not read ${dataRead.name}`, `${dataRead.name} ${dataRead.message}: ${dataRead.preview}`);
    return;
  }

  const validated = validatePlotData(dataRead.value);
  if (!validated.ok) {
    alertBadge(root, 'Invalid data', validated.message);
    return;
  }

  let title = 'Plot';
  let unit = '';
  if (typeof args.options === 'string' && args.options.trim() !== '') {
    const optionsRead = parseJsonArg(args.options, 'options');
    if (!optionsRead.ok) {
      alertBadge(
        root,
        `Could not read ${optionsRead.name}`,
        `${optionsRead.name} ${optionsRead.message}: ${optionsRead.preview}`,
      );
      return;
    }
    const options = asObject(optionsRead.value);
    if (!options) {
      alertBadge(root, 'Invalid options', 'options must be a JSON object like {"title":"Requests","unit":"req"}');
      return;
    }
    title = readString(options.title, '').trim() || title;
    unit = readString(options.unit, '').trim();
  }

  makeHead(root, title, unit || `${validated.data.series.length} series`);

  const legend = h('div', 'viz-legend');
  for (const [index, series] of validated.data.series.entries()) {
    const item = h('div', 'viz-legend-item');
    item.append(h('span', `viz-dot viz-dot-${(index % 6) + 1}`), h('span', undefined, series.name));
    legend.append(item);
  }
  root.append(legend);

  drawSvg(root, title, kind, validated);
  drawTable(root, validated);

  for (const note of validated.notes) {
    root.append(h('p', 'viz-note', note));
  }
}
