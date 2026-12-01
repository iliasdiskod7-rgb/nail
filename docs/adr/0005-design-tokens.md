# 5. Visual direction: soft pink and gold

- Status: accepted
- Date: 2026-12-01

## Decision
Tokens are defined in `frontend/src/app/globals.css` (Tailwind 4 `@theme`):

| Token | Value | Use |
|---|---|---|
| `bg` | `#FFF7F8` | page background |
| `blush` | `#F9E1E6` | cards, sections |
| `accent` | `#B23C6B` | buttons, links, highlights |
| `accent-strong` | `#A3355F` | hover/pressed |
| `ink` | `#3A2430` | text |
| `ink-soft` | `#6B4F5C` | secondary text |
| `gold` | `#C9A45C` | thin lines, icons, ornaments: **never text** (2.2:1 on `bg`) |

All text pairs were checked against WCAG 2.1 AA (≥ 4.5:1). The original accent `#C2477A`
measured 4.45:1 on `bg`, so we darkened it to `#B23C6B` (5.3:1).

Typography: **Noto Serif Display** for headings and **Manrope** for body text. Both include Greek
glyphs, and the first-proposed Fraunces/Playfair do not. `next/font` self-hosts both families,
so pages make no request to Google and need no cookie consent.
