---
name: viz
description: Use before drawing any inline visual — diagram, chart, or interactive simulation — in an openui-lang block: which component fits, which kinds and colors carry the argument's meaning, and how to keep it honest and readable.
---

# Drawing visuals in replies

Three components draw themselves inline in a normal openui-lang block: `Diagram`, `Plot`, `Sim`. All arguments are strings; JSON arguments must be written as escaped JSON inside the string (`{\"id\":\"a\"}`). An object literal such as `Diagram({...})` is not a string argument: on a host that enforces the signature the block is refused before it draws. Nothing external loads: everything renders in the frame.

## Pick the component

- `Diagram` — relationships: flows, architectures, mechanisms, pipelines, decisions.
- `Plot` — named numbers: values over labels (`line`, `area` for one continuous series; `bar` for discrete comparisons).
- `Sim` — when the reader should move an input: teach a parameter's effect (`cosine`, `spirograph`, `compound-interest`).

One point per component; several may share a `Stack`. If a sentence explains it in fewer words than a visual, write the sentence.

## Diagram: color carries meaning

Write the whole spec as one JSON string, with the inner quotes escaped:

    d = Diagram("{\"direction\":\"row\",\"nodes\":[{\"id\":\"fetch\",\"label\":\"Fetch\"},{\"id\":\"train\",\"label\":\"Train\",\"kind\":\"success\"}],\"edges\":[{\"from\":\"fetch\",\"to\":\"train\",\"label\":\"then\"}]}")

`kind` on a node:

- `neutral` (slate) — baselines, original states, context steps
- `transform` (teal) — the mechanism, the improvement, the guidance being explained
- `alt` (indigo) — alternative paths, secondary hypotheses
- `success` (green) — correct or accepted outcomes
- `warning` (amber) — uncertainty, instability, risk
- `danger` (red) — errors, wrong turns, the thing to avoid

Use the meanings, not the hues, when deciding: pick `kind` by the node's role in the argument. Prefer a mostly-neutral diagram with two or three colored nodes over coloring everything.

- `emphasized: true` on the one node the argument is about — a firmer edge and a heavier title. At most one per diagram.
- `sub` — a short second line under the label, in muted text; use it for the node's role, not repetition. Keep it under about 35 characters so it stays on one line in a wide box.
- `muted: true` on secondary-flow edges — a lighter arrow and label; the main line of reasoning stays full-contrast.
- Label edges with the relationship (`ships`, `fails`, `reads from`), not with restated node names. One to three words: a long label takes room from the boxes.
- 3 to 6 nodes reads best; 8 is the limit. Name nodes as steps or roles (`Fix lands`, `Quota out`), not single nouns.
- You choose the nodes and edges; the renderer places them. It sizes each box to its text, breaks a row where the fewest arrows cross, keeps two boxes that point at each other together, arcs a returning arrow under the row, gives every arrow that crosses a gap between rows its own track, and sends a loop back to the first box around the outside. `direction` is `row` for a flow or `column` for a single stack; leave it out unless the column reads better.

## Plot

- `line` and `area` for change over ordered labels; `bar` when the labels are categories; `area` only with a single series.
- One value per label per series; `null` means no data there — leave a gap rather than a zero.
- Give `options` a `title` and a `unit` when numbers carry one.
- Never invent numbers presented as measurements. If values are illustrative, say so in the text around the block.

## Sim

- `params` seeds the sliders (`{\"angle\":25}`); the reader changes them and the page recomputes live.
- Use a Sim when the *relationship* is the point (what the angle does to cosine), a Plot when the *values* are the point.
- Say in the surrounding text what the slider changes, in one line.

## Style

The renderer owns the pixels — thin strokes, low-opacity fills, small exact labels, spacing. You own the semantics: component choice, kind, emphasis, muted, labels. Do not narrate colors in text; the visual already shows them.
