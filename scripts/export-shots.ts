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
const document = window.document;
const body = document.body;

const { renderDiagram } = await import('../lib/diagram');
const { renderPlot } = await import('../lib/plot');

const story = {
  direction: 'row',
  nodes: [
    { id: 'agent', label: 'Agent writes block', sub: 'valid intent', kind: 'neutral' },
    { id: 'paren', label: 'One ) missing', sub: 'the cascade begins', kind: 'danger' },
    { id: 'fix', label: 'closeDanglingCalls', sub: 'PR #7971', kind: 'transform', emphasized: true },
    { id: 'hint', label: 'Hint card', sub: 'one clear error', kind: 'success' },
  ],
  edges: [
    { from: 'agent', to: 'paren', label: 'one char off', muted: true },
    { from: 'paren', to: 'fix', label: 'diagnosed' },
    { from: 'fix', to: 'hint', label: 'ships' },
  ],
};

const palette = {
  direction: 'row',
  nodes: [
    { id: 'base', label: 'Neutral', sub: 'baseline', kind: 'neutral' },
    { id: 'mech', label: 'Transform', sub: 'the mechanism', kind: 'transform', emphasized: true },
    { id: 'alt', label: 'Alt', sub: 'alternative', kind: 'alt' },
    { id: 'ok', label: 'Success', sub: 'the outcome', kind: 'success' },
    { id: 'warn', label: 'Warning', sub: 'uncertainty', kind: 'warning' },
    { id: 'bad', label: 'Danger', sub: 'wrong turn', kind: 'danger' },
  ],
  edges: [
    { from: 'base', to: 'mech' },
    { from: 'mech', to: 'ok' },
    { from: 'mech', to: 'alt', muted: true },
    { from: 'alt', to: 'bad', muted: true },
  ],
};

const WIDTH = 960;

const parts = [
  { id: 'story', render: (mount: HTMLElement) => renderDiagram(mount, { spec: JSON.stringify(story) }) },
  { id: 'palette', render: (mount: HTMLElement) => renderDiagram(mount, { spec: JSON.stringify(palette) }) },
  {
    id: 'plot',
    render: (mount: HTMLElement) => renderPlot(mount, {
      kind: 'bar',
      data: JSON.stringify({
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        series: [
          { name: 'Runs', values: [12, 18, 9, 23, 15] },
          { name: 'Retries', values: [2, 3, 1, 4, 2] },
        ],
      }),
      options: JSON.stringify({ title: 'Harness runs per day' }),
    }),
  },
];

for (const part of parts) {
  document.head.innerHTML = '';
  body.innerHTML = '';
  const mount = document.createElement('div');
  mount.setAttribute('style', 'padding:28px;font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;');
  Object.defineProperty(mount, 'clientWidth', { get: () => WIDTH });
  body.append(mount);
  part.render(mount as unknown as HTMLElement);
  const head = [...document.head.childNodes].map((node) => node.toString()).join('');
  const html = `<!doctype html><html><head><meta charset="utf-8">${head}</head><body style="margin:0">${body.innerHTML}</body></html>`;
  await Bun.write(`docs/export/${part.id}.html`, html);
  console.log('exported', part.id);
}
window.close();
