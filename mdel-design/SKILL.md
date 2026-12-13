---
name: mdel-design
description: Design, build, or review websites in a compact dark style. Use when asked for MD Design or its near-black palette, warm white condensed titles, restrained signal colors, and readable SVG charts and HTML tables. Works for dashboards, reference pages, documentation, and ordinary sites with or without data.
---

# MD Design

Make the useful page first. Use a compact masthead, quiet black space, readable white type, squared controls, and a few lines that define the layout. Real content leads; there is no required hero, dashboard, or illustration. Keep the host project's stack and preserve its working interactions.

## Apply the system

1. Name the visitor's task and put it near the top. Use shared left and right edges and content-height sections. Prefer a row, chart, table, photo, or paragraph over a box that adds no meaning.
2. Read [tokens and layout](references/tokens-and-layout.md). Copy [`assets/`](assets/) intact if using the starter CSS, load `assets/mdel-design.css`, and opt in with `class="mdel"` on the page or container. The local fonts and texture work without a CDN. For an existing system, adopt just the relevant tokens and component styles.
3. Keep titles **warm white** (`#f4e8dc`). Use League Gothic 400 for page titles, Barlow Condensed 700 for section titles, Share Tech Mono 400 for data and compact labels, and system sans for reading. No serif, script, or monospace paragraphs by default.
4. Use near-black `#060405` for the page and `#10090a` for recessed plots. Amber `#f08724` marks links, selected controls, and a primary data series. Mint `#5ee39b` and blue `#4c96ff` distinguish additional series. Keep color meaningful, with visible labels or patterns as a second cue.
5. Keep focus, copy, and input labels crisp. If useful, add static grain inside a bar or a plot, and a faint edge softness on a few bright strokes. No page-wide filter, decorative telemetry, glass panels, perpetual motion, or sliding selection indicator. Always keep the underlying marks readable without the finish.

## Build the visuals you need

Use [data visuals and tables](references/data-visuals.md) for choosing a representation, scaling data, drawing inline SVG paths and marks, and building native tables. [`examples/visuals.html`](examples/visuals.html) is a runnable specimen of comparison bars, three line series, a native table, and a route diagram with a text equivalent. Its data is explicitly illustrative; replace it with the project's own data.

- Compare amounts with a zero-baseline bar, trends with lines, and exact lookups with a native table. Show units, dates, and sources or methodology where they affect interpretation.
- Keep axis text in HTML when an SVG stretches. Use a fixed-aspect viewBox for glyphs and diagrams. For a meaningful SVG, supply a title, description, and access to important underlying values.
- Use native controls with visible focus. Keep primary data available without JavaScript, and announce genuine keyboard or touch-driven changes without moving focus.

## Finish in a browser

Follow [accessibility and QA](references/accessibility-and-qa.md). Check narrow, tablet, and desktop widths; 200% text; keyboard and touch; contrast; and a no-script or static state. When a chart and a table show the same numbers, verify they agree. Report what was checked rather than assuming a screenshot proves behavior.
