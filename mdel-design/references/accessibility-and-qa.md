# Accessibility and QA

Validate the working page in a browser, not just the stylesheet. Use the project's test stack when available; the skill itself requires none.

| Check | Pass condition |
| --- | --- |
| Desktop, tablet, phone | At 1440, 1024, 768, 390, and 320 CSS pixels, no document-level horizontal scroll. Purpose and primary task sit near the top. Only labeled table or code regions scroll sideways when needed. |
| Dark and light themes | If light mode (`data-theme="light"` or `data-theme="auto"`) is supported, verify both themes for surface separation, hairline legibility, inverted active states, and SVG series contrast. |
| 200% text | Labels, nav items, buttons, and headings wrap cleanly without clipping or overlap. Reduce tick counts before shrinking axis labels. |
| Keyboard and touch | Skip link works on full pages. Tab reaches nav, buttons, inputs, controls, and scrollable regions with crisp `:focus-visible` outlines. Native radio groups support arrow keys; interactive targets are at least `44px` tall. |
| Contrast & screen reading | Body, muted copy, and controls meet WCAG AA contrast (`4.5:1` text, `3:1` UI borders/graphics) without polar `#000000`/`#ffffff` halation. Reading columns stay within `50–75ch` (~8–12 words) on desktop. Status dots, deltas, and multi-series marks always pair color with text, sign, or stroke pattern. |
| Forced colors & reduced motion | Selection, focus, borders, and SVG patterns remain legible in `forced-colors: active`. No perpetual animations; any transition respects `prefers-reduced-motion: reduce`. |
| No script / failed fetch | Primary content and data remain readable without JavaScript. Controls that require JS stay hidden until bound; unavailable charts explain why in plain text. |
| Values and geometry | Bars start at zero and match stated numbers. Plot ticks, marks, and legends share exact domains; charts and tables agree on every figure. |
| Local assets & hygiene | Local `Geist` and `Geist Mono` variable fonts load with zero network/console errors. No serif fallbacks, no arbitrary decorative color palettes, no drop shadows or fake window chrome. |

Inspect actual desktop and mobile screenshots before signing off. Report the exact viewports, themes, and interactive checks verified.
