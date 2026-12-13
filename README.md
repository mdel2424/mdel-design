# MD Design

A portable, zero-CDN web design skill for clean, modern, minimalist websites with sharp technical character. Anchored in pure neutral monochrome (dark default and light mode), bundled open-source **Geist** and **Geist Mono** variable fonts, exposed 1px hairline grids, inverted high-contrast controls, and accessible HTML tables and inline SVG charts.

## Install

Copy [`mdel-design/`](mdel-design/) into your project's `.claude/skills/` (Claude Code) or `.agents/skills/` (Codex, Pi, or Antigravity). Ask your agent to “Use MD Design.” In other harnesses, have it read [`mdel-design/SKILL.md`](mdel-design/SKILL.md).

## Previews & Examples

![MD Design desktop preview showing the Daylight Table in pure monochrome with Geist typography and 1px hairline structure](previews/desktop.webp)

- [Site specimen](mdel-design/examples/site.html) — general-purpose website layout (sticky nav, 1px structural grids, terminal block, spec rows, prose, forms, and dark/light theme switcher). [Dark preview](previews/site-dark.webp) · [Light preview](previews/site-light.webp)
- [Daylight Table](demo/index.html) — interactive solar ephemeris demo with dark/light toggle. [Mobile preview](previews/mobile.webp)
- [Workshop hours](mdel-design/examples/visuals.html) — copy-ready metrics, comparison bars, inline SVG curves, native tables, and step sequences.

Open any HTML file directly, or run `python3 -m http.server 8000` from this directory. No build step and zero third-party asset requests. The SIL OFL license for Geist and Geist Mono is included in [`mdel-design/assets/fonts/`](mdel-design/assets/fonts/).
