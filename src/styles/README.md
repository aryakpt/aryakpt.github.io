# Design system

Neo-brutalist styling: paper background, ink-black 3px borders, hard offset shadows, square corners,
flat loud colors, and a slight "sticker" tilt on labels.

All values live in [`tokens.css`](./tokens.css). Component stylesheets only reference tokens.

## File map

| File | Contents |
| --- | --- |
| `tokens.css` | Design tokens (CSS custom properties). The single source of truth. |
| `base.css` | Imports tokens, plus reset, element defaults, section typography and buttons. Every page imports it first. |
| `pageHeader.css` | Shared listing-page parts: page header, back link, filter bar, empty state. |
| `navbar.css`, `footer.css` | Site chrome. |
| `blogCard.css`, `projectCard.css` | Card components. |
| `index.css`, `blogs.css`, `projects.css`, `blogDetail.css` | Page-specific layout. |

## Rules

1. **No raw values in components.** Use a token for every color, font size, spacing, border, shadow and duration.
   If a value is missing, add it to `tokens.css` instead of hardcoding it.
2. **Spacing is a strict 4px grid.** `padding`, `margin` and `gap` use `--space-*` only.
3. **Text sizes are even**, and multiples of 4 wherever the step is not too coarse.
4. **Semantic before palette.** Use `--color-text`, `--color-primary` and the other role tokens for meaning.
   Use palette tokens (`--color-pink`, …) only for decorative color blocking, such as stat cards.
5. **Interactive elements** lift on hover (`--lift` with a `*-lift` shadow), press on `:active`
   (`--press-*` with `--shadow-none`), and keep the global dashed `:focus-visible` outline.
   Also add a `prefers-reduced-motion` fallback.

## Tokens

### Color

| Token | Use |
| --- | --- |
| `--color-bg` | Page background (paper) |
| `--color-surface` / `--color-surface-alt` | Cards and buttons / hover fills, zebra rows |
| `--color-inverse` | Dark blocks: footer, table head, active filter |
| `--color-text` / `-muted` / `-subtle` | Headings / body copy / meta text |
| `--color-text-inverse` | Text on `--color-inverse` |
| `--color-border`, `--color-shadow` | Ink for borders and shadows |
| `--color-primary` (yellow) | Main CTA, labels, highlights |
| `--color-secondary` (pink) | Hover fills, secondary blocks |
| `--color-tertiary` (blue) | Section blocks, link hovers |
| `--color-highlight` (lime) | Active nav item, tags, inline code |

Palette: `--color-ink`, `--color-ink-soft`, `--color-ink-muted`, `--color-paper`, `--color-cream`,
`--color-white`, `--color-yellow`, `--color-pink`, `--color-blue`, `--color-lime`, `--color-orange`.

### Typography

Fonts: `--font-sans` (Space Grotesk) and `--font-mono` (Space Mono).
Weights: `--weight-regular`, `--weight-medium`, `--weight-bold`.

| Static size | px | Fluid size | Range (px) |
| --- | --- | --- | --- |
| `--text-xs` | 12 | `--text-lead` | 16 → 18 |
| `--text-sm` | 14 | `--text-h4` | 20 → 24 |
| `--text-base` (`--text-body`) | 16 | `--text-h3` | 24 → 32 |
| `--text-lg` | 20 | `--text-h2` | 28 → 44 |
| `--text-xl` | 24 | `--text-h1` | 32 → 52 |
| `--text-2xl` | 32 | `--text-display` | 40 → 84 |
| `--text-3xl` | 44 | | |

**Type presets** bundle weight, size, line-height and family for the `font` shorthand:

```css
.my-label {
  font: var(--type-label);
  text-transform: uppercase;
}
```

| Preset | Used for |
| --- | --- |
| `--type-display` | Hero name, page titles |
| `--type-h1` … `--type-h4` | Headings |
| `--type-title` | Card titles |
| `--type-lead` | Intro paragraphs |
| `--type-body` | Default body text |
| `--type-prose` | Long-form article text |
| `--type-small` | Card excerpts, tables |
| `--type-button` | Buttons and filters (mono) |
| `--type-label` / `--type-label-sm` | Tags, badges, meta (mono) |

`font` resets `letter-spacing` and `text-transform` is not part of it. Set those after the preset.
To change only the size, override `font-size` after the preset.

Line height: `--leading-none`, `--leading-display`, `--leading-tight`, `--leading-snug`, `--leading-normal`,
`--leading-relaxed`, `--leading-loose`. Tracking: `--tracking-tighter`, `--tracking-tight`, `--tracking-snug`,
`--tracking-wide`, `--tracking-wider`.

### Spacing (4px grid)

The suffix is the multiple of 4px: `--space-3` = 12px.

| Token | px | Token | px |
| --- | --- | --- | --- |
| `--space-1` | 4 | `--space-8` | 32 |
| `--space-2` | 8 | `--space-10` | 40 |
| `--space-3` | 12 | `--space-12` | 48 |
| `--space-4` | 16 | `--space-14` | 56 |
| `--space-5` | 20 | `--space-18` | 72 |
| `--space-6` | 24 | `--space-20` | 80 |
| `--space-7` | 28 | `--space-22` | 88 |

### Layout

`--container-max` (1260px), `--container-prose` (760px), `--measure` (600px), `--measure-wide` (820px),
`--section-pad-x` / `--section-pad-x-mobile`, `--section-pad-y` / `--section-pad-y-mobile`.

Breakpoints are written as literals because CSS variables do not work in `@media`:
`600px` (sm), `900px` (md: mobile layout below this), `1200px` (lg).

### Borders, shadows, interaction

- Borders: `--border` (3px), `--border-thin` (2px), `--border-dashed`, `--border-width`.
- Radius: `--radius-none` (default), `--radius-full`.
- Shadows, from small to large: `--shadow-xs`, `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-xl`.
  Hover pairs are `--shadow-sm-lift` and `--shadow-md-lift`. Use `--shadow-none` for pressed states and animations.
- Movement: `--lift`, `--lift-lg`, `--press-sm`, `--press-md`.
- Tilt: `--tilt-xs`, `--tilt-sm`, `--tilt-md`, `--tilt-lg`. For the opposite direction, use `rotate(calc(var(--tilt-sm) * -1))`.

### Motion and layers

`--duration-fast` (0.12s), `--duration-base` (0.24s), `--duration-slow` (0.3s),
`--ease-standard`, `--ease-bounce`. Layer: `--z-nav`.

## Example: a new component

```css
.note-card {
  padding: var(--space-6);
  background: var(--color-surface);
  border: var(--border);
  box-shadow: var(--shadow-md);
  transition:
    transform var(--duration-fast) var(--ease-standard),
    box-shadow var(--duration-fast) var(--ease-standard);
}

.note-card:hover {
  transform: var(--lift);
  box-shadow: var(--shadow-md-lift);
}

.note-card-title {
  font: var(--type-h4);
  color: var(--color-text);
  margin-bottom: var(--space-2);
}

.note-card-tag {
  font: var(--type-label);
  text-transform: uppercase;
  padding: var(--space-1) var(--space-2);
  background: var(--color-highlight);
  border: var(--border-thin);
}
```
