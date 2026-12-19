---
name: mdel-design
description: Design, build, or review clean, modern, minimalist websites with sharp technical character. Use when asked for mdel-design or a monochrome Geist-inspired system with tight sans typography, crisp monospace metadata, 1px hairline grids, inverted monochrome controls, reproducible technical SVG diagrams, and accessible HTML tables and SVG charts. Works for landing pages, portfolios, documentation, tools, and dashboards.
---

# mdel-design

Build useful, high-signal pages first. Rely on pure neutral monochrome, visible 1px structural rules, tight geometric sans headings, and crisp monospace metadata. Real content leads; there is no required hero banner, illustration, or dashboard. Keep the host project's stack and preserve its working interactions.

## Core principles

1. **Pure monochrome chrome tuned against halation.** Anchor the entire interface in an achromatic neutral scale that avoids polar `#000000`/`#ffffff` glare: off-black `#0a0a0a` canvas with `#e6e6e6` ink in dark mode (default), or soft off-white `#fcfcfc` canvas with `#171717` ink in light mode (`data-theme="light"` or `data-theme="auto"`). Never introduce decorative brand palettes—no muted greens, browns, beiges, earthy grays, or purple gradients. Mark section headings (`.mdel-heading`, `.mdel-prose h2`), primary actions, and selected controls with tight high-contrast monochrome inversion (`--mdel-accent-bg` / `--mdel-accent-ink`), not arbitrary paint. Do not add a theme-switcher or light-mode toggle button unless explicitly requested.
2. **Functional color only when earned.** Reserve `--mdel-blue`, `--mdel-green`, `--mdel-amber`, and `--mdel-red` strictly for genuine semantic meaning: live status dots, diffs/deltas, validation states, or distinguishing a second data series. Pair every color cue with text, a sign, or a stroke pattern.
3. **Geist Sans + Geist Mono with screen-reading ergonomics—no serifs.** Use local `Geist` for headings and reading text (sentence case, tight negative tracking on display and section titles, `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs). Keep desktop reading columns within **50–75 characters per line (~8–12 words, `--mdel-measure: 66ch`)** and mobile columns around **30–50 characters**, with `1.6–1.65` unitless body line height and slightly heavier optical weight in dark mode (`430`) to prevent stroke thinning. Use local `Geist Mono` with tabular numerals for navigation, section indices/eyebrows, key-value specs, buttons, badges, code, terminal output, and data. **Never use serif, script, or condensed all-caps display fonts.**
4. **Structure creates character.** Use sharp `0px` corners by default (`--mdel-radius: 0px`), flat matte surfaces, exposed 1px hairline grids (`.mdel-grid`, `.mdel-frame`), specification rows (`.mdel-specs`), and honest technical metadata (indices, versions, timestamps, keyboard shortcuts). Avoid rounded bento cards, drop shadows, glass panels, CRT grain, text glow, fake macOS window dots on code blocks, stock illustrations, or perpetual motion.
5. **Load local assets cleanly.** Read [tokens and layout](references/tokens-and-layout.md). Copy [`assets/`](assets/) intact when using the starter CSS, load `assets/mdel-design.css`, and opt in with `class="mdel"` on `<body>` or a container. Both variable fonts are bundled locally with zero CDN requests. For an existing codebase, adopt the tokens, type rules, and relevant primitives directly.

## Build the page you need

- **General websites, docs, and tools:** Start with a compact `.mdel-nav` and `.mdel-masthead`, align every band to `.mdel-wrap` (add `.mdel-frame` for exposed outer rails), and compose sections with `.mdel-grid`, `.mdel-specs`, `.mdel-prose`, `.mdel-terminal`, `.mdel-btn`, and `.mdel-form`. See [`examples/site.html`](examples/site.html) for a complete runnable page specimen.
- **Data visuals, technical diagrams, and tables:** Follow [data visuals and tables](references/data-visuals.md) for horizontal bars, inline SVG plots, reproducible orthogonal SVG technical diagrams (`.mdel-diagram`), native HTML tables, metric strips, and step sequences. See [`examples/visuals.html`](examples/visuals.html) for copy-ready markup. Compare amounts with zero-baseline bars, trends with lines, architectures or signal flows with orthogonal block diagrams (4–8 nodes on a 20-unit grid, max 1–2 focal nodes), and exact lookups with native tables. Keep chart axis labels in HTML, preserve fixed aspect ratios on diagrams, use native controls with visible focus, and keep primary content readable without JavaScript.

## Finish in a browser

Follow [accessibility and QA](references/accessibility-and-qa.md). Check desktop, tablet, and phone widths; both dark and light modes (if exposed); 200% text; keyboard and touch targets; contrast; and no-script state. Verify that charts and tables show identical numbers and that local fonts load without errors. Report what was actually checked.
