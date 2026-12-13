# Tokens and layout

[`assets/mdel-design.css`](../assets/mdel-design.css) is the source of truth. Its `@font-face` rules load local variable `Geist` and `Geist Mono` files; tokens live on `.mdel` and component classes use the `mdel-` prefix. Copy the entire `assets/` directory intact so relative font paths resolve and keep `fonts/geist-OFL.txt` beside the fonts.

## Color system

All interface chrome uses a pure neutral achromatic scale—no brown, beige, green, or slate tints. Dark mode is the default on `.mdel`; opt into light mode with `data-theme="light"` (or `.mdel-light`), or follow system preference with `data-theme="auto"`.

| Role | Token | Dark (default) | Light (`data-theme="light"`) |
| --- | --- | --- | --- |
| Page canvas | `--mdel-bg` | `#000000` | `#ffffff` |
| Recessed surface, plots, code, table head | `--mdel-surface` | `#0a0a0a` | `#fafafa` |
| Subtle hover / elevated surface | `--mdel-surface-2` | `#141414` | `#f2f2f2` |
| Primary text | `--mdel-ink` | `#f2f2f2` | `#141414` |
| Headings & high emphasis | `--mdel-ink-strong` | `#ffffff` | `#000000` |
| Subtitles, metadata, axes | `--mdel-muted` | `#b5b5b5` | `#4a4a4a` |
| Structural hairline | `--mdel-rule` | `#262626` | `#e5e5e5` |
| Plot / table / card frame | `--mdel-edge` | `#3c3c3c` | `#d4d4d4` |
| Interactive control border | `--mdel-control-edge` | `#636363` | `#8a8a8a` |
| Hover control border | `--mdel-control-edge-hover` | `#b5b5b5` | `#141414` |
| Inverted primary / active fill | `--mdel-accent-bg` | `#f2f2f2` | `#141414` |
| Inverted primary / active text | `--mdel-accent-ink` | `#000000` | `#ffffff` |

### Functional semantic tokens (earned use only)

Never use these as page backgrounds, hero gradients, or arbitrary brand accents. Use them strictly for real semantic states (status indicators, diffs, alerts, or distinguishing multi-series chart data), always paired with text, a sign, or a line pattern.

| Role | Token | Dark | Light |
| --- | --- | --- | --- |
| Technical / Series 2 / optional accent link | `--mdel-blue` | `#3291ff` | `#0070f3` |
| Positive / operational / pass | `--mdel-green` | `#46a758` | `#16794c` |
| Warning / caution | `--mdel-amber` | `#f5a623` | `#a35c00` |
| Error / destructive | `--mdel-red` | `#e5484d` | `#cb2431` |

Primary ink clears 17:1 on the canvas in both modes; muted text clears 7:1+. Interactive control borders clear WCAG 3:1 non-text contrast against both `--mdel-bg` and `--mdel-surface`. Hairlines (`--mdel-rule`) are structural dividers, never focus indicators.

## Typography

No serif, script, or condensed all-caps display fonts.

| Role | Class / token | Treatment |
| --- | --- | --- |
| Page title | `.mdel-title` | `Geist` 600, sentence case, `clamp(2rem, 4.2vw, 3rem) / 1.1`, tracking `-0.03em` |
| Section heading | `.mdel-heading` | `Geist` 600, sentence case, `clamp(1.25rem, 2.2vw, 1.5rem) / 1.25`, tracking `-0.02em` |
| Subheading / cell title | `.mdel-subheading` | `Geist` 550, `1.0625rem / 1.35`, tracking `-0.01em` |
| Eyebrow / section index | `.mdel-eyebrow` | `Geist Mono` 450, uppercase, `0.8125rem / 1.3`, tracking `0.055em`, muted |
| Body & reading copy | `--mdel-sans` | `Geist` 430, `1rem / 1.65`, tracking `0.005em`; constrain long prose with `.mdel-prose` (`65ch`) |
| Technical UI, code & data | `--mdel-mono` | `Geist Mono` 450/500 with `tabular-nums` for nav, buttons, specs, tables, badges, and values |

For unsupported scripts, fall back to the clean system sans/mono stack; never fake synthetic styles or clip wrapping titles.

## Composition & geometry

- **Container:** `.mdel-wrap` uses `min(100% - 2 × gutter, 1080px)` with `clamp(16px, 4vw, 48px)` gutters. Align nav, masthead, sections, and footer on the same outer edge. Add `.mdel-frame` on `.mdel-wrap` for exposed 1px outer vertical rails.
- **Shape:** Sharp `0px` corners everywhere by default (`--mdel-radius: 0px`), flat matte surfaces, and 1px hairline rules. No drop shadows, glass panels, grain overlays, or text glow.
- **Structural grids:** Use `.mdel-grid` (optionally `.mdel-grid-2`, `.mdel-grid-3`, `.mdel-grid-4`) with `.mdel-cell` children to create exposed 1px-divider cell grids that collapse cleanly on tablet and mobile.
- **Spec rows:** Use `<dl class="mdel-specs">` with `.mdel-spec-row` (`dt` + `dd`) for key-value specifications, changelogs, metadata, and link lists.
- **Terminal & code blocks:** Use `.mdel-terminal` with `.mdel-terminal-head` and `<pre><code>`. Keep header bars purely functional (filename, language, or command context)—never add decorative macOS traffic-light dots.
- **Controls:** Buttons (`.mdel-btn`, `.mdel-btn-primary`, `.mdel-btn-ghost`), inputs (`.mdel-input`, `.mdel-textarea`, `.mdel-select`), and segmented radios (`.mdel-segmented`) maintain at least `44px` touch height and crisp `:focus-visible` outlines. Primary and checked controls use monochrome inversion (`--mdel-accent-bg` / `--mdel-accent-ink`).

## Minimal integration

```html
<link rel="stylesheet" href="assets/mdel-design.css">
<body class="mdel">
  <header class="mdel-nav">
    <div class="mdel-wrap mdel-nav-inner">
      <a class="mdel-brand" href="/">project-name</a>
      <nav aria-label="Primary">
        <ul class="mdel-nav-links">
          <li><a href="#specs" aria-current="page">Specs</a></li>
          <li><a href="#docs">Docs</a></li>
        </ul>
      </nav>
    </div>
  </header>
  <main class="mdel-wrap">
    <section class="mdel-section">
      <p class="mdel-eyebrow">01 / Overview</p>
      <h1 class="mdel-title">Built for clarity</h1>
      <p class="mdel-subtitle">High-contrast monochrome structure with zero visual noise.</p>
      <div class="mdel-actions">
        <a class="mdel-btn mdel-btn-primary" href="#start">Get started</a>
        <a class="mdel-btn" href="#specs">Read spec</a>
      </div>
    </section>
  </main>
</body>
```

Set `data-theme="light"` on `.mdel` for light mode or `data-theme="auto"` to follow `prefers-color-scheme`. See [`examples/site.html`](../examples/site.html) for a full page reference and [`examples/visuals.html`](../examples/visuals.html) for charts, tables, and steps.
