import { alertBadge, ensureVizStyle, h, makeHead, rangeControl, svg } from './dom';
import {
  compoundBalances,
  cosineForAngle,
  isSimKind,
  paramNumber,
  SIM_KINDS,
  spiroPeriod,
  spiroPoint,
  spiroPoints,
  type Point,
} from './sim-model';
import {
  asObject,
  formatCurrency,
  formatInteger,
  formatNumber,
  parseJsonArg,
  readFiniteNumber,
  readString,
  truncate,
} from './util';

export interface SimRenderer {
  refresh(): void;
  dispose(): void;
}

function contentWidth(root: HTMLElement): number {
  const width = root.clientWidth - 24;
  return Math.max(240, Math.floor(width > 0 ? width : 600));
}

function pickNumber(params: Record<string, unknown>, keys: string[]): number | null {
  for (const key of keys) {
    const value = readFiniteNumber(params[key]);
    if (value !== null) return value;
  }
  return null;
}

function accentColor(): string {
  const styles = getComputedStyle(document.documentElement);
  return styles.getPropertyValue('--primary').trim()
    || styles.getPropertyValue('--oc-primary').trim()
    || '#3b82f6';
}

function cosineSvg(angle: number): SVGSVGElement {
  const size = 200;
  const cx = 100;
  const cy = 100;
  const radius = 72;
  const chart = svg('svg', {
    viewBox: `0 0 ${size} ${size}`,
    role: 'img',
    'aria-label': `Angle of ${Math.round(angle)} degrees on a unit circle`,
  }, 'viz-chart viz-square');

  chart.append(svg('circle', { cx, cy, r: radius }, 'viz-circle'));
  chart.append(svg('line', { x1: 22, y1: cy, x2: 178, y2: cy }, 'viz-axis-line'));
  chart.append(svg('line', { x1: cx, y1: 22, x2: cx, y2: 178 }, 'viz-axis-line'));

  const radians = (angle * Math.PI) / 180;
  const px = cx + radius * Math.cos(radians);
  const py = cy - radius * Math.sin(radians);

  chart.append(svg('line', { x1: cx, y1: cy, x2: cx + radius, y2: cy }, 'viz-angle-line'));
  chart.append(svg('line', { x1: cx, y1: cy, x2: px, y2: py }, 'viz-angle-line'));

  if (angle > 0.5) {
    const arcRadius = 30;
    const ax = cx + arcRadius * Math.cos(radians);
    const ay = cy - arcRadius * Math.sin(radians);
    chart.append(svg('path', {
      d: `M ${cx + arcRadius} ${cy} A ${arcRadius} ${arcRadius} 0 0 0 ${ax} ${ay}`,
    }, 'viz-angle-arc'));

    const labelX = cx + 44 * Math.cos(radians / 2);
    const labelY = cy - 44 * Math.sin(radians / 2);
    const label = svg('text', { x: labelX, y: labelY + 3, 'text-anchor': 'middle' }, 'viz-axis');
    label.textContent = `${Math.round(angle)}°`;
    chart.append(label);
  }

  chart.append(svg('circle', { cx: px, cy: py, r: 3.2 }, 'viz-angle-point'));
  return chart;
}

function renderCosine(root: HTMLElement, params: Record<string, unknown>): void {
  const initial = paramNumber(params, 'angle', 0, 180, 1, 25);
  const head = makeHead(root, 'Cosine', '');

  const grid = h('div', 'viz-sim-grid');
  const art = h('div', 'viz-art');
  const side = h('div', 'viz-sim-side');

  const readout = h('div', 'viz-readout');
  const readoutLabel = h('span', 'viz-readout-label', 'cos θ');
  const readoutValue = h('strong', 'viz-readout-value', '');
  readout.append(readoutLabel, readoutValue);
  side.append(readout);

  rangeControl(side, {
    label: 'Angle',
    min: 0,
    max: 180,
    step: 1,
    value: initial,
    format: (value) => `${Math.round(value)}°`,
    onInput: (value) => update(value),
  });

  const prop = h('div', 'viz-prop');
  const hypotenuseFill = h('div', 'viz-track-fill');
  const adjacentFill = h('div', 'viz-track-fill');
  const hypotenuseValue = h('b', undefined, '1.00');
  const adjacentValue = h('b', undefined, '');

  const propRow = (label: string, fill: HTMLElement, value: HTMLElement): HTMLDivElement => {
    const row = h('div', 'viz-prop-row');
    const track = h('div', 'viz-track');
    track.append(fill);
    row.append(h('span', undefined, label), track, value);
    return row;
  };

  hypotenuseFill.style.width = '100%';
  prop.append(
    propRow('hypotenuse', hypotenuseFill, hypotenuseValue),
    propRow('adjacent', adjacentFill, adjacentValue),
  );
  side.append(prop);

  grid.append(art, side);
  root.append(grid);

  function update(angle: number): void {
    const cosine = cosineForAngle(angle);
    head.setValue(`${Math.round(angle)}°`);
    readoutValue.textContent = cosine.toFixed(2);
    art.replaceChildren(cosineSvg(angle));
    adjacentFill.style.width = `${Math.abs(cosine) * 100}%`;
    adjacentFill.classList.toggle('is-negative', cosine < 0);
    adjacentValue.textContent = cosine.toFixed(2);
  }

  update(initial);
}

function renderSpirograph(root: HTMLElement, params: Record<string, unknown>): SimRenderer {
  const initialRing = paramNumber(
    { ...params, ring: pickNumber(params, ['ring', 'R', 'ringRadius']) },
    'ring', 10, 120, 1, 93,
  );
  const initialRolling = paramNumber(
    { ...params, rolling: pickNumber(params, ['rolling', 'r', 'rollingRadius']) },
    'rolling', 5, 60, 1, 36,
  );
  const initialPen = paramNumber(
    { ...params, pen: pickNumber(params, ['pen', 'd', 'penDistance']) },
    'pen', 0, 90, 1, 88,
  );
  const initialSpeed = paramNumber(
    { ...params, speed: pickNumber(params, ['speed']) },
    'speed', 0, 100, 1, 60,
  );

  let ring = initialRing;
  let rolling = initialRolling;
  let pen = initialPen;
  let speed = initialSpeed;

  const head = makeHead(root, 'Spirograph', `${ring} / ${rolling} / ${pen}`);

  const wrap = h('div', 'viz-canvas-wrap');
  const canvas = document.createElement('canvas');
  canvas.className = 'viz-canvas';
  wrap.append(canvas);
  root.append(wrap);

  const buttons = h('div', 'viz-row');
  const pauseButton = h('button', 'viz-btn', 'Pause');
  pauseButton.type = 'button';
  const restartButton = h('button', 'viz-btn', 'Restart');
  restartButton.type = 'button';
  buttons.append(pauseButton, restartButton);
  root.append(buttons);

  const sliders = h('div', 'viz-sliders');
  root.append(sliders);

  const CSS_HEIGHT = 190;
  let animating = true;
  let pausedFull = false;
  let raf = 0;
  let lastTs = 0;
  let t = spiroPeriod(initialRing, initialRolling) * 0.12;
  let prevT = t;
  let prevPoint: Point | null = null;
  let strokeColor = accentColor();
  let lastWidth = 0;

  interface CanvasFrame {
    ctx: CanvasRenderingContext2D;
    width: number;
    height: number;
    project: (point: Point) => Point;
  }

  function prepareCanvas(): CanvasFrame | null {
    const width = Math.max(120, Math.floor(wrap.clientWidth || 320));
    const height = CSS_HEIGHT;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const maxExtent = Math.max(1, Math.abs(ring - rolling) + pen);
    const scale = (Math.min(width, height) / 2 - 14) / maxExtent;
    const cx = width / 2;
    const cy = height / 2;
    return {
      ctx,
      width,
      height,
      project: (point: Point) => ({ x: cx + point.x * scale, y: cy + point.y * scale }),
    };
  }

  function paintTrace(tMax: number): void {
    const frame = prepareCanvas();
    if (!frame) return;
    const { ctx, width, height, project } = frame;
    ctx.clearRect(0, 0, width, height);
    if (tMax <= 0.0001) {
      prevPoint = project(spiroPoint(0, ring, rolling, pen));
      prevT = 0;
      return;
    }
    const steps = Math.min(30000, Math.max(2, Math.ceil(tMax * 60)));
    const points = spiroPoints(tMax, ring, rolling, pen, steps);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.3;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (const [index, point] of points.entries()) {
      const projected = project(point);
      if (index === 0) ctx.moveTo(projected.x, projected.y);
      else ctx.lineTo(projected.x, projected.y);
    }
    ctx.stroke();
    const last = points[points.length - 1];
    prevPoint = last ? project(last) : null;
    prevT = tMax;
  }

  function frame(ts: number): void {
    if (!animating) return;
    const prepared = prepareCanvas();
    if (!prepared) {
      raf = requestAnimationFrame(frame);
      return;
    }
    const dt = lastTs === 0 ? 1 / 60 : Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    t += dt * (speed / 100) * 8;

    const period = spiroPeriod(ring, rolling);
    if (t >= period) {
      t = 0;
      prevT = 0;
      prevPoint = null;
      prepared.ctx.clearRect(0, 0, prepared.width, prepared.height);
    }

    const point = prepared.project(spiroPoint(t, ring, rolling, pen));
    if (prevPoint) {
      const span = Math.max(0, t - prevT);
      const pieces = Math.min(10, Math.max(1, Math.ceil(span / 0.08)));
      prepared.ctx.strokeStyle = strokeColor;
      prepared.ctx.lineWidth = 1.3;
      prepared.ctx.lineCap = 'round';
      prepared.ctx.beginPath();
      prepared.ctx.moveTo(prevPoint.x, prevPoint.y);
      for (let piece = 1; piece <= pieces; piece += 1) {
        const step = prepared.project(spiroPoint(prevT + (span * piece) / pieces, ring, rolling, pen));
        prepared.ctx.lineTo(step.x, step.y);
      }
      prepared.ctx.stroke();
    }
    prevPoint = point;
    prevT = t;
    raf = requestAnimationFrame(frame);
  }

  function startLoop(): void {
    if (raf !== 0) return;
    lastTs = 0;
    raf = requestAnimationFrame(frame);
  }

  function stopLoop(): void {
    if (raf !== 0) cancelAnimationFrame(raf);
    raf = 0;
    lastTs = 0;
  }

  function setAnimating(next: boolean): void {
    animating = next;
    pauseButton.textContent = next ? 'Pause' : 'Resume';
    if (next) {
      pausedFull = false;
      paintTrace(t);
      startLoop();
    } else {
      stopLoop();
      pausedFull = false;
    }
  }

  function paramChanged(): void {
    head.setValue(`${ring} / ${rolling} / ${pen}`);
    t = 0;
    prevT = 0;
    prevPoint = null;
    if (animating) {
      const prepared = prepareCanvas();
      if (prepared) prepared.ctx.clearRect(0, 0, prepared.width, prepared.height);
    } else {
      pausedFull = true;
      paintTrace(spiroPeriod(ring, rolling));
    }
  }

  pauseButton.addEventListener('click', () => {
    setAnimating(!animating);
  });

  restartButton.addEventListener('click', () => {
    t = 0;
    prevT = 0;
    prevPoint = null;
    pausedFull = false;
    strokeColor = accentColor();
    if (!animating) {
      animating = true;
      pauseButton.textContent = 'Pause';
    }
    const prepared = prepareCanvas();
    if (prepared) prepared.ctx.clearRect(0, 0, prepared.width, prepared.height);
    startLoop();
  });

  rangeControl(sliders, {
    label: 'Ring radius',
    min: 10,
    max: 120,
    step: 1,
    value: initialRing,
    format: (value) => `${Math.round(value)}`,
    onInput: (value) => {
      ring = value;
      paramChanged();
    },
  });

  rangeControl(sliders, {
    label: 'Rolling radius',
    min: 5,
    max: 60,
    step: 1,
    value: initialRolling,
    format: (value) => `${Math.round(value)}`,
    onInput: (value) => {
      rolling = value;
      paramChanged();
    },
  });

  rangeControl(sliders, {
    label: 'Pen distance',
    min: 0,
    max: 90,
    step: 1,
    value: initialPen,
    format: (value) => `${Math.round(value)}`,
    onInput: (value) => {
      pen = value;
      paramChanged();
    },
  });

  rangeControl(sliders, {
    label: 'Speed',
    min: 0,
    max: 100,
    step: 1,
    value: initialSpeed,
    format: (value) => `${Math.round(value)}%`,
    onInput: (value) => {
      speed = value;
    },
  });

  lastWidth = wrap.clientWidth;
  const resizeObserver = new ResizeObserver(() => {
    const width = wrap.clientWidth;
    if (!width || Math.abs(width - lastWidth) < 1) return;
    lastWidth = width;
    t = 0;
    prevT = 0;
    prevPoint = null;
    if (animating) {
      const prepared = prepareCanvas();
      if (prepared) prepared.ctx.clearRect(0, 0, prepared.width, prepared.height);
    } else {
      paintTrace(pausedFull ? spiroPeriod(ring, rolling) : t);
    }
  });
  resizeObserver.observe(wrap);

  paintTrace(t);
  startLoop();

  return {
    refresh() {
      strokeColor = accentColor();
      if (animating) paintTrace(t);
      else paintTrace(pausedFull ? spiroPeriod(ring, rolling) : t);
    },
    dispose() {
      animating = false;
      stopLoop();
      resizeObserver.disconnect();
    },
  };
}

function drawCompoundChart(root: HTMLElement, balances: number[], years: number): void {
  const width = contentWidth(root);
  const height = 148;
  const left = 54;
  const right = 12;
  const top = 10;
  const bottom = 22;
  const plotWidth = Math.max(10, width - left - right);
  const plotHeight = Math.max(10, height - top - bottom);

  let min = Math.min(...balances);
  let max = Math.max(...balances);
  if (max - min < 1e-9) {
    const pad = Math.abs(min) * 0.02 || 1;
    min -= pad;
    max += pad;
  } else {
    const pad = (max - min) * 0.08;
    min -= pad;
    max += pad;
  }
  min = Math.max(0, min);

  const xFor = (year: number): number => left + (year * plotWidth) / Math.max(1, years);
  const yFor = (value: number): number => top + (1 - (value - min) / (max - min || 1)) * plotHeight;

  const chart = svg('svg', {
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    role: 'img',
    'aria-label': `Balance over ${years} years`,
  }, 'viz-chart');

  for (const fraction of [0.25, 0.5, 0.75]) {
    chart.append(svg('line', {
      x1: left,
      x2: left + plotWidth,
      y1: top + plotHeight * fraction,
      y2: top + plotHeight * fraction,
    }, 'viz-grid'));
  }

  const maxLabel = svg('text', { x: left - 8, y: top + 4, 'text-anchor': 'end' }, 'viz-axis');
  maxLabel.textContent = formatCurrency(max);
  const minLabel = svg('text', { x: left - 8, y: top + plotHeight + 4, 'text-anchor': 'end' }, 'viz-axis');
  minLabel.textContent = formatCurrency(min);
  chart.append(maxLabel, minLabel);

  const points = balances.map((value, year) => ({ x: xFor(year), y: yFor(value) }));
  if (points.length >= 2) {
    const areaPoints = [
      ...points.map((point) => `${point.x},${point.y}`),
      `${points[points.length - 1]?.x ?? left + plotWidth},${top + plotHeight}`,
      `${points[0]?.x ?? left},${top + plotHeight}`,
    ].join(' ');
    chart.append(svg('polygon', { points: areaPoints }, 'viz-area viz-fill-accent'));
    chart.append(svg('polyline', {
      points: points.map((point) => `${point.x},${point.y}`).join(' '),
    }, 'viz-line viz-stroke-accent'));
  }

  const first = svg('text', { x: left, y: height - 6, 'text-anchor': 'start' }, 'viz-axis');
  first.textContent = '0';
  const last = svg('text', { x: left + plotWidth, y: height - 6, 'text-anchor': 'end' }, 'viz-axis');
  last.textContent = `${years} yr`;
  chart.append(first, last);

  root.append(chart);
}

function renderCompoundInterest(root: HTMLElement, params: Record<string, unknown>): void {
  const initialPrincipal = paramNumber(params, 'principal', 100, 100000, 100, 5000);
  const initialRate = paramNumber(
    { ...params, rate: pickNumber(params, ['rate', 'ratePercent', 'interestRate']) },
    'rate', 0, 20, 0.5, 7,
  );
  const initialYears = paramNumber(params, 'years', 1, 50, 1, 10);

  let principal = initialPrincipal;
  let rate = initialRate;
  let years = initialYears;

  const head = makeHead(root, 'Compound interest', '');

  const chartWrap = h('div', 'viz-chart-wrap');
  root.append(chartWrap);

  const stat = h('div', 'viz-stat');
  const statNumber = h('div', 'viz-stat-number', '');
  const statCaption = h('div', 'viz-stat-caption', '');
  stat.append(statNumber, statCaption);
  root.append(stat);

  const sliders = h('div', 'viz-sliders');
  root.append(sliders);

  function update(): void {
    const balances = compoundBalances(principal, rate, years);
    const final = balances[balances.length - 1] ?? principal;
    head.setValue(`${formatNumber(rate)}% / yr`);
    chartWrap.replaceChildren();
    drawCompoundChart(chartWrap, balances, Math.round(years));
    statNumber.textContent = formatCurrency(final);
    statCaption.textContent = `balance after ${Math.round(years)} years · ${formatCurrency(principal)} invested`;
    statCaption.title = `${formatInteger(Math.round(years))} years at ${formatNumber(rate)}%`;
  }

  rangeControl(sliders, {
    label: 'Principal',
    min: 100,
    max: 100000,
    step: 100,
    value: initialPrincipal,
    format: (value) => formatCurrency(value),
    onInput: (value) => {
      principal = value;
      update();
    },
  });

  rangeControl(sliders, {
    label: 'Yearly rate',
    min: 0,
    max: 20,
    step: 0.5,
    value: initialRate,
    format: (value) => `${formatNumber(value)}%`,
    onInput: (value) => {
      rate = value;
      update();
    },
  });

  rangeControl(sliders, {
    label: 'Years',
    min: 1,
    max: 50,
    step: 1,
    value: initialYears,
    format: (value) => `${Math.round(value)} yr`,
    onInput: (value) => {
      years = value;
      update();
    },
  });

  update();
}

export function renderSim(root: HTMLElement, args: Record<string, string>): SimRenderer | null {
  ensureVizStyle();
  root.replaceChildren();

  const rawKind = readString(args.kind).trim().toLowerCase();
  if (!rawKind || !isSimKind(rawKind)) {
    alertBadge(
      root,
      rawKind ? `Unknown simulation "${truncate(rawKind, 24)}"` : 'Simulation kind is missing',
      `Use one of: ${SIM_KINDS.join(', ')}.`,
    );
    return null;
  }

  let params: Record<string, unknown> = {};
  if (typeof args.params === 'string' && args.params.trim() !== '') {
    const parsed = parseJsonArg(args.params, 'params');
    if (!parsed.ok) {
      alertBadge(root, `Could not read ${parsed.name}`, `${parsed.name} ${parsed.message}: ${parsed.preview}`);
      return null;
    }
    const object = asObject(parsed.value);
    if (!object) {
      alertBadge(root, 'Invalid params', 'params must be a JSON object of slider seeds');
      return null;
    }
    params = object;
  }

  if (rawKind === 'cosine') {
    renderCosine(root, params);
    return { refresh() {}, dispose() {} };
  }
  if (rawKind === 'spirograph') {
    return renderSpirograph(root, params);
  }
  renderCompoundInterest(root, params);
  return { refresh() {}, dispose() {} };
}
