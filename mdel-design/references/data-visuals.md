# Data visuals and tables

Use the [runnable specimen](../examples/visuals.html) for complete markup and [`assets/mdel-design.css`](../assets/mdel-design.css) for classes. Keep one source of data for marks, labels, and summaries. State the unit, time span, and source. Distinguish measured, estimated, missing, and zero values. The specimen uses illustrative values, not production data.

| Reader's question | Visual |
| --- | --- |
| Which is larger? | Horizontal bars with names and amounts on the same row. |
| How did it change? | Inline SVG line plot with a named series and a time axis. |
| What is the exact value? | Native HTML table; a chart is optional. |
| How is the total composed? | Stacked bar only for additive parts of a common total. Use grouped bars when the parts need direct comparison. |
| What happens next? | Ordered steps or a simple schematic plus a readable ordered list. |

## Horizontal bars

1. Use `.mdel-bars` with marked-up list rows (`.mdel-bar-row`). Each row contains `.mdel-bar-label`, `.mdel-bar-track`, and `.mdel-bar-value`; put the exact number and unit in HTML. Mark the purely visual track `aria-hidden="true"`.
2. For a nonnegative common scale `[0, max]` with `max > 0`, the fill width is `100 × value / max` percent. Set `--mdel-length` on `.mdel-bar-fill`. Validate the domain; never silently cap an out-of-range value. Missing is not an empty bar: show `Not available` instead. For signed amounts, center a visible zero reference and draw each bar from zero toward its signed coordinate; do not extend a solid track from the chart's left edge for negative values.
3. The starter uses 24px tracks on desktop, 18px tracks beneath values on small screens, and quarter guides. Add `.mdel-bar-axis > .mdel-axis-labels` with the same range and five ticks. Adjust `--mdel-bar-value-width` on the containing section to reserve the same width for the longest formatted value in both the bar and the axis. With grouped bars, share a single scale and label each subgroup. For stacks, plot each segment from the cumulative prior amount to prior amount plus segment value. Never stack overlapping categories.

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
2. Choose a plot coordinate space, e.g. `<svg viewBox="0 0 600 240">`. Map each pair with `x = W × (t - tMin) / (tMax - tMin)` and `y = H × (1 - (v - vMin) / (vMax - vMin))`. Require finite, nonzero domain ranges. Use the same mapping for gridlines, ticks, points, and reference marks; put a `clipPath` around marks when needed. Draw grid, reference marks, and then the data. For vertical columns, use `<rect x="..." y="y" width="..." height="H - y">` on a zero baseline. Give each category one slot; leave space between bars, not between parts of a stack.
3. Use straight `M`/`L` segments by default. Apply `M` again after a missing observation so the stroke does not imply a measurement in the gap. For a static dataset, precompute `d` and put it in HTML. For dynamic data use `createElementNS('http://www.w3.org/2000/svg', 'path')`, `setAttribute('d', ...)`, and `textContent` for external labels. Never insert untrusted labels as markup.
4. Use `.mdel-plot` to frame the SVG. Default plotted height is `clamp(156px, 20vw, 210px)`. The starter keeps strokes at the same CSS-pixel width with `vector-effect: non-scaling-stroke`. If marks are only lines and rectangles, `preserveAspectRatio="none"` lets the chart fill its frame. Put tick labels in `.mdel-x-axis` / `.mdel-y-axis` as HTML so they don't squash; use the mapped percentages for irregular intervals. Keep the default aspect ratio for circles, icons, or typeset diagrams instead.
5. Assign `.mdel-series-1` (amber, solid), `.mdel-series-2` (mint, `5 4` dash) and `.mdel-series-3` (blue, `1 4` dot). Pair them with directly labeled lines or a `.mdel-legend` with matching swatches. If more than three series compete, split the view or show secondary values in a table. Use at most a few reference marks, labeled by what they mean, not how they look.
6. Use `role="img" aria-labelledby="chart-title chart-desc"`; put `<title>` and `<desc>` first with unique IDs per chart. Describe the trend and its units rather than the drawing technique. Give access to exact values in a table, a labeled list, or a download; if a tooltip exists, it is not the only path to a value.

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

With isolated points and no adjacent segment, show a marker as well. Keep it at a fixed display aspect ratio, or plot markers in a same-scale overlay.

## Native data tables

- Use `.mdel-table`, a meaningful `<caption>`, `<th scope="col">` for column names and `<th scope="row">` for row labels. Put shared units in headers (`Distance (km)`) so values can stay short. Put differing units in the values. Separate estimates from actuals with text.
- Apply `.mdel-num` to numeric columns for right alignment and tabular figures. Use a visible sign and describe what the baseline is for a delta. Only apply `.mdel-delta-good` or `.mdel-delta-caution` when improvement or harm is established; a positive sign alone does not imply either.
- Keep the table semantic on mobile. If it needs scrolling, wrap it in `.mdel-table-wrap` with `tabindex="0"`, an accessible name (`role="region" aria-labelledby="..."`), and visible focus. Isolate horizontal scrolling there, not on the page. If adding sorting, use a real button in the header and maintain `aria-sort` on the currently sorted header.
- Highlight a row only if it is genuinely current or selected. Use `aria-current="true"` for the current item, and communicate the same meaning in visible text. Do not use it for decoration or keyboard focus alone.

## Other visuals and states

- **Icons:** start at `viewBox="0 0 24 24"`, use `.mdel-icon` for a `currentColor` stroke with square caps, and hide decorative SVG from assistive tech. Give an icon-only control an accessible name on the button or link itself.
- **Schematics:** use a fixed-aspect viewBox with square nodes and well-spaced connectors. For an evenly spaced four-stop schematic of width 600 and margin 36, `xᵢ = 36 + i × (600 - 72) / 3`. A schematic shows order, not distance; map x to real distance instead if distance matters. Keep names and statuses in a semantic `.mdel-steps` list and mark the actual current step `aria-current="step"`. Hide the SVG only when the list conveys all its information.
- **Metric strip:** two to four real totals can use `.mdel-metrics` and `.mdel-metric`. Name the value and unit. Use a clear baseline for comparison; if none is useful, leave the delta out. Avoid decorative charts inside every figure.
- **Selection:** `.mdel-segmented` takes a native `fieldset` / `legend` and `.mdel-segmented-options` containing `label > input[type=radio] + span`. For script-dependent updates, hide the group until the handler binds, keep a meaningful static default, and use `role="status"` for a concise result announcement after a change. Keep controls and marks still when idle.
