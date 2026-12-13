# Data visuals and tables

Use the [visuals specimen](../examples/visuals.html) for complete markup and [`assets/mdel-design.css`](../assets/mdel-design.css) for classes. Keep one source of data for marks, labels, and summaries. State the unit, time span, and source. Distinguish measured, estimated, missing, and zero values.

| Reader's question | Visual |
| --- | --- |
| Which is larger? | Horizontal bars with names and amounts on the same row. |
| How did it change? | Inline SVG line plot with named series and a time axis. |
| What is the exact value? | Native HTML table; a chart is optional. |
| How is the total composed? | Stacked bar only for additive parts of a common total. Use grouped bars when parts need direct comparison. |
| What happens next? | Ordered steps or a simple schematic plus a readable ordered list. |

## Horizontal bars

1. Use `.mdel-bars` with marked-up list rows (`.mdel-bar-row`). Each row contains `.mdel-bar-label`, `.mdel-bar-track`, and `.mdel-bar-value`; put the exact number and unit in HTML. Mark the purely visual track `aria-hidden="true"`.
2. For a nonnegative common scale `[0, max]` with `max > 0`, the fill width is `100 × value / max` percent. Set `--mdel-length` on `.mdel-bar-fill`. Validate the domain; never silently cap an out-of-range value. Missing is not an empty bar: show `Not available` instead. For signed amounts, center a visible zero reference and draw each bar from zero toward its signed coordinate.
3. The starter uses `20px` flat matte tracks on desktop, `16px` tracks beneath values on small screens, and quarter guides. Add `.mdel-bar-axis > .mdel-axis-labels` with the same range and five ticks. Adjust `--mdel-bar-value-width` on the containing section to reserve matching width for the longest formatted value. For single-series bars, leave them in `.mdel-series-1` (high-contrast monochrome `--mdel-ink`).

```html
<li class="mdel-bar-row mdel-series-1">
  <span class="mdel-bar-label"><span class="mdel-bar-name">Cutting</span></span>
  <span class="mdel-bar-track" aria-hidden="true">
    <span class="mdel-bar-fill" style="--mdel-length: 66.6667%"></span>
  </span>
  <span class="mdel-bar-value">8h</span>
</li>
```

## Inline SVG plots

1. Define the x and y domains in real units. Use elapsed time for unequal intervals and equal slots for discrete categories. Bars must start at zero; a narrowed line-chart domain is acceptable if clearly labeled and not filled down to a misleading baseline.
2. Choose a plot coordinate space, e.g. `<svg viewBox="0 0 600 240">`. Map each pair with `x = W × (t - tMin) / (tMax - tMin)` and `y = H × (1 - (v - vMin) / (vMax - vMin))`. Require finite, nonzero domain ranges. Use the same mapping for gridlines, ticks, points, and reference marks; add a `clipPath` when needed. Draw grid, reference marks, and then the data.
3. Use straight `M`/`L` segments by default. Apply `M` again after a missing observation so the stroke does not imply a measurement in the gap. For static datasets, precompute `d` in HTML. For dynamic data use `createElementNS('http://www.w3.org/2000/svg', 'path')`, `setAttribute('d', ...)`, and `textContent` for external labels. Never insert untrusted labels as markup.
4. Use `.mdel-plot` to frame the SVG (flat `--mdel-surface`, crisp 1px `--mdel-edge`, no texture or blur). Default plotted height is `clamp(160px, 21vw, 220px)`. Keep strokes crisp with `vector-effect: non-scaling-stroke`. If marks are only lines and rectangles, `preserveAspectRatio="none"` fills the frame cleanly. Put tick labels in `.mdel-x-axis` / `.mdel-y-axis` as HTML so they never distort. Keep default aspect ratio for circles, icons, or diagrams.
5. Assign monochrome-first series roles with distinct stroke patterns: `.mdel-series-1` (high-contrast `--mdel-ink`, solid), `.mdel-series-2` (functional `--mdel-blue`, `5 4` dash), and `.mdel-series-3` (neutral mid-gray, `1 4` dot). Pair them with direct labels or `.mdel-legend`. If more than three series compete, split the view or show secondary values in a table.
6. Use `role="img" aria-labelledby="chart-title chart-desc"`; place `<title>` and `<desc>` first with unique IDs per chart. Describe the trend and units rather than the drawing technique. Provide exact values in a table, labeled list, or download.

```js
// Points are [timestamp, value] pairs sorted by timestamp. Use null for missing.
function pathFor(points, mapX, mapY) {
  let start = true;
  let d = '';
  for (const [time, value] of points) {
    if (!Number.isFinite(time) || !Number.isFinite(value)) {
      start = true;
      continue;
    }
    d += `${start ? 'M' : 'L'}${mapX(time).toFixed(2)} ${mapY(value).toFixed(2)}`;
    start = false;
  }
  return d;
}
```

## Native data tables

- Use `.mdel-table`, a meaningful `<caption>`, `<th scope="col">` for column names, and `<th scope="row">` for row labels. Put shared units in headers (`Latency (ms)`) so values stay compact.
- Apply `.mdel-num` to numeric columns for right alignment and tabular figures. Use a visible sign (`+` / `-`) and state the baseline for deltas. Only apply `.mdel-delta-good`, `.mdel-delta-caution`, or `.mdel-delta-danger` when improvement or harm is established.
- Keep tables semantic on mobile. Wrap wide tables in `.mdel-table-wrap` with `tabindex="0"`, `role="region"`, `aria-labelledby`, and visible focus so horizontal scrolling stays isolated to the table.
- Highlight a row only if it is genuinely current or selected, using `aria-current="true"` plus visible text.

## Other visuals and states

- **Icons:** Start at `viewBox="0 0 24 24"`, use `.mdel-icon` (`currentColor`, `1.5px` stroke, square caps), and hide decorative SVG from assistive tech. Give icon-only buttons an accessible label.
- **Schematics:** Use a fixed-aspect viewBox with square nodes and well-spaced connectors. Keep names and statuses in a semantic `.mdel-steps` list and mark the current step `aria-current="step"`.
- **Metric strip:** Two to four real totals use `.mdel-metrics` and `.mdel-metric`. Name the value and unit; omit decorative sparklines or unsupported deltas.
- **Selection:** `.mdel-segmented` takes a native `fieldset` / `legend` and `.mdel-segmented-options` containing `label > input[type=radio] + span`. Selected state uses crisp monochrome inversion (`--mdel-accent-bg` / `--mdel-accent-ink`). Keep a static default and announce script-driven updates with `role="status"`.
