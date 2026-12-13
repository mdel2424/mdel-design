# MD Design

A portable design skill for compact, dark websites. It includes the type and color system, a scoped stylesheet, and recipes for SVG charts, tables, controls, and responsive layouts.

## Install

Copy [`mdel-design/`](mdel-design/) into your project's `.claude/skills/` (Claude Code) or `.agents/skills/` (Codex or Pi). Ask your agent to “Use MD Design.” In other harnesses, have it read [`mdel-design/SKILL.md`](mdel-design/SKILL.md).

## Examples

![Daylight Table desktop screenshot showing colored comparison bars and a seasonal line chart on a dark background](previews/desktop.webp)

- [Daylight Table](demo/index.html) — interactive demo. [Mobile preview](previews/mobile.webp)
- [Workshop hours](mdel-design/examples/visuals.html) — copy-ready bars, inline SVG, tables, and steps.

Open either HTML file directly, or run `python3 -m http.server 8000` from this directory. No build or third-party asset requests. Font licenses are included in [`mdel-design/assets/fonts/`](mdel-design/assets/fonts/).
