---
name: jm-design-system
description: Use the JM Lab and portfolio design system in a local React composition.
metadata:
  summary: Apply JM tokens and accessible examples
---

# JM design system

Use `@labjm/design-system` when a page should share the visual language of
lab.jakubmisilo.com and jakubmisilo.com. Keep content and destinations in the
calling page; this package supplies the foundation and reusable compositions.

## Start here

1. Read the [README](./README.md) for imports and composition rules.
2. Read [foundations](./docs/foundations.md) before choosing a color, type,
   spacing, radius, or motion role.
3. Read [Lab docs](./docs/lab.md) or [portfolio docs](./docs/portfolio.md) for
   component props, states, accessibility, and usage rules.
4. Check [registry.json](./registry.json) when you need the exact export,
   source link, state list, or verified reference setting.

## Required setup

Import `@labjm/design-system/styles.css` once and put `className="jm"` on the
composition root. Put `className="jm-shell"` on the centered content column.
For foundations only, import `@labjm/design-system/tokens.css` instead.

Prefer semantic aliases such as `--jm-color-text-readable` and
`--jm-color-border-default` over palette primitives. Preserve the 20 px shell
gutter and the 480/560/608 px max-width steps. Keep the existing Inter Display
faces and use the documented 14/16/18/20 px type roles.

## Component rules

- Use `LabLink` for destinations. Relative paths are local; absolute `http(s)`
  paths infer external behavior and get safe defaults.
- Use `LabProjectRow` for linked experiment copy. Its title and description
  wrap at narrow widths; `note` is optional italic metadata.
- Use `LabStatus` for healthy, failed, and loading feedback. Keep the state in
  visible text and the accessible `role="status"` name. Use
  `LabStatusSkeleton` when loading is the only state needed.
- Give `PortfolioProfile` caller-owned avatar and identity content. Compose
  links with `PortfolioLinks` and experience with `PortfolioExperience` and
  `PortfolioExperienceRow`.
- Pass both `blog` and `projects` slots to `PortfolioWorkTabs`. Its native
  buttons manage selection, focus, panels, and reduced motion.
- Use `Stack` for layout containers. Choose `gap`, `surface`, `align`,
  `justify`, `direction`, and `wrap` from its named JM unions; do not add a
  `className` or inline `style` escape hatch.

## Public API

Runtime exports: `LabText`, `LabSmallText`, `LabLink`, `LabDivider`,
`LabProjectRow`, `LabStatus`, `LabStatusSkeleton`, `LabExample`,
`PortfolioProfile`, `PortfolioLinks`, `PortfolioExperience`,
`PortfolioExperienceRow`, `PortfolioWorkTabs`, and `Stack`.

Type exports: `LabLinkProps`, `LabProjectRowProps`, `LabStatusValue`,
`LabStatusProps`, `LabExampleProps`, `PortfolioLink`, `WorkTab`, and
`ExperienceRowProps`. `LabStatus.Skeleton` is also available as the compound
loading member.

## References

- [README and real usage](./README.md)
- [Foundations and token roles](./docs/foundations.md)
- [Lab component states](./docs/lab.md)
- [Portfolio component states](./docs/portfolio.md)
- [Stack layout primitive](./docs/stack.md)
- [Exports, provenance, and verified settings](./registry.json)
