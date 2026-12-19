# Tokens and layout

[`assets/mdel-design.css`](../assets/mdel-design.css) is the source of truth. Its `@font-face` rules load local variable `Geist` and `Geist Mono` files; tokens live on `.mdel` and component classes use the `mdel-` prefix. Copy the entire `assets/` directory intact so relative font paths resolve and keep `fonts/geist-OFL.txt` beside the fonts.

## Color system

All interface chrome uses a pure neutral achromatic scale tuned to minimize screen halation and glare—no `#000000`/`#ffffff` polar extremes and no brown, beige, green, or slate tints. Dark mode is the default on `.mdel`; opt into light mode with `data-theme="light"` (or `.mdel-light`), or follow system preference with `data-theme="auto"`.

| Role | Token | Dark (default) | Light (`data-theme="light"`) |
| --- | --- | --- | --- |
| Page canvas | `--mdel-bg` | `#0a0a0a` | `#fcfcfc` |
| Recessed surface, plots, code, table head | `--mdel-surface` | `#111111` | `#f5f5f5` |
| Subtle hover / elevated surface | `--mdel-surface-2` | `#191919` | `#ebebeb` |
| Primary text | `--mdel-ink` | `#e6e6e6` | `#171717` |
| Headings & high emphasis | `--mdel-ink-strong` | `#f5f5f5` | `#0a0a0a` |
| Subtitles, metadata, axes | `--mdel-muted` | `#a8a8a8` | `#525252` |
| Structural hairline | `--mdel-rule` | `#262626` | `#e5e5e5` |
| Plot / table / card frame | `--mdel-edge` | `#3a3a3a` | `#d1d1d1` |
| Interactive control border | `--mdel-control-edge` | `#666666` | `#858585` |
| Hover control border | `--mdel-control-edge-hover` | `#b5b5b5` | `#171717` |
| Inverted primary / active fill | `--mdel-accent-bg` | `#ededed` | `#171717` |
| Inverted primary / active text | `--mdel-accent-ink` | `#0a0a0a` | `#fcfcfc` |

### Functional semantic tokens (earned use only)

Never use these as page backgrounds, hero gradients, or arbitrary brand accents. Use them strictly for real semantic states (status indicators, diffs, alerts, or distinguishing multi-series chart data), always paired with text, a sign, or a line pattern.

| Role | Token | Dark | Light |
| --- | --- | --- | --- |
| Technical / Series 2 / optional accent link | `--mdel-blue` | `#3291ff` | `#0070f3` |
| Positive / operational / pass | `--mdel-green` | `#46a758` | `#16794c` |
| Warning / caution | `--mdel-amber` | `#f5a623` | `#a35c00` |
| Error / destructive | `--mdel-red` | `#e5484d` | `#cb2431` |

Primary ink sits in the perceptual reading sweet spot (~15.4:1 dark / ~17.3:1 light, APCA Lc ~90+) without triggering dark-mode halation; muted text clears 7.5:1+. Interactive control borders clear WCAG 3:1 non-text contrast against both `--mdel-bg` and `--mdel-surface`. Hairlines (`--mdel-rule`) are structural dividers, never focus indicators.

## Typography & screen-reading ergonomics

No serif, script, or condensed all-caps display fonts.

| Role | Class / token | Treatment |
| --- | --- | --- |
| Page title | `.mdel-title` | `Geist` 600, sentence case, `clamp(2rem, 4.2vw, 3rem) / 1.1`, tracking `-0.03em`, `text-wrap: balance` |
| Section heading | `.mdel-heading`, `.mdel-prose h2` | `Geist` 600, sentence case, `clamp(1.25rem, 2.2vw, 1.5rem)` (`1.25rem` in prose), `1.2` line height, tracking `-0.02em`, `text-wrap: balance`, inverted highlight (`--mdel-accent-bg` / `--mdel-accent-ink`, `0 0.06em` padding) |
| Subheading / cell title | `.mdel-subheading` | `Geist` 550, `1.0625rem / 1.35`, tracking `-0.01em`, `text-wrap: balance` |
| Eyebrow / section index | `.mdel-eyebrow` | `Geist Mono` 450, uppercase, `0.8125rem / 1.3`, tracking `0.055em`, muted |
| Body & reading copy | `--mdel-sans` | `Geist` `430` dark / `400` light (`--mdel-body-weight`), `1rem / 1.65`, tracking `0.008em` dark / `0em` light, `font-optical-sizing: auto`, `text-wrap: pretty` |
| Technical UI, code & data | `--mdel-mono` | `Geist Mono` 450/500 with `tabular-nums` for nav, buttons, specs, tables, badges, and values |

- **Reading measure:** Constrain desktop reading blocks to **50–75 characters per line (~8–12 words)** using `--mdel-measure: 66ch` (`.mdel-prose`, `.mdel-subtitle`, standalone section paragraphs). Mobile naturally tightens to **30–50 characters per line**. Never let body paragraphs span a full desktop container.
- **Dark-mode optical compensation:** Dark themes use slightly heavier body weight (`430`) and subtle positive tracking (`0.008em`) with no `-webkit-font-smoothing: antialiased` thinning so letterforms stay crisp against `#0a0a0a`.
- **Fallback:** For unsupported scripts, fall back to the clean system sans/mono stack; never fake synthetic styles or clip wrapping titles.

## Composition & geometry

- **Container:** `.mdel-wrap` uses `min(100% - 2 × gutter, 1080px)` with `clamp(16px, 4vw, 48px)` gutters. Align nav, masthead, sections, and footer on the same outer edge. Add `.mdel-frame` on `.mdel-wrap` for exposed 1px outer vertical rails.
- **Shape:** Sharp `0px` corners everywhere by default (`--mdel-radius: 0px`), flat matte surfaces, and 1px hairline rules. No drop shadows, glass panels, grain overlays, or text glow.
- **Structural grids:** Use `.mdel-grid` (optionally `.mdel-grid-2`, `.mdel-grid-3`, `.mdel-grid-4`) with `.mdel-cell` children to create exposed 1px-divider cell grids that collapse cleanly on tablet and mobile.
- **Spec rows:** Use `<dl class="mdel-specs">` with `.mdel-spec-row` (`dt` + `dd`) for key-value specifications, changelogs, metadata, and link lists.
- **Terminal & code blocks:** Use `.mdel-terminal` with `.mdel-terminal-head` and `<pre><code>`. Keep header bars purely functional (filename, language, or command context)—never add decorative macOS traffic-light dots.
- **Controls:** Buttons (`.mdel-btn`, `.mdel-btn-primary`, `.mdel-btn-ghost`), inputs (`.mdel-input`, `.mdel-textarea`, `.mdel-select`), and segmented radios (`.mdel-segmented`) maintain at least `44px` touch height and crisp `:focus-visible` outlines. Primary and checked controls use monochrome inversion (`--mdel-accent-bg` / `--mdel-accent-ink`).

## Minimal integration

Include `<meta name="color-scheme" content="dark">` and `<meta name="darkreader-lock">` in `<head>` on dark pages so Dark Reader and browser force-dark heuristics leave the native monochrome tokens untouched.

```html
<meta name="color-scheme" content="dark">
<meta name="darkreader-lock">
<meta name="theme-color" content="#0a0a0a">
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
