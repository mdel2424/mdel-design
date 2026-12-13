# Tokens and layout

[`assets/mdel-design.css`](../assets/mdel-design.css) is the source of truth. Its font declarations load local faces; tokens live on `.mdel` and component classes have an `mdel-` prefix. Copy the entire assets directory so relative font and texture paths still resolve. Keep the OFL license files beside the fonts.

## Color and typography

| Role | Token | Value |
| --- | --- | --- |
| Page | `--mdel-bg` | `#060405` |
| Recessed plot, track, table head | `--mdel-screen` | `#10090a` |
| Titles, primary text, focus | `--mdel-ink` | `#f4e8dc` |
| Metadata, axes, secondary text | `--mdel-muted` | `#b5a49b` |
| Hairline | `--mdel-rule` | `#352824` |
| Plot frame / control border | `--mdel-edge` / `--mdel-control-edge` | `#68462f` / `#795339` |
| Masthead line | `--mdel-beam-line` | `#884d2e` |
| Selection, links, series 1 | `--mdel-amber` | `#f08724` |
| Series 2 / 3 | `--mdel-mint` / `--mdel-blue` | `#5ee39b` / `#4c96ff` |

Ink and muted text are about 17:1 and 8.5:1 on the page. Ink on an amber fill must be `--mdel-bg` (about 8:1), not white. Hairlines are decorative, not focus indicators. The starter control border exceeds 3:1 on the page ground; recheck it if moved onto a lighter surface. Keep green and blue for distinctions that actually matter. A color-coded benefit or warning needs a word or other visible cue as well.

| Role | Class / token | Treatment |
| --- | --- | --- |
| Page title | `.mdel-title` | League Gothic 400, uppercase, `clamp(2.5rem, 4.4vw, 3.375rem) / .92`, tracking `.055em` |
| Section title | `.mdel-heading` | Barlow Condensed 700, uppercase, `1.8125rem / 1.04`, tracking `.065em` |
| Numbers and technical labels | `--mdel-mono` | Share Tech Mono 400; use tabular numerals and `rem` units. Values around 17px, labels 13–14px. |
| Reading text | `--mdel-sans` | System sans at `1rem / 1.5`; use weight 600 for entity names. |

For unsupported scripts, choose a legible compatible sans; do not fake a font or force uppercase. Let any title wrap before shrinking or clipping it.

## Composition

- **Outer edge:** `.mdel-wrap` uses `min(100% - 2 × gutter, 1000px)` with `clamp(16px, 4.5vw, 56px)` gutters. Align masthead, sections, and footer on that same edge. For long prose, constrain the text column to about 60–72 characters.
- **Spacing:** masthead `34px 0 26px`, sections `34px 0 32px`, head-to-content `24px`; narrow layouts use `26px` section padding and `18px` head-to-content. Let dense or multiline content grow past these starting points.
- **Shape:** square corners and 1px rules. Prefer open rows over cards. At 560px the starter wraps control rows and puts bar labels/values above full-width tracks. Verify the host site's actual widths rather than assuming this breakpoint fits every component.
- **Control:** use a named radio group for exclusive choices. A checked option gets a flat amber fill with dark text; the white focus outline is separate. Keep 44px minimum height in the starter. No animated slider beneath a row of controls.
- **Finish:** optional grain is clipped inside bars and plots (`isolation: isolate`, `pointer-events: none`, soft-light overlay). The starter uses a 5px low-opacity shadow for some bright edges and a 2px low-opacity stroke shadow. Disable these in forced colors. Never apply blur or texture to a parent that contains body text or controls.

## Minimal integration

```html
<link rel="stylesheet" href="assets/mdel-design.css">
<main class="mdel">
  <div class="mdel-wrap mdel-section">
    <h1 class="mdel-title">Workshop hours</h1>
    <p class="mdel-subtitle">Weekly bench time by activity.</p>
  </div>
</main>
```

Use `<body class="mdel">` to style a full page. For a shop or portfolio, use the same typography, edges, and one accent with real photography or product work. For a reference page, use open rows, prose, and native tables. Add charts only when they answer a question.
