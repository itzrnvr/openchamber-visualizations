// Preview entry for scripts/preview.ts: the real renderer without the host bridge.
import { renderDiagram } from '../lib/diagram';
import { renderPlot } from '../lib/plot';
import { ensureVizStyle } from '../lib/dom';

ensureVizStyle();
(Object.assign(globalThis, { __viz: { renderDiagram, renderPlot } }));
