# Visualizations for OpenChamber

ChatGPT-style interactive visualizations, drawn **inline inside chat replies** — a `Plot`, a `Diagram`, and a live `Sim`, each a sandboxed openui-lang block your agent can call in any session.

![A six-step flow with a loop back from CHECK to EDIT, drawn at the width of a desktop reply](docs/images/gates-light.png)

The agent emits a short, declarative call — `Plot("bar", data, options)`, `Diagram(spec)`, `Sim("spirograph", params)` — and the extension's renderer draws it in the reply, where ChatGPT draws its cards. The design system lives in the renderer, not the model: the agent chooses *meaning*, the painter owns the pixels, so every figure is consistent and on-theme by construction. ([dark theme](docs/images/gates-dark.png), [a diagram on one row](docs/images/story-light.png), [the six semantic kinds](docs/images/palette-light.png), [a Plot](docs/images/plot-light.png))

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

- `emphasized: true` on the one node the argument is about — a firmer edge, a fuller tint, a heavier title.
- `sub` — a short second line under the label, in the theme's muted text. It wraps to two lines before it is ever cut.
- `muted: true` on secondary-flow edges — a lighter arrow and label.

The renderer does the layout, so the agent never positions anything:

- A box is as wide as its text. A row of boxes breaks where the fewest arrows have to cross the break, and two boxes that point at each other stay together when a row can still hold them.
- Text wraps at spaces, after hyphens, and a label never has a word cut in two. An edge label sits over its arrow with room reserved for it, so it never lands on a box.
- An arrow that goes back arcs under its row; one that skips a box arcs over it. A change of rows turns a corner, and every arrow that crosses the same gap runs on its own track, ordered so that as few as possible cross. Two arrows that would share a line stand apart.
- A loop back to the first box goes around the outside and over the top row, where it meets nothing. Two boxes almost one above the other are joined by a plain straight arrow.
- Everything takes its colour from the theme: a thin edge in the kind's colour at 46%, a fill at 7%, text in the theme's own foreground and muted colours. Teal and indigo follow light and dark; green, amber and red are the theme's status colours.

The result is the same at every width: a desktop reply, a narrow panel or a phone.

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
bun scripts/preview.ts /tmp/viz-preview && node scripts/shoot.mjs /tmp/viz-preview   # real-browser screenshots, light and dark, desktop and phone
```

`node scripts/shoot.mjs` needs Playwright's `playwright-core` and Google Chrome; set `PLAYWRIGHT_CORE` to the module's path if it is not the one `npx @playwright/mcp` installs.

`lib/` holds the pure renderers (model, layout, draw), `blocks/` the sandboxed page entries, `test/` the suites. Built `.js` bundles are committed, because installing never builds.

## Compatibility

- OpenChamber ≥ 2.8.2, desktop and web. Extensions do not load in VS Code or on mobile.
- `Sim` values are illustrative seeds; label sample data as sample data.
- MIT.
