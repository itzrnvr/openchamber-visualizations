import { connectHost } from '@openchamber/sdk';
import { applyHostReady } from '@openchamber/sdk/ui';

import { ensureVizStyle } from '../lib/dom';
import { autoHeight } from '../lib/frame';
import { renderDiagram } from '../lib/diagram';

const host = connectHost();
const root = document.querySelector<HTMLElement>('#root');

if (root) {
  root.style.padding = '12px';
  ensureVizStyle();

  let blockArgs: Record<string, string> | null = null;
  let drawn = false;

  host.onReady((context) => {
    applyHostReady(context, document.documentElement);
    if (blockArgs && !drawn) {
      drawn = true;
      renderDiagram(root, blockArgs);
    }
  });

  host.onBlock((call) => {
    blockArgs = call.args;
    drawn = true;
    renderDiagram(root, call.args);
  });

  autoHeight(root, host);
}
