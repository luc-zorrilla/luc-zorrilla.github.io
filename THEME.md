# RheoFlag Design System (`assets/css/theme.css`)

A standalone, framework-free CSS design system shared across pages and projects.
It can be dropped unchanged into **RheoFlag Lab** (`Web/`) or any other static page
without Jekyll, npm, or build tooling.

## Using it in another project

1. Copy `assets/css/theme.css` into that project's static assets.
2. Add `<link rel="stylesheet" href="theme.css">` (optionally load Space Grotesk and Inter from Google Fonts).
3. Add `class="rf-root"` to `<body>` (or any wrapper) so the base resets and tokens apply.
4. Use the tokens and classes below.

Optional light theme: `<html class="rf-theme-light">`.

## Tokens

| Group | Tokens |
|---|---|
| Surfaces | `--rf-bg`, `--rf-bg-alt`, `--rf-surface`, `--rf-surface-2`, `--rf-emerald-deep`, `--rf-emerald`, `--rf-emerald-soft` |
| Neon accents | `--rf-accent` (lime-green), `--rf-lime`, `--rf-purple`, `--rf-purple-deep`, `--rf-orange`, `--rf-coral` |
| Text & lines | `--rf-text`, `--rf-text-soft`, `--rf-muted`, `--rf-border`, `--rf-border-strong`, `--rf-glass` |
| Type | `--rf-font-display`, `--rf-font-body`, `--rf-font-mono` |
| Shape & glow | `--rf-radius`, `--rf-radius-sm`, `--rf-max`, `--rf-glow`, `--rf-shadow`, `--rf-ease` |

## Reusable classes

- **Backgrounds:** `.rf-grid-bg`, `.rf-emerald-bg`, `.rf-glow-purple`, `.rf-glow-orange`, `.rf-gradient-text`
- **Layout:** `.rf-shell`, `.rf-section`, `.rf-stack`, `.rf-row`, `.rf-spacer`, `.rf-divider`
- **Cards:** `.rf-card`, `.rf-card--glow`, `.rf-card--accent-bar`
- **Interactive:** `.rf-btn`, `.rf-btn--primary`, `.rf-btn--purple`, `.rf-btn--small`
- **Labels:** `.rf-chip`, `.rf-chip--accent`, `.rf-chip--purple`, `.rf-chip--orange`, `.rf-chip--blue`, `.rf-chip--rose`, `.rf-chip--teal`, `.rf-eyebrow`, `.rf-dot`, `.rf-muted`, `.rf-soft`, `.rf-mono`, `.rf-link`

## Adapting RheoFlag Lab later

When restyling `Web/src/style.css`, map the lab's existing variables onto the
shared tokens (e.g. `--accent: var(--rf-accent)`, `--bg: var(--rf-bg)`), import
`theme.css` ahead of the lab stylesheet, and progressively replace `.panel` /
`.card` / `button` / `.chip` with `.rf-card` / `.rf-btn` / `.rf-chip`. No physics
or worker code needs to change. The lab is intentionally left untouched for now.
