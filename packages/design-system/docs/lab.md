# Lab primitives and composition

## Description

The Lab set renders index copy, links, project rows, status feedback, and loading state as React pieces.

`import { LabDivider, LabExample, LabLink, LabProjectRow, LabSmallText, LabStatus, LabStatusSkeleton, LabText } from '@labjm/design-system'`; source: `src/lab.tsx` and `src/lab.css`.

## Examples

```tsx
<LabExample />
<LabProjectRow title="Model Router" href="https://github.com/jmisilo/model-router" note="TypeScript package" description="Routes AI interactions to the right model." />
<LabStatusSkeleton label="API status" />
```

### Example files

| File                                          | Covers                               |
| --------------------------------------------- | ------------------------------------ |
| `src/lab.tsx`                                 | Composition, rows, links, and states |
| `src/lab.test.tsx`                            | Primitive and state fixtures         |
| `apps/web/src/app/page.tsx`                   | Source links and project data        |
| `apps/web/src/app/_components/api-status.tsx` | Source status and skeleton           |

## Variants

### status

`healthy`, `failed`, and `loading` expose the matching visible state and accessible name.

### external

Omitted `external` infers `http(s)` links as external; `true` or `false` forces the behavior.

### projects / statuses

Default rows are source-derived; callers can supply rows with relative or `#` links. Default statuses show all three states; callers can supply a list.

## States

- Default: foundation type roles and dotted links.
- Hover/focus: link color changes and focus is outlined.
- Healthy/failed: semantic dot color and state name.
- Loading: visible `loading`, `aria-busy="true"`, and an in-place skeleton.
- Wrapping: titles and descriptions use `overflow-wrap: anywhere`.

## Props

- `LabText`, `LabSmallText`: native `p` and `small` props.
- `LabLink`: required `href`; optional `external`, `target`, `rel`, and anchor props. External defaults are `_blank` and `noopener noreferrer`.
- `LabDivider`: native `hr` props; role defaults to `separator`.
- `LabProjectRow`: required `title`, `href`; optional `description`, `note`, `external`, and `li` props.
- `LabStatus`: optional `status` (`healthy | failed | loading`) and `label`, plus `div` props. Defaults: loading and `API status`.
- `LabStatusSkeleton`: `LabStatus` props except `status`; always loading.
- `LabExample`: optional `title`, `intro`, `projects`, `statuses`, and `section` props. Default title: `Lab JM`.

## Usage

### When to use

Use `LabProjectRow` for linked experiment copy; use `LabStatus` or `LabStatusSkeleton` for a named async state.

### When not to use

Use portfolio tabs for work selection and a button for state-changing actions; Lab links are destinations.

### Rules

- `rule/lab-relative-destination`: Use relative `href` for local destinations. Evidence: source relative branch; Check: link primitive test.
  - Don't: `<LabLink href="https://lab.jakubmisilo.com/assistant" external>Assistant</LabLink>`
  - Do: `<LabLink href="/assistant">Assistant</LabLink>`
- `rule/lab-external-destination`: Use absolute links with safe defaults. Evidence: source external branch; Check: link primitive test.
  - Don't: `<LabLink href="https://example.com" target="_self">Example</LabLink>`
  - Do: `<LabLink href="https://example.com">Example</LabLink>`
- `rule/lab-status-name`: Keep state in visible text and the `role="status"` name. Evidence: `LabStatus` and status test; Check: status test.
  - Don't: `<div className="dot bg-green-500" aria-label="API status" />`
  - Do: `<LabStatus status="healthy" />`
- `rule/lab-project-wrap`: Keep wrapping at narrow widths. Evidence: wrapping selectors in `src/lab.css`; Check: 390 px review.
  - Don't: `<LabProjectRow title={<span style={{ whiteSpace: 'nowrap' }}>A very long title</span>} href="#" />`
  - Do: `<LabProjectRow title="A very long title" href="#" />`

### Content

Use source title casing, sentence-like descriptions, and short notes; notes render in parentheses and italics.

### Anti-slop

Not applicable: `src/lab.test.tsx` asserts the source link, row, and status structure.

### Limits

Use 20 px shell gutters and 480/560/608 px max widths; measure a title at 390 px before imposing a character limit.

## Accessibility

Links and keyboard behavior are native; external arrows are decorative. Divider is `hr[role=separator]`, rows are `li`, and statuses are `role=status` named `API status: healthy|failed|loading`; loading adds `aria-busy=true`. Sources: `src/lab.tsx`, `src/lab.test.tsx`.

## Tokens

Type: `--jm-font-size-sm`, `--jm-line-height-sm`, `--jm-font-size-heading-xl`, `--jm-line-height-heading`. Color: `--jm-color-text-link`, `--jm-color-text-link-hover`, `--jm-color-text-readable`, `--jm-color-border-default`, `--jm-color-status-healthy`, `--jm-color-status-failed`, `--jm-color-status-loading`. Shape/spacing: `--jm-decoration-dotted-thickness`, `--jm-decoration-dotted-offset`, `--jm-radius-full`, `--jm-space-0-5`, `--jm-space-1`, `--jm-space-1-5`, `--jm-space-2`, `--jm-space-4`.

## Related

`docs/foundations.md` defines shared shell/type roles; `apps/web/src/app/_components/api-status.tsx` is the async status source. Use portfolio components for selection behavior.

## Sources

`src/lab.tsx`, `src/lab.css`, `src/lab.test.tsx`, `apps/web/src/app/page.tsx`, `apps/web/src/app/_components/api-status.tsx`, `docs/foundations.md`.

## Conflicts

No unresolved conflicts; scoped CSS and native anchors map the source's Tailwind and Next `Link` behavior.

## Guessed at

The default status list shows all states because this component is also a state reference; the source page displays one live result and one fallback at a time.
