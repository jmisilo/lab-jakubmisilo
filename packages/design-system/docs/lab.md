# Lab primitives and composition

## Description

The Lab set renders experiment-index copy, links, project rows, status feedback, and loading state as reusable React pieces.

`import { LabDivider, LabExample, LabLink, LabProjectRow, LabSmallText, LabStatus, LabStatusSkeleton, LabText } from '@labjm/design-system'`, client or server code, `src/lab.tsx` and `src/lab.css`.

Sources: `src/lab.tsx`, `src/lab.css`, `apps/web/src/app/page.tsx`, and `apps/web/src/app/_components/api-status.tsx`.

## Examples

The default composition is the service-free Lab reference:

```tsx
<LabExample />
```

The project-row and loading patterns are:

```tsx
<LabProjectRow
  title="Model Router"
  href="https://github.com/jmisilo/model-router"
  tag="TypeScript package"
  headline="Routes AI interactions to the right model using evaluators like Typesafe AI's Jev."
/>
<LabStatusSkeleton label="API status" />
```

### Example files

| File                                          | Covers                                                             | Caption                         |
| --------------------------------------------- | ------------------------------------------------------------------ | ------------------------------- |
| `src/lab.tsx`                                 | Composition, rows, links, and all status states                    | Default local Lab reference     |
| `src/lab.test.tsx`                            | Text, small text, links, divider, rows, status names, and skeleton | React-act/jsdom fixture         |
| `apps/web/src/app/page.tsx`                   | Internal/external links and project data                           | Original Lab call site          |
| `apps/web/src/app/_components/api-status.tsx` | Healthy/failed dot and Suspense skeleton                           | Original async status call site |

## Variants

### status

- `healthy`, `failed`, and `loading` expose the matching visible state and accessible name.
- `ok` is accepted as a source-compatible alias and normalizes to `healthy`.

### external

- Omitted: `http(s)` destinations are external; relative destinations stay in the current window.
- `true` or `false`: force the destination behavior, regardless of URL shape.

### note / tag

- `note` is the optional annotation; `tag` is its source-data alias. `note` wins when both exist.

### projects / statuses

- Omitted `projects` use the two source-derived default rows; supplied rows can use relative or `#` destinations for an offline host.
- Omitted `statuses` show `healthy`, `failed`, and `loading`; supplied values control the state list.

## States

- Default: body and small copy inherit the foundation type roles; links have dotted underlines.
- Hover: links transition to `--jm-color-text-link-hover`.
- Focus: links expose a `:focus-visible` outline; native Enter activates them.
- Healthy / failed: the status dot uses the matching semantic color and the name includes the state.
- Loading: `aria-busy="true"`, visible `loading` text, and an in-place skeleton are rendered.
- Wrapping: titles and descriptions use `overflow-wrap: anywhere` to stay inside the shell.

## Props

- `LabText`, `LabSmallText`: native `p` and `small` props.
- `LabLink`: `href: string`, `external?: boolean`, `target?: string`, `rel?: string`, and native anchor props. Absolute `http(s)` URLs infer external behavior and default to `_blank` plus `noopener noreferrer`.
- `LabDivider`: native `hr` props; `role` defaults to `separator`.
- `LabProjectRow`: `title`, `href`, `description?`, `headline?`, `note?`, `tag?`, `external?`, and native `li` props. `description` wins over `headline`; `note` wins over `tag`.
- `LabStatus`: `status?`, `state?`, `label?`, and native `div` props. Status values are `healthy | failed | loading | ok`; default is loading and default label is `API status`.
- `LabStatusSkeleton`: `LabStatus` props except `status` and `state`; it always renders loading.
- `LabExample`: `title?`, `intro?`, `projects?`, `statuses?`, and native `section` props. Default title is `Lab JM`.

## Usage

### When to use

- Use `LabProjectRow` for a title link, optional annotation, and supporting description.
- Use `LabStatus` or `LabStatusSkeleton` for a small async check that needs a named state region.

### When not to use

- For portfolio work selection, use the portfolio tab pattern instead; project rows do not select content.
- For an action that changes application state, use a button instead; `LabLink` is a destination anchor.

### Rules

- `rule/lab-relative-destination`: Use a relative `href` for local destinations so they stay in the current window. Evidence: the relative branch in `apps/web/src/app/page.tsx`; Check: `renders the shared text, small text, link, and divider primitives`.
  - Don't: `<LabLink href="https://lab.jakubmisilo.com/assistant" external>Assistant</LabLink>`
  - Do: `<LabLink href="/assistant">Assistant</LabLink>`
- `rule/lab-external-destination`: Let absolute links use the safe external defaults. Evidence: the external branch in `apps/web/src/app/page.tsx`; Check: `renders the shared text, small text, link, and divider primitives`.
  - Don't: `<LabLink href="https://example.com" target="_self">Example</LabLink>`
  - Do: `<LabLink href="https://example.com">Example</LabLink>`
- `rule/lab-status-name`: Keep the state in visible text and the `role="status"` name; a colored dot alone cannot name the result. Evidence: `LabStatus` and the status-name test; Check: `exposes the %s status visibly and by accessible name`.
  - Don't: `<div className="dot bg-green-500" aria-label="API status" />`
  - Do: `<LabStatus status="healthy" />`
- `rule/lab-project-wrap`: Keep title and description wrapping so narrow shells do not clip copy. Evidence: `.jm-lab-project-title` and `.jm-lab-project-description`; Check: 390 px review.
  - Don't: `<LabProjectRow title={<span style={{ whiteSpace: 'nowrap' }}>A very long title</span>} href="#" />`
  - Do: `<LabProjectRow title="A very long title" href="#" />`

### Content

Use the source title casing, sentence-like `headline` copy, and short `note`/`tag` annotations. The component adds parentheses and italic styling to the annotation. Source: `PROJECTS` in `apps/web/src/app/page.tsx`.

### Anti-slop

Not applicable: the existing Lab call site is the source implementation, and `src/lab.test.tsx` asserts the same link, row, and status structure.

### Limits

The shared shell uses 20 px gutters and max widths 480, 560, and 608 px at the 0, 640, and 768 px breakpoints. Keep the existing `overflow-wrap: anywhere`; measure a representative title at 390 px before imposing a character limit.

## Accessibility

`LabLink` is a native anchor with the caller's name, native keyboard activation, and a visible focus outline. External arrows are decorative. `LabDivider` is a native `hr` with `role="separator"`; project rows are native `li` elements. `LabStatus` is `role="status"` with names such as `API status: healthy`, `API status: failed`, and `API status: loading`; loading adds `aria-busy="true"`. These facts come from `src/lab.tsx` and `src/lab.test.tsx`.

## Tokens

- Type: `--jm-font-size-body`, `--jm-line-height-body`, `--jm-font-size-sm`, `--jm-line-height-sm`, `--jm-font-size-heading-xl`, `--jm-line-height-heading`, `--jm-font-weight-medium`.
- Color: `--jm-color-text-default`, `--jm-color-text-strong`, `--jm-color-text-link`, `--jm-color-text-link-hover`, `--jm-color-text-readable`, `--jm-color-border-default`, `--jm-color-status-healthy`, `--jm-color-status-failed`, `--jm-color-status-loading`.
- Decoration, shape, spacing: `--jm-decoration-dotted-thickness`, `--jm-decoration-dotted-offset`, `--jm-radius-sm`, `--jm-radius-full`, `--jm-space-0-5`, `--jm-space-1`, `--jm-space-1-5`, `--jm-space-2`, `--jm-space-4`.

## Related

- `docs/foundations.md`: shared shell, typography, and semantic role contract.
- `apps/web/src/app/_components/api-status.tsx`: source-specific async status reference.
- Portfolio profile, experience, and work-tab components: use those for selection behavior rather than destination-only project rows.

## Sources

- `src/lab.tsx`, `src/lab.css`, `src/lab.test.tsx`
- `apps/web/src/app/page.tsx`, `apps/web/src/app/_components/api-status.tsx`
- `docs/foundations.md`

## Conflicts

No unresolved conflicts. The source uses Tailwind and Next `Link`; this package maps the same measured roles to scoped CSS and native anchors so it stays framework-neutral.

## Guessed at

- The default status list shows all three states because the component is also a state reference; the source page displays one live result and one Suspense fallback at a time.
