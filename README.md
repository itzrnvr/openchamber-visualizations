# Visualizations for OpenChamber

ChatGPT-style interactive visualizations, drawn **inline inside chat replies** — a `Plot`, a `Diagram`, and a live `Sim`, each a sandboxed openui-lang block your agent can call in any session.

![Diagram blocks, light theme](docs/images/story-light.png)

The agent emits a short, declarative call — `Plot("bar", data, options)`, `Diagram(spec)`, `Sim("spirograph", params)` — and the extension's renderer draws it in the reply, where ChatGPT draws its cards. The design system lives in the renderer, not the model: the agent chooses *meaning*, the painter owns the pixels, so every figure is consistent and on-theme by construction. ([dark theme](docs/images/story-dark.png), [the six semantic kinds](docs/images/palette-light.png), [a Plot](docs/images/plot-light.png))

## Install

[Install Visualizations](openchamber://extensions/install?url=https%3A%2F%2Fgithub.com%2Fitzrnvr%2Fopenchamber-visualizations)

Or in the app: **Settings → Extensions → Add**, and paste the repository URL. Requires OpenChamber 2.8.2 or newer. Display-only: no service, no capabilities, no network — the frame draws and that is all.

## The three components

**`Diagram(spec)`** — relationships: flows, mechanisms, architectures, decisions. 3–6 nodes reads best (8 max).

```
Diagram("{\"direction\":\"row\",\"nodes\":[
  {\"id\":\"agent\",\"label\":\"Agent writes block\",\"sub\":\"valid intent\",\"kind\":\"neutral\"},
  {\"id\":\"paren\",\"label\":\"One ) missing\",\"sub\":\"the cascade begins\",\"kind\":\"danger\"},
  {\"id\":\"fix\",\"label\":\"closeDanglingCalls\",\"sub\":\"PR #7971\",\"kind\":\"transform\",\"emphasized\":true},
  {\"id\":\"hint\",\"label\":\"Hint card\",\"sub\":\"one clear error\",\"kind\":\"success\"}],
 \"edges\":[{\"from\":\"agent\",\"to\":\"paren\",\"label\":\"one char off\",\"muted\":true},
   {\"from\":\"paren\",\"to\":\"fix\",\"label\":\"diagnosed\"},
   {\"from\":\"fix\",\"to\":\"hint\",\"label\":\"ships\"}]}")
```

**`Plot(kind, data, options)`** — named numbers. `line`/`area` for a single continuous series, `bar` for discrete comparisons.

```
Plot("bar", "{\"labels\":[\"Mon\",\"Tue\",\"Wed\"],\"series\":[{\"name\":\"Requests\",\"values\":[120,180,150]}]}", "{\"title\":\"Traffic\"}")
```

**`Sim(kind, params)`** — when the reader should move an input and watch the math recompute live, all inside the frame: `cosine` (drag the angle), `spirograph` (radii, pen distance, speed, Pause/Restart), `compound-interest` (principal, rate, years).

```
Sim("spirograph", "{\"ring\":93,\"rolling\":36,\"pen\":88,\"speed\":60}")
```

## The design system

![The six semantic kinds](docs/images/palette-light.png)

Color carries meaning, not decoration:

| kind | color | means |
|---|---|---|
| `neutral` | slate | baselines, original states, context steps |
| `transform` | teal | the mechanism, the improvement, the guidance |
| `alt` | indigo | alternative paths, secondary hypotheses |
| `success` | green | correct or accepted outcomes |
| `warning` | amber | uncertainty, instability, risk |
| `danger` | red | errors, wrong turns, the thing to avoid |

- `emphasized: true` on the one node the argument is about — heavier stroke, richer fill, bolder title.
- `sub` — a short second line under the label, tinted like the box.
- `muted: true` on secondary-flow edges — 65% opacity.
- Thin strokes (1.5px), fills at 12% opacity, small exact labels — matched from real production diagrams, and every color is a theme token with a fallback, so light and dark both stay correct. A renderer can't drift the way a per-reply style guide can.

## Agents learn it automatically

Two layers ship with the package:

1. **Manifest descriptions** — OpenChamber teaches every session the three signatures from the extension manifest. No configuration.
2. **The bundled `viz` skill** (`skills/viz/SKILL.md`) — the full design spec: which component fits, the semantic palette, emphasis and muted rules, the honest-data rule (*never present invented numbers as measurements*). Offered to every agent while the extension is on.

To make all agents visual-literate even in sessions that never load the skill, add a compact section to your global rules (`~/.config/opencode/AGENTS.md`):

```md
## Inline visuals (Visualizations extension)
- `Plot(kind, data, options)` — named numbers: line|area for one continuous series, bar for discrete comparisons; `data` and `options` are JSON strings: data `{labels, series:[{name,values}]}`, options `{title,unit}`.
- `Diagram(spec)` — flows, mechanisms, architectures; `spec` is one JSON string: nodes `{id,label,sub,kind,emphasized}`, edges `{from,to,label,muted}`, direction `row|column`. `kind` carries meaning (neutral baseline, transform mechanism, alt alternative, success outcome, warning risk, danger error); one `emphasized` node max; `muted` edges for secondary flows; 3–6 nodes reads best.
- `Sim(kind, params)` — live parameters the reader can move (cosine, spirograph, compound-interest); `params` is a JSON string that seeds the sliders.
- Every argument is a string; a JSON object literal is not one. Beyond a quick figure, read the bundled `viz` skill first; never present invented numbers as measurements.
```

## Development

```
bun install
bun test                                # logic + render tests (happy-dom)
bunx openchamber-guest-bundle blocks/diagram.ts blocks/diagram.js   # rebuild one page
bunx openchamber-guest-check            # package validation
bun scripts/export-shots.ts             # export standalone HTML for screenshots
```

`lib/` holds the pure renderers (model, layout, draw), `blocks/` the sandboxed page entries, `test/` the suites. Built `.js` bundles are committed, because installing never builds.

## Compatibility

- OpenChamber ≥ 2.8.2, desktop and web. Extensions do not load in VS Code or on mobile.
- `Sim` values are illustrative seeds; label sample data as sample data.
- MIT.
