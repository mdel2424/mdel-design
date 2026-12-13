# Accessibility and QA

Validate the working page in a browser, not just the stylesheet. Use the project's test stack when available; the skill itself requires none.

| Check | Pass condition |
| --- | --- |
| Desktop, tablet, phone | At 1440, 1024, 768, 390, and 320 CSS pixels, no document-level horizontal scroll. Purpose and main task are near the top. Where necessary, only a labeled table or diagram region scrolls sideways. |
| 200% text | Labels, controls, and headings wrap without clipping or overlap. Tick labels remain legible; reduce their number before reducing their size. |
| Keyboard and touch | A skip link works on full pages. Tab reaches labeled controls and scroll regions. Focus is visible. Native radio groups support arrows; tap targets are at least 44px high in the starter. |
| Foundations | Body and controls meet WCAG AA contrast on their actual backgrounds. Use closed captions, visible text, shape, line pattern, or sign where relevant; do not rely on hue. Run automated accessibility checks when available, then inspect manually. |
| Forced colors and reduced motion | Patterns, selection, and focus still work. Grain and glow go away in forced colors. No continuous animation; any optional motion respects reduced-motion preferences. |
| No script / failed fetch | Primary data and context remain readable. A control that cannot act is not shown. An unavailable chart has a static reference or a plain explanation. |
| Values and geometry | A bar starts at the right baseline and matches its stated value. Plot ticks, marks and legend use the same domains; the correct series updates. Compare at least one mark and result by hand. |
| Asset loading | Custom font files and visual assets resolve locally. Check computed fonts and the network panel; there should be no asset errors. |

Inspect one screenshot at actual mobile size, with and without the texture, before signing off. If meaning depends on the finish rather than labels or marks, fix the underlying component.
