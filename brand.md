# zbsearch brand guidelines

Official visual identity for **zbsearch** — a vector search framework.

Implementation lives in the docs site (`apps/docs/`): tokens in [`apps/docs/lib/brand.ts`](apps/docs/lib/brand.ts), theme in [`apps/docs/app/global.css`](apps/docs/app/global.css), logo at [`apps/docs/public/logo.svg`](apps/docs/public/logo.svg).

---

## Brand essence

**fast. minimal. open source.** **0 bullshit.** (the motto line uses JetBrains Mono; the last phrase is Red `#E63946`)

| Pillar | Message |
| --- | --- |
| Blazing fast | Built for performance and scale. |
| Developer first | Clean, minimal, no abstractions. |
| Open source | No lock-in. No vendor. Ever. |
| Built for the community | Not for investors. |

---

## Logo

### Mark

The logo mark is a forward-leaning stylized **E** with a pixelated left edge — speed, data, and motion. Always use the provided SVG; do not redraw or distort.

| Asset | Path |
| --- | --- |
| Logo mark (SVG) | `apps/docs/public/logo.svg` |
| React component | `LogoMark` in `apps/docs/components/site-logo.tsx` |

### Wordmark

Always lowercase: **zbsearch**

Split the wordmark: **`zb`** in Red (`#E63946`), **`search`** in foreground (Charcoal on light, Off White on dark).

Never: `ZBSearch`, `Z B Search`, `ZeeBeeSearch` in product UI (docs content may reference the spoken name “zee bee search” where helpful).

### Tagline

**vector search framework** — secondary line under the wordmark. Muted gray, smaller size.

### Layout variants

| Variant | Use |
| --- | --- |
| **Horizontal** | Navbar, docs sidebar — mark + `zbsearch` |
| **Stacked** | Hero, marketing — mark centered above wordmark + tagline |
| **Mark only** | Favicon, app icon, tight spaces |

### Logo colors

| Context | Mark | Background |
| --- | --- | --- |
| Light UI | Red `#E63946` | Off White `#F5F3F0` |
| Dark UI | Red `#E63946` | Charcoal `#0D0D0D` |
| App icon (filled) | White mark on Red, or Red mark on Off White | Per brand sheet |

### Clear space

Keep at least the height of the mark as padding on all sides. Do not place the logo on busy imagery or low-contrast backgrounds.

### Don’t

- Stretch, rotate, or recolor the mark (except approved monochrome white on dark)
- Add shadows, gradients, or outlines to the mark
- Replace the mark with a generic search icon
- Use the old “ZBSearch” casing in chrome/navigation

---

## Color palette

| Name | Hex | Role |
| --- | --- | --- |
| **Red** | `#E63946` | Primary accent — CTAs, active nav, emphasis, icons, motto |
| **Off White** | `#F5F3F0` | Light mode background, primary button text |
| **Charcoal** | `#0D0D0D` | Dark mode background, light mode body text |
| **Gray** | `#7A7A7A` | Secondary text, borders, muted UI |

### CSS tokens

```css
--color-brand-red: #e63946;
--color-brand-off-white: #f5f3f0;
--color-brand-charcoal: #0d0d0d;
--color-brand-gray: #7a7a7a;
```

Tailwind utilities: `text-brand-red`, `bg-brand-red`, `border-brand-red`, etc.

### Usage

- **Red** — primary buttons, links on hover, active sidebar items, stat highlights, feature icon containers
- **Off White / Charcoal** — page backgrounds (light/dark); high contrast with foreground text
- **Gray** — descriptions, taglines, captions; never for primary actions

Avoid introducing extra accent colors except functional cases (e.g. Cloudflare orange `#F6821F` on the Deploy CTA).

---

## Typography

### Space Grotesk — UI & headings

| Weight | Use |
| --- | --- |
| Regular (400) | Body copy, descriptions |
| Medium (500) | Nav labels, card titles |
| Bold (700) | Hero headlines, stats |

Loaded via `next/font/google`. CSS variable: `--font-space-grotesk`. Applied as `font-sans` on `body`.

### JetBrains Mono — code & motto

| Weight | Use |
| --- | --- |
| Regular (400) | Code blocks, inline code, file names |
| Medium (500) | Emphasized technical labels (optional) |

CSS variable: `--font-jetbrains-mono`. Applied via `font-mono` and automatically on `pre` / `code` in the docs theme.

### Motto styling

```
fast. minimal. open source. 0 bullshit.
```

- Entire line: JetBrains Mono
- `fast. minimal. open source.` — Gray (`#7A7A7A`)
- `0 bullshit.` — Red (`#E63946`)

Use the `BrandMotto` component or match this pattern manually.

### Type scale (landing / marketing)

| Element | Font | Notes |
| --- | --- | --- |
| Hero headline | Space Grotesk Bold | Large, tight tracking |
| Tagline | JetBrains Mono | Small, lowercase, gray |
| Section titles | Space Grotesk Semibold/Bold | |
| Body | Space Grotesk Regular | Relaxed line height |
| Code samples | JetBrains Mono | Syntax-highlighted blocks |

---

## UI patterns

### Buttons

| Type | Style |
| --- | --- |
| Primary | Red background, Off White text, rounded-full |
| Secondary | Border, card background, neutral text |
| Cloudflare | Orange border accent — partner CTA only |

### Feature / pillar icons

- Line icons in **Red** on `bg-brand-red/10` with `border-brand-red/20`
- Prefer custom feature icons in `apps/docs/components/icons/` over generic stock icons for core concepts (vector, hybrid, BM25, etc.)

### Dark & light mode

Both modes use the same four colors. Theme toggles swap Off White ↔ Charcoal backgrounds while Red stays the accent.

### Hero wireframe terrain

The landing hero uses a custom canvas effect (`HeroParticleField`) — not the `particles.js` library. It renders an animated 3D wireframe mesh at the bottom of the hero, matching the brand graphic:

- Positioned in the lower ~52vh of the hero, behind copy (`pointer-events-none`, `aria-hidden`)
- Nodes + connecting lines in muted foreground gray; depth drives opacity and line weight
- Subtle sine-wave terrain animation; respects `prefers-reduced-motion` (static frame)
- Top fade uses `--color-fd-background` so it blends in light and dark themes
- Pair with `HeroBrandLockup` (horizontal mark + `zb` / `search` split + tagline + motto)

---

## Voice & tone

- Direct, technical, no marketing fluff
- Short sentences; lead with performance and developer experience
- “Zero-bs” / “no bullshit” is on-brand when used sparingly
- Prefer **zbsearch** (lowercase) in product UI; explain the Orama fork in body copy, not in the logo

---

## File reference

| File | Purpose |
| --- | --- |
| `brand.md` | This document |
| `apps/docs/lib/brand.ts` | Canonical name, colors, fonts, logo path |
| `apps/docs/public/logo.svg` | Logo mark |
| `apps/docs/components/site-logo.tsx` | `LogoMark`, `SiteLogo`, `BrandMotto` |
| `apps/docs/app/global.css` | Theme overrides (colors + fonts) |
| `apps/docs/app/layout.tsx` | Font loading (Space Grotesk, JetBrains Mono) |

---

## Checklist for new UI

- [ ] Logo from `logo.svg` — not a placeholder icon
- [ ] Wordmark lowercase: `zbsearch`
- [ ] Colors from the four-color palette only
- [ ] Space Grotesk for UI text; JetBrains Mono for code/motto
- [ ] Red reserved for emphasis and primary actions
- [ ] Works in both light (Off White) and dark (Charcoal) modes
