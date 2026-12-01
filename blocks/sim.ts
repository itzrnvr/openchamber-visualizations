import { connectHost } from '@openchamber/sdk';
import { applyHostReady } from '@openchamber/sdk/ui';

import { ensureVizStyle } from '../lib/dom';
import { autoHeight } from '../lib/frame';
import { renderSim, type SimRenderer } from '../lib/sim';

const host = connectHost();
const root = document.querySelector<HTMLElement>('#root');

if (root) {
  root.style.padding = '12px';
  ensureVizStyle();

  let renderer: SimRenderer | null = null;

  host.onReady((context) => {
    applyHostReady(context, document.documentElement);
    renderer?.refresh();
  });

  host.onBlock((call) => {
    renderer?.dispose();
    renderer = renderSim(root, call.args);
  });

  autoHeight(root, host);
}
