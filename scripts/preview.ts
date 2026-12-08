/**
 * Renders specs in a real browser and writes screenshots, so the look can be
 * judged at true chat widths with the real fonts and text measurement.
 *
 *   bun scripts/preview.ts out-dir
 *   node scripts/shoot.mjs out-dir [name-filter]
 *
 * Each case writes <name>.html and <name>.png. Themes are the Claude desktop
 * tokens the user runs; widths are the desktop reply and the phone. Cases
 * named `*-readme` draw with no frame around them; they become the images in
 * docs/images.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const OUT = resolve(process.argv[2] ?? '/tmp/viz-preview');
mkdirSync(OUT, { recursive: true });

const build = await Bun.build({
  entrypoints: [join(import.meta.dir, 'preview-entry.ts')],
  format: 'iife',
  target: 'browser',
  minify: false,
});
if (!build.success) throw new Error(build.logs.join('\n'));
const bundle = await build.outputs[0]!.text();
writeFileSync(join(OUT, 'bundle.js'), bundle);

const themes = {
  dark: {
    scheme: 'dark', bg: '#191919', fg: '#efefef', muted: '#9c9c9c', elevated: '#252525', subtle: '#2a2a2a',
    border: '#ffffff14', hover: '#ffffff13', primary: '#efefef', success: '#53c556', warning: '#e49c06', error: '#dc3c3d', info: '#6aabf1',
  },
  light: {
    scheme: 'light', bg: '#ffffff', fg: '#1a1a1a', muted: '#666666', elevated: '#f2f2f2', subtle: '#f2f2f2',
    border: '#00000014', hover: '#0000000d', primary: '#191919', success: '#006c10', warning: '#895902', error: '#c83839', info: '#1757ac',
  },
} as const;

const fontFile = process.env.HOME + '/.config/openchamber/themes/claude-anthropic-sans.ttf';
const fontUrl = `file://${fontFile}`;

const page = (themeName: keyof typeof themes, width: number, call: string, bare = false): string => {
  const t = themes[themeName];
  const vars = [
    `color-scheme:${t.scheme}`,
    `--oc-bg:${t.bg}`, `--oc-elevated:${t.elevated}`, `--oc-fg:${t.fg}`, `--oc-muted:${t.muted}`, `--oc-subtle:${t.subtle}`,
    `--oc-border:${t.border}`, `--oc-hover:${t.hover}`, `--oc-primary:${t.primary}`,
    `--oc-success:${t.success}`, `--oc-warning:${t.warning}`, `--oc-error:${t.error}`, `--oc-info:${t.info}`,
    `--surface-background:${t.bg}`, `--surface-foreground:${t.fg}`, `--surface-muted-foreground:${t.muted}`, `--surface-elevated:${t.elevated}`,
    `--interactive-border:${t.border}`, `--interactive-hover:${t.hover}`, `--primary:${t.primary}`,
    `--status-success:${t.success}`, `--status-warning:${t.warning}`, `--status-error:${t.error}`, `--status-info:${t.info}`,
    `--font-sans:"Anthropic Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`,
  ].join(';');
  return `<!doctype html><html><head><meta charset="utf-8">
<style>@font-face{font-family:"Anthropic Sans";src:url("${fontUrl}") format("truetype");font-weight:200 900;font-display:block}
html{${vars}}body{margin:0;padding:16px;background:${t.bg};color:${t.fg};font-family:var(--font-sans)}.card{border:1px solid ${t.border};border-radius:14px;background:color-mix(in srgb, ${t.fg} 3%, ${t.bg})}#root{width:${width}px}</style>
</head>${bare ? `<style>body{padding:0;background:${t.bg}}</style>` : ''}</head><body>${bare ? '<div id="root"></div>' : '<div class="card"><div id="root"></div></div>'}<script src="bundle.js"></script>
<script>__viz.${call}</script></body></html>`;
};

const diagram = (spec: unknown): string => `renderDiagram(document.getElementById('root'), ${JSON.stringify({ spec: JSON.stringify(spec) })})`;
const plot = (kind: string, data: unknown, options?: unknown): string =>
  `renderPlot(document.getElementById('root'), ${JSON.stringify({ kind, data: JSON.stringify(data), options: options ? JSON.stringify(options) : undefined })})`;

const gates = {
  direction: 'row',
  nodes: [
    { id: 'task', label: 'Task + pack', sub: 'allowlist, docs, gates', kind: 'neutral' },
    { id: 'plan', label: 'PLAN', sub: 'no tools, one call', kind: 'transform' },
    { id: 'edit', label: 'EDIT', sub: 'read, grep, edit only', kind: 'transform' },
    { id: 'check', label: 'CHECK', sub: 'plugin runs the gates', kind: 'transform' },
    { id: 'review', label: 'REVIEW', sub: 'second model, fixed lib, not the agent', kind: 'alt' },
    { id: 'report', label: 'REPORT', sub: 'handoff + commit', kind: 'success' },
  ],
  edges: [
    { from: 'task', to: 'plan' },
    { from: 'plan', to: 'edit' },
    { from: 'edit', to: 'check', label: 'defects' },
    { from: 'check', to: 'edit', label: 'gate failed', muted: true },
    { from: 'check', to: 'review' },
    { from: 'review', to: 'report', label: 'clean' },
  ],
};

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
    { from: 'mech', to: 'ok', label: 'yields' },
    { from: 'mech', to: 'alt', muted: true, label: 'or else' },
    { from: 'alt', to: 'bad', muted: true },
  ],
};

const speed = {
  direction: 'column',
  nodes: [
    { id: 'pf', label: 'Your prompt is read', sub: "the GPU's fast store of experts is wiped", kind: 'neutral' },
    { id: 's1', label: 'First 3 steps', sub: '110 to 150 ms each, work goes to the CPU', kind: 'danger', emphasized: true },
    { id: 's2', label: 'Next ~100 steps', sub: '35 ms falling to 22 ms', kind: 'warning' },
    { id: 's3', label: 'Full speed', sub: '22 ms per step, about 75 tok/s', kind: 'success' },
  ],
  edges: [
    { from: 'pf', to: 's1', label: 'then' },
    { from: 's1', to: 's2', label: 'then' },
    { from: 's2', to: 's3', label: 'as the store refills' },
    { from: 's3', to: 'pf', label: 'next prompt', muted: true },
  ],
};

const chain = (labels: string[]): unknown => ({
  direction: 'row',
  nodes: labels.map((label, at) => ({ id: `n${at}`, label })),
  edges: labels.slice(1).map((_, at) => ({ from: `n${at}`, to: `n${at + 1}` })),
});

const eight = {
  direction: 'row',
  nodes: [
    { id: 'a', label: 'Brief', sub: 'what is asked', kind: 'neutral' },
    { id: 'b', label: 'Plan', sub: 'steps and files', kind: 'transform' },
    { id: 'c', label: 'Read', sub: 'grep and open', kind: 'transform' },
    { id: 'd', label: 'Edit', sub: 'apply the change', kind: 'transform' },
    { id: 'e', label: 'Test', sub: 'run the suite', kind: 'warning' },
    { id: 'f', label: 'Fix', sub: 'repair what failed', kind: 'transform' },
    { id: 'g', label: 'Review', sub: 'a second pass', kind: 'alt' },
    { id: 'h', label: 'Ship', sub: 'commit and hand off', kind: 'success' },
  ],
  edges: [
    { from: 'a', to: 'b' }, { from: 'b', to: 'c' }, { from: 'c', to: 'd' }, { from: 'd', to: 'e' },
    { from: 'e', to: 'f', label: 'fails' }, { from: 'f', to: 'd', label: 'again', muted: true },
    { from: 'e', to: 'g', label: 'passes' }, { from: 'g', to: 'h' },
    { from: 'h', to: 'a', label: 'next task', muted: true },
  ],
};

const skip = {
  direction: 'row',
  nodes: [
    { id: 'a', label: 'Start', sub: 'request in', kind: 'neutral' },
    { id: 'b', label: 'Cache', sub: 'lookup', kind: 'transform' },
    { id: 'c', label: 'Fetch', sub: 'origin', kind: 'transform' },
    { id: 'd', label: 'Store', sub: 'write-through', kind: 'warning' },
    { id: 'e', label: 'Reply', sub: 'to the caller', kind: 'success' },
  ],
  edges: [
    { from: 'a', to: 'b' }, { from: 'b', to: 'c', label: 'miss' }, { from: 'c', to: 'd' }, { from: 'd', to: 'e' },
    { from: 'b', to: 'e', label: 'hit' }, { from: 'a', to: 'c', label: 'bypass', muted: true }, { from: 'd', to: 'b', label: 'invalidate', muted: true },
  ],
};

const cases: Array<[string, keyof typeof themes, number, string]> = [
  ['five-dark-660', 'dark', 660, diagram(chain(['Chat', 'Host', 'SDK', 'Service', 'Disk']))],
  ['eight-dark-660', 'dark', 660, diagram(eight)],
  ['eight-dark-360', 'dark', 360, diagram(eight)],
  ['skip-light-660', 'light', 660, diagram(skip)],
  ['bus-light-360', 'light', 360, diagram(eight)],
  ['stack-both-dark-660', 'dark', 660, diagram({
    direction: 'column',
    nodes: [
      { id: 'a', label: 'Draft', sub: 'first pass', kind: 'neutral' },
      { id: 'b', label: 'Review', sub: 'a second model reads it', kind: 'alt' },
      { id: 'c', label: 'Approve', sub: 'ships', kind: 'success' },
    ],
    edges: [{ from: 'a', to: 'b' }, { from: 'b', to: 'a', label: 'rewrite' }, { from: 'b', to: 'c', label: 'ok' }],
  })],
  ['long-dark-360', 'dark', 360, diagram({
    direction: 'row',
    nodes: [
      { id: 'a', label: 'internationalizationConfiguration', sub: 'one very long word', kind: 'transform', emphasized: true },
      { id: 'b', label: 'Ok', kind: 'success' },
    ],
    edges: [{ from: 'a', to: 'b' }],
  })],
  ['tiny-dark-240', 'dark', 240, diagram(gates)],
  ['gates-dark-660', 'dark', 660, diagram(gates)],
  ['gates-light-660', 'light', 660, diagram(gates)],
  ['gates-dark-360', 'dark', 360, diagram(gates)],
  ['story-dark-660', 'dark', 660, diagram(story)],
  ['palette-light-660', 'light', 660, diagram(palette)],
  ['speed-dark-660', 'dark', 660, diagram(speed)],
  ['speed-light-360', 'light', 360, diagram(speed)],
  ['plot-dark-660', 'dark', 660, plot('bar', { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], series: [{ name: 'Runs', values: [12, 18, 9, 23, 15] }, { name: 'Retries', values: [2, 3, 1, 4, 2] }] }, { title: 'Harness runs per day' })],
];

// The README images: the same drawings with nothing around them.
const traffic = plot('bar', { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], series: [{ name: 'Requests', values: [120, 180, 150, 160, 130] }] }, { title: 'Traffic' });
const readme: Array<[string, keyof typeof themes, string]> = [
  ['story-light', 'light', diagram(story)],
  ['story-dark', 'dark', diagram(story)],
  ['palette-light', 'light', diagram(palette)],
  ['palette-dark', 'dark', diagram(palette)],
  ['plot-light', 'light', traffic],
  ['gates-light', 'light', diagram(gates)],
  ['gates-dark', 'dark', diagram(gates)],
];

const manifest: Array<{ name: string; width: number; theme: string }> = [];
for (const [name, theme, width, call] of cases) {
  writeFileSync(join(OUT, `${name}.html`), page(theme, width, call));
  manifest.push({ name, width, theme });
}
for (const [name, theme, call] of readme) {
  writeFileSync(join(OUT, `${name}-readme.html`), page(theme, 660, call, true));
  manifest.push({ name: `${name}-readme`, width: 660, theme });
}
writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest));
console.log(`wrote ${manifest.length} pages to ${OUT}`);
