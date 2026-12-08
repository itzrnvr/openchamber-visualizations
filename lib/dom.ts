import { mountBadge } from '@openchamber/sdk/ui';

export const SVG_NS = 'http://www.w3.org/2000/svg';

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function svg<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {},
  className?: string,
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
  if (className) node.setAttribute('class', className);
  return node;
}

export interface Head {
  el: HTMLDivElement;
  setValue(value: string): void;
}

/** Title bar: text on the left, one value on the right. */
export function makeHead(parent: HTMLElement, title: string, value = ''): Head {
  const el = h('div', 'viz-head');
  const titleEl = h('div', 'viz-title', title);
  const valueEl = h('div', 'viz-head-value', value);
  el.append(titleEl, valueEl);
  parent.append(el);
  return {
    el,
    setValue(next: string) {
      valueEl.textContent = next;
    },
  };
}

export function alertBadge(parent: HTMLElement, label: string, detail?: string): void {
  const alert = h('div', 'viz-alert');
  mountBadge(alert, { label, tone: 'warning' });
  if (detail) alert.append(h('div', 'viz-alert-detail', detail));
  parent.append(alert);
}

export interface RangeOptions {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  format: (value: number) => string;
  onInput: (value: number) => void;
}

export interface RangeControl {
  input: HTMLInputElement;
  setValue(value: number): void;
}

export function rangeControl(parent: HTMLElement, options: RangeOptions): RangeControl {
  const wrap = h('div', 'viz-control');
  const top = h('div', 'viz-control-top');
  const label = h('span', undefined, options.label);
  const value = h('b', undefined, options.format(options.value));
  top.append(label, value);

  const input = document.createElement('input');
  input.type = 'range';
  input.className = 'viz-range';
  input.min = String(options.min);
  input.max = String(options.max);
  input.step = String(options.step);
  input.value = String(options.value);
  input.setAttribute('aria-label', options.label);
  input.addEventListener('input', () => {
    const next = Number(input.value);
    value.textContent = options.format(next);
    options.onInput(next);
  });

  wrap.append(top, input);
  parent.append(wrap);

  return {
    input,
    setValue(next: number) {
      input.value = String(next);
      value.textContent = options.format(next);
    },
  };
}

let styleInstalled = false;

export function ensureVizStyle(): void {
  if (styleInstalled || document.getElementById('viz-style')) {
    styleInstalled = true;
    return;
  }
  const style = document.createElement('style');
  style.id = 'viz-style';
  style.textContent = VIZ_CSS;
  document.head.append(style);
  styleInstalled = true;
}

const VIZ_CSS = `
:root {
  --viz-border: var(--interactive-border, var(--oc-border, color-mix(in srgb, currentColor 22%, transparent)));
  --viz-fg: var(--surface-foreground, var(--oc-fg, inherit));
  --viz-muted: var(--surface-muted-foreground, var(--oc-muted, #71717a));
  --viz-bg: var(--surface-background, var(--oc-bg, transparent));
  --viz-elevated: var(--surface-elevated, var(--oc-elevated, transparent));
  --viz-hover: var(--interactive-hover, var(--oc-hover, transparent));
  --viz-accent: var(--primary, var(--oc-primary, #3b82f6));
  --viz-c1: var(--chart-1, var(--primary, #3b82f6));
  --viz-c2: var(--chart-2, var(--status-success, #16a34a));
  --viz-c3: var(--chart-3, var(--status-warning, #d97706));
  --viz-c4: var(--chart-4, var(--status-info, #0284c7));
  --viz-c5: var(--chart-5, var(--status-error, #dc2626));
  --viz-c6: var(--chart-6, #8b5cf6);
  --viz-transform: #0d9488;
  --viz-transform: light-dark(#0d8577, #4cc2b1);
  --viz-alt: #8b5cf6;
  --viz-alt: light-dark(#6a58e6, #a79bff);
}

#root {
  box-sizing: border-box;
  padding: 12px;
  color: var(--viz-fg);
  font-family: var(--font-sans, inherit);
  font-size: 0.875rem;
  line-height: 1.45;
  background: transparent;
}

#root *,
#root *::before,
#root *::after {
  box-sizing: border-box;
}

.viz-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin: 0 0 8px;
  min-height: 18px;
}

.viz-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.viz-head-value {
  flex: none;
  color: var(--viz-muted);
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.viz-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin: 0 0 6px;
  color: var(--viz-muted);
  font-size: 0.75rem;
}

.viz-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.viz-legend-item span:last-child {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.viz-dot {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 50%;
}

.viz-dot-1 { background: var(--viz-c1); }
.viz-dot-2 { background: var(--viz-c2); }
.viz-dot-3 { background: var(--viz-c3); }
.viz-dot-4 { background: var(--viz-c4); }
.viz-dot-5 { background: var(--viz-c5); }
.viz-dot-6 { background: var(--viz-c6); }

.viz-chart {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.viz-axis {
  fill: var(--viz-muted);
  font-family: var(--font-sans, inherit);
  font-size: 10px;
  font-variant-numeric: tabular-nums;
}

.viz-grid {
  stroke: var(--viz-border);
  stroke-width: 1;
  opacity: 0.45;
}

.viz-axis-line {
  stroke: var(--viz-border);
  stroke-width: 1;
  opacity: 0.9;
}

.viz-stroke-1 { stroke: var(--viz-c1); }
.viz-stroke-2 { stroke: var(--viz-c2); }
.viz-stroke-3 { stroke: var(--viz-c3); }
.viz-stroke-4 { stroke: var(--viz-c4); }
.viz-stroke-5 { stroke: var(--viz-c5); }
.viz-stroke-6 { stroke: var(--viz-c6); }

.viz-fill-1 { fill: var(--viz-c1); }
.viz-fill-2 { fill: var(--viz-c2); }
.viz-fill-3 { fill: var(--viz-c3); }
.viz-fill-4 { fill: var(--viz-c4); }
.viz-fill-5 { fill: var(--viz-c5); }
.viz-fill-6 { fill: var(--viz-c6); }

.viz-line {
  fill: none;
  stroke-width: 1.8;
  stroke-linejoin: round;
  stroke-linecap: round;
}

.viz-area {
  stroke: none;
  fill-opacity: 0.15;
}

.viz-bar {
  stroke: none;
}

.viz-dot-point {
  stroke: var(--viz-bg);
  stroke-width: 1;
}

.viz-table-wrap {
  margin-top: 10px;
  padding-top: 6px;
  border-top: 1px solid var(--viz-border);
  overflow-x: auto;
  max-width: 100%;
}

.viz-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.viz-table th,
.viz-table td {
  padding: 3px 8px;
  border-bottom: 1px solid color-mix(in srgb, var(--viz-border) 55%, transparent);
  text-align: right;
}

.viz-table thead th {
  color: var(--viz-muted);
  font-weight: 500;
}

.viz-table th:first-child,
.viz-table td:first-child {
  position: sticky;
  left: 0;
  z-index: 1;
  max-width: 130px;
  overflow: hidden;
  text-overflow: ellipsis;
  background: var(--viz-bg);
  text-align: left;
}

.viz-table tbody th {
  font-weight: 500;
  color: var(--viz-fg);
}

.viz-table tbody tr:last-child th,
.viz-table tbody tr:last-child td {
  border-bottom: 0;
}

.viz-null {
  color: var(--viz-muted);
  opacity: 0.6;
}

.viz-alert {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 2px 0 8px;
  padding: 8px 10px;
  border: 1px solid var(--viz-border);
  border-radius: 8px;
}

.viz-alert-detail {
  max-width: 100%;
  color: var(--viz-muted);
  font-family: var(--font-mono, monospace);
  font-size: 0.7rem;
  overflow-wrap: anywhere;
}

.viz-control {
  margin: 7px 0;
}

.viz-control-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 2px;
  color: var(--viz-muted);
  font-size: 0.75rem;
}

.viz-control-top b {
  color: var(--viz-fg);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.viz-range {
  width: 100%;
  height: 18px;
  margin: 0;
  background: transparent;
  accent-color: var(--viz-accent);
  cursor: pointer;
}

.viz-btn {
  font: inherit;
  font-size: 0.75rem;
  line-height: 1;
  padding: 6px 10px;
  border: 1px solid var(--viz-border);
  border-radius: 6px;
  background: var(--viz-elevated);
  color: var(--viz-fg);
  cursor: pointer;
}

.viz-btn:hover {
  background: var(--viz-hover);
}

.viz-btn:focus-visible {
  outline: 2px solid var(--viz-accent);
  outline-offset: 2px;
}

.viz-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.viz-sim-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 16px;
  align-items: start;
}

.viz-art {
  min-width: 0;
}

.viz-art svg {
  display: block;
  width: 100%;
  height: auto;
  max-height: 220px;
  margin: 0 auto;
}

.viz-square {
  max-width: 220px;
}

.viz-readout {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 0 0 2px;
}

.viz-readout-label {
  color: var(--viz-muted);
  font-size: 0.75rem;
}

.viz-readout-value {
  font-size: 1.3rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.viz-prop {
  display: grid;
  gap: 6px;
  margin-top: 10px;
}

.viz-prop-row {
  display: grid;
  grid-template-columns: 74px minmax(0, 1fr) 48px;
  align-items: center;
  gap: 8px;
  color: var(--viz-muted);
  font-size: 0.72rem;
}

.viz-prop-row b {
  color: var(--viz-fg);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.viz-track {
  height: 6px;
  border-radius: 3px;
  background: color-mix(in srgb, var(--viz-border) 55%, transparent);
  overflow: hidden;
}

.viz-track-fill {
  height: 100%;
  border-radius: 3px;
  background: var(--viz-accent);
  transition: width 0.1s linear;
}

.viz-track-fill.is-negative {
  background: var(--status-warning, #d97706);
}

.viz-canvas-wrap {
  width: 100%;
  border: 1px solid var(--viz-border);
  border-radius: 8px;
  background: var(--viz-bg);
  overflow: hidden;
}

.viz-canvas {
  display: block;
  width: 100%;
  height: 190px;
}

.viz-sliders {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 16px;
  margin-top: 2px;
}

.viz-stat {
  margin-top: 8px;
}

.viz-stat-number {
  font-size: 1.55rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}

.viz-stat-caption {
  margin-top: 2px;
  color: var(--viz-muted);
  font-size: 0.75rem;
}

.viz-circle {
  fill: none;
  stroke: var(--viz-border);
  stroke-width: 1;
  opacity: 0.8;
}

.viz-angle-line {
  stroke: var(--viz-accent);
  stroke-width: 2;
  stroke-linecap: round;
  fill: none;
}

.viz-angle-arc {
  fill: none;
  stroke: var(--viz-accent);
  stroke-width: 1.5;
  opacity: 0.8;
}

.viz-angle-point {
  fill: var(--viz-accent);
}

.viz-fill-accent {
  fill: var(--viz-accent);
}

.viz-stroke-accent {
  stroke: var(--viz-accent);
}

.viz-diagram {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.viz-diagram-frame {
  position: relative;
}

/* An arrow and its head take one colour, so a muted link fades as a whole. */
.viz-link {
  --viz-link: color-mix(in srgb, var(--oc-fg, currentColor) 38%, transparent);
}

.viz-link[data-muted] {
  --viz-link: color-mix(in srgb, var(--oc-fg, currentColor) 19%, transparent);
}

.viz-edge {
  fill: none;
  stroke: var(--viz-link);
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.viz-arrow-head {
  fill: var(--viz-link);
  stroke: var(--viz-link);
  stroke-width: 1;
  stroke-linejoin: round;
}

.viz-text {
  font-family: var(--font-sans, inherit);
}

.viz-text-label {
  fill: var(--oc-fg, currentColor);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: -0.006em;
}

.viz-text-sub {
  fill: var(--oc-muted, #71717a);
  font-size: 11px;
  font-weight: 450;
}

.viz-text-edge {
  fill: color-mix(in srgb, var(--oc-fg, currentColor) 55%, var(--oc-muted, #71717a));
  font-size: 10.5px;
  font-weight: 450;
}

.viz-link[data-muted] .viz-text-edge {
  fill: color-mix(in srgb, var(--oc-muted, #71717a) 75%, transparent);
}

/* A box carries its kind as a thin tinted edge and a faint fill; the text stays in the theme's own colours. */
.viz-node {
  --viz-kind: var(--oc-fg, currentColor);
}

.viz-node[data-kind="transform"] { --viz-kind: var(--viz-transform, #0d9488); }
.viz-node[data-kind="alt"] { --viz-kind: var(--viz-alt, #8b5cf6); }
.viz-node[data-kind="success"] { --viz-kind: var(--oc-success, var(--status-success, #16a34a)); }
.viz-node[data-kind="warning"] { --viz-kind: var(--oc-warning, var(--status-warning, #d97706)); }
.viz-node[data-kind="danger"] { --viz-kind: var(--oc-error, var(--status-error, #dc2626)); }

.viz-node-box {
  fill: color-mix(in srgb, var(--viz-kind) 7%, transparent);
  stroke: color-mix(in srgb, var(--viz-kind) 46%, transparent);
  stroke-width: 1;
}

.viz-node[data-kind="neutral"] .viz-node-box {
  fill: color-mix(in srgb, var(--viz-kind) 4%, transparent);
  stroke: color-mix(in srgb, var(--viz-kind) 17%, transparent);
}

.viz-node[data-emphasized] .viz-node-box {
  fill: color-mix(in srgb, var(--viz-kind) 14%, transparent);
  stroke: color-mix(in srgb, var(--viz-kind) 92%, transparent);
  stroke-width: 1.5;
}

.viz-text-label[data-strong] {
  font-weight: 650;
}

.viz-note {
  margin: 4px 0 0;
  color: var(--viz-muted);
  font-size: 0.72rem;
}

@media (max-width: 520px) {
  .viz-sim-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }

  .viz-sliders {
    grid-template-columns: minmax(0, 1fr);
  }
}
`;
