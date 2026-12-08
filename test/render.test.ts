import { afterAll, describe, expect, test } from 'bun:test';
import { Window } from 'happy-dom';

const window = new Window({ url: 'http://localhost/' });
const globals = globalThis as unknown as Record<string, unknown>;
globals.window = window;
globals.document = window.document;
globals.HTMLElement = window.HTMLElement;
globals.HTMLStyleElement = window.HTMLStyleElement;
globals.SVGElement = window.SVGElement;
globals.Node = window.Node;
globals.Event = window.Event;
globals.ResizeObserver = window.ResizeObserver;
globals.requestAnimationFrame = window.requestAnimationFrame.bind(window);
globals.cancelAnimationFrame = window.cancelAnimationFrame.bind(window);
globals.getComputedStyle = window.getComputedStyle.bind(window);

const { renderPlot } = await import('../lib/plot');
const { renderDiagram } = await import('../lib/diagram');
const { renderSim } = await import('../lib/sim');

function mount(): HTMLElement {
  const root = window.document.createElement('div');
  root.style.padding = '12px';
  window.document.body.append(root);
  return root as unknown as HTMLElement;
}

function input(root: HTMLElement, index: number): HTMLInputElement {
  const slider = root.querySelectorAll('input[type="range"]')[index];
  if (!slider) throw new Error(`missing slider ${index}`);
  return slider as HTMLInputElement;
}

afterAll(() => {
  window.close();
});

describe('rendering in a DOM', () => {
  test('Plot draws a legend, a chart and a data table', () => {
    const root = mount();
    renderPlot(root, {
      kind: 'bar',
      data: JSON.stringify({
        labels: ['Mon', 'Tue', 'Wed'],
        series: [
          { name: 'Requests', values: [12, null, 30] },
          { name: 'Errors', values: [1, 2, 3] },
        ],
      }),
      options: JSON.stringify({ title: 'Traffic', unit: 'req' }),
    });

    expect(root.querySelector('svg')).not.toBeNull();
    expect(root.querySelectorAll('svg rect').length).toBeGreaterThan(0);
    expect(root.querySelectorAll('.viz-dot').length).toBe(2);
    expect(root.querySelectorAll('table tbody tr').length).toBe(2);
    expect(root.textContent).toContain('Traffic');
    expect(root.textContent).toContain('req');
    expect(root.textContent).toContain('Mon');
    expect(root.textContent).toContain('Wed');
  });

  test('Plot turns a broken argument into a badge with the first 80 characters', () => {
    const root = mount();
    const broken = `{not json ${'x'.repeat(120)}`;
    renderPlot(root, { kind: 'line', data: broken });

    expect(root.querySelector('svg')).toBeNull();
    expect(root.textContent).toContain('data');
    expect(root.textContent).toContain(broken.slice(0, 80));
    expect(root.textContent).not.toContain(broken.slice(0, 81));
  });

  test('Diagram draws five boxes, four arrows, and warns about an unknown edge node', () => {
    const root = mount();
    renderDiagram(root, {
      spec: JSON.stringify({
        direction: 'row',
        nodes: ['chat', 'host', 'sdk', 'svc', 'disk'].map((id) => ({ id, label: id })),
        edges: [
          { from: 'chat', to: 'host', label: 'HTTP' },
          { from: 'host', to: 'missing', label: 'lost' },
        ],
      }),
    });

    expect(root.querySelectorAll('svg rect.viz-node-box').length).toBe(5);
    expect(root.querySelectorAll('svg path.viz-edge').length).toBe(1);
    expect(root.querySelectorAll('svg polygon.viz-arrow-head').length).toBe(1);
    expect(root.textContent).toContain('HTTP');
    expect(root.textContent).toContain('missing');
    expect(root.querySelector('[data-tone="warning"]')).not.toBeNull();
    const chart = root.querySelector('svg.viz-diagram');
    expect(chart?.getAttribute('viewBox')).toMatch(/^0 0 \d+ \d+$/);
  });

  test('Diagram turns a broken argument into a badge with the first 80 characters', () => {
    const root = mount();
    const broken = `{not json ${'x'.repeat(120)}`;
    renderDiagram(root, { spec: broken });

    expect(root.querySelector('svg')).toBeNull();
    expect(root.textContent).toContain(broken.slice(0, 80));
    expect(root.textContent).not.toContain(broken.slice(0, 81));
  });

  test('Diagram draws a box that has no sub line shorter than one that has', () => {
    const root = mount();
    renderDiagram(root, {
      spec: JSON.stringify({
        direction: 'column',
        nodes: [{ id: 'a', label: 'Plain' }, { id: 'b', label: 'With sub', sub: 'a second line' }],
        edges: [{ from: 'a', to: 'b', label: 'then' }],
      }),
    });
    const heights = [...root.querySelectorAll('svg rect.viz-node-box')].map((el) => Number(el.getAttribute('height')));
    expect(heights[0]!).toBeLessThan(heights[1]!);
  });

  test('Cosine redraws its value when the slider moves', () => {
    const root = mount();
    const renderer = renderSim(root, { kind: 'cosine', params: '{"angle":25}' });
    const value = root.querySelector('.viz-readout-value');

    expect(value?.textContent).toBe('0.91');

    const slider = input(root, 0);
    slider.value = '90';
    slider.dispatchEvent(new window.Event('input', { bubbles: true }) as unknown as Event);
    expect(root.querySelector('.viz-readout-value')?.textContent).toBe('0.00');

    slider.value = '180';
    slider.dispatchEvent(new window.Event('input', { bubbles: true }) as unknown as Event);
    expect(root.querySelector('.viz-readout-value')?.textContent).toBe('-1.00');

    slider.value = '0';
    slider.dispatchEvent(new window.Event('input', { bubbles: true }) as unknown as Event);
    expect(root.querySelector('.viz-readout-value')?.textContent).toBe('1.00');
    renderer?.dispose();
  });

  test('Spirograph mounts the canvas, buttons and four sliders', () => {
    const root = mount();
    const renderer = renderSim(root, {
      kind: 'spirograph',
      params: '{"ring":93,"rolling":36,"pen":88,"speed":60}',
    });

    expect(root.querySelector('canvas')).not.toBeNull();
    expect(root.querySelectorAll('button[type="button"]').length).toBe(2);
    expect(root.querySelectorAll('input[type="range"]').length).toBe(4);
    expect(root.textContent).toContain('93 / 36 / 88');
    renderer?.dispose();
  });

  test('Compound interest draws a chart and a final value', () => {
    const root = mount();
    const renderer = renderSim(root, {
      kind: 'compound-interest',
      params: '{"principal":1000,"rate":0,"years":10}',
    });

    expect(root.querySelector('svg')).not.toBeNull();
    expect(root.querySelector('.viz-stat-number')?.textContent?.trim().length).toBeGreaterThan(0);
    expect(root.querySelectorAll('input[type="range"]').length).toBe(3);
    expect(root.textContent).toContain('10 years');
    renderer?.dispose();
  });

  test('Unknown simulation kind names the valid kinds', () => {
    const root = mount();
    renderSim(root, { kind: 'orbits', params: '{}' });
    expect(root.textContent).toContain('orbits');
    expect(root.textContent).toContain('cosine');
    expect(root.textContent).toContain('spirograph');
    expect(root.textContent).toContain('compound-interest');
  });
});

test('Diagram kinds tint boxes, sub lines render, and emphasis shows', () => {
  const root = mount();
  renderDiagram(root, {
    spec: JSON.stringify({
      direction: 'row',
      nodes: [
        { id: 'a', label: 'Transform', sub: 'the mechanism', kind: 'transform', emphasized: true },
        { id: 'b', label: 'Alt path', kind: 'alt' },
        { id: 'c', label: 'Outcome', kind: 'success' },
      ],
      edges: [
        { from: 'a', to: 'b', label: 'tries', muted: true },
        { from: 'b', to: 'c', label: 'yields' },
      ],
    }),
  });

  const kinds = [...root.querySelectorAll('svg g.viz-node')].map((el) => el.getAttribute('data-kind'));
  expect(kinds).toEqual(['transform', 'alt', 'success']);
  expect(root.querySelectorAll('svg g.viz-node[data-emphasized]').length).toBe(1);
  expect(root.querySelector('svg text.viz-text-label[data-strong]')?.textContent).toBe('Transform');
  expect(root.textContent).toContain('the mechanism');

  const links = [...root.querySelectorAll('svg g.viz-link')];
  expect(links).toHaveLength(2);
  expect(links[0]!.hasAttribute('data-muted')).toBe(true);
  expect(links[1]!.hasAttribute('data-muted')).toBe(false);
  // A label sits over its arrow, as text inside the arrow's group so it fades with it.
  expect(links[1]!.querySelector('text.viz-text-edge')?.textContent).toBe('yields');
  expect(links[0]!.querySelector('path.viz-edge')?.getAttribute('d')).toMatch(/^M[\d.-]+ [\d.-]+/);
});
