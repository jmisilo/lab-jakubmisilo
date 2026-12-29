# JM foundations

`tokens.css` is the shared foundation extracted from the Lab index and the
portfolio homepage. It is intentionally scoped: add `jm` to the composition
root and `jm-shell` to the centered content column.

```tsx
import '@labjm/design-system/tokens.css';

<main className="jm">
  <div className="jm-shell">...</div>
</main>;
```

All CSS custom properties use the `--jm-` prefix. Palette, type, spacing,
radius and motion values are primitives on `.jm`; semantic roles alias those
primitives. Product components should read semantic roles, not palette values.

## Shell

The two source layouts use the same 20 px inline gutter and max-width changes.
`box-sizing: border-box` means the measured column includes its gutters.

| Viewport      | `.jm-shell` max width |                         Content width at that viewport |
| ------------- | --------------------: | -----------------------------------------------------: |
| 0-639 px      |                480 px | viewport minus 40 px (390 px stays 390 px outer width) |
| 640-767 px    |                560 px |                     max width, including 20 px gutters |
| 768 px and up |                608 px |                        608 px, including 20 px gutters |

These are the original `max-w-120`, `max-w-140` and `max-w-152` values. At
390 px the measured outer column is 390 px; at 768 and 1280 px it is 608 px.

## Type

The `@font-face` declarations point at the existing Inter Display files in
`apps/web/src/app/_utils/fonts/inter-display/`. They bundle with the package
build and provide the same three shipped faces as both sites.

| Role            | Size / line height            | Weight / style                                       |
| --------------- | ----------------------------- | ---------------------------------------------------- |
| Body            | 16 / 24 px                    | 400 normal                                           |
| Small metadata  | 14 / 20 px                    | 400 normal (500 where the portfolio source sets it)  |
| Section heading | 18 / 28 px                    | 500 normal                                           |
| Page heading    | 20 / 28 px                    | 500 normal                                           |
| Dotted emphasis | inherits its surrounding size | 400 normal, `8.5%` dotted stroke and `3.5 px` offset |

The computed source captures report Inter Display at body 16/24, headings
20/28, small text 14/20, and a 1.36 px dotted stroke at body size. Use
`.jm-dotted` for the shared underline treatment.

## Semantic color pairs

Values below use the source Tailwind zinc palette. Contrast is WCAG relative
luminance for the foreground/background pair, rounded to two decimals. `AA`
means at least 4.5:1 for normal text.

| Foreground role                      | Background role             |          Ratio | Result / use                           |
| ------------------------------------ | --------------------------- | -------------: | -------------------------------------- |
| `text-default` (`zinc-500`)          | `surface-default` (`white`) |         4.83:1 | AA; body copy and Lab metadata         |
| `text-strong` (`zinc-950`)           | `surface-default` (`white`) |        19.90:1 | AA; headings                           |
| `text-emphasis` (`zinc-800`)         | `surface-default` (`white`) |        14.89:1 | AA; dotted labels and selected links   |
| `text-link` (`zinc-800`)             | `surface-default` (`white`) |        14.89:1 | AA; portfolio links                    |
| `text-link-muted` (`zinc-500`)       | `surface-default` (`white`) |         4.83:1 | AA; Lab's portfolio link               |
| `text-link-muted-hover` (`zinc-700`) | `surface-default` (`white`) |        10.44:1 | AA; muted link hover                   |
| `text-subtle` (`zinc-400`)           | `surface-default` (`white`) |         2.62:1 | Reference-only, not readable body text |
| `text-readable` (`zinc-500`)         | `surface-default` (`white`) |         4.83:1 | Safe alternative for zinc-400 metadata |
| `text-selection` (`zinc-600`)        | `surface-selection`         | approx. 6.78:1 | Selection foreground/background        |

The source sites use `zinc-400` for low-emphasis metadata (ratio 2.62:1).
Preserve it as `--jm-color-text-subtle` for visual parity, but use
`--jm-color-text-readable` (`zinc-500`) whenever metadata needs normal-text
readability. Healthy status is the source's `#52B371` marker and failed status
is `red-500`; status components should expose their state as an accessible
name rather than rely on color alone.

## Spacing, borders and tabs

The spacing primitives preserve the source's 4 px rhythm and the non-scale
values used by the pages (`9 px`, `19 px`, and `54 px`). The shared divider is
`--jm-color-border-default` (`zinc-200`) at 1 px. The available radii are 4 px
for compact skeletons, 24 px for large rounded surfaces, and a full pill.

Portfolio work tabs use `--jm-tab-padding-inline` (19 px),
`--jm-tab-padding-block` (5 px), a full radius, and a `zinc-200` indicator at
70% opacity. Their color/scale transition is 200 ms with the source's
standard ease; the active press scale is 0.95. `prefers-reduced-motion`
removes the transition in the foundation scope.

Link color transitions use 125 ms and the source cubic-bezier
`cubic-bezier(0.4, 0, 0.2, 1)`. The other extracted motion durations are
100 ms, 150 ms, and 350 ms; use the named duration aliases rather than adding
new timings.

## Provenance

- [Lab page source](../../../apps/web/src/app/page.tsx) and [Lab layout](../../../apps/web/src/app/layout.tsx)
- [Lab status source](../../../apps/web/src/app/_components/api-status.tsx)
- [Portfolio homepage source](https://github.com/jmisilo/portfolio-v2/blob/main/src/app/page.tsx)
- [Portfolio experience source](https://github.com/jmisilo/portfolio-v2/blob/main/src/app/_components/experience.tsx)
- [Captured Lab and portfolio measurements](../../../.factory/reference/comparison.md)
- [Extracted Lab stylesheet](../../../.factory/lab.css) and [portfolio stylesheet](../../../.factory/portfolio.css)

The original deployed pages are [lab.jakubmisilo.com](https://lab.jakubmisilo.com/)
and [jakubmisilo.com](https://jakubmisilo.com/). No route in either site is
changed by this package.
