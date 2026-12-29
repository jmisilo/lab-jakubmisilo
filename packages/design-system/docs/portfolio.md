## Description

Portfolio primitives compose an identity profile, slash-separated links, experience rows, and accessible Blog/Projects tabs.

`import { PortfolioProfile, PortfolioLinks, PortfolioExperience, PortfolioExperienceRow, PortfolioWorkTabs } from '@labjm/design-system'`, client code, `src/portfolio.tsx`.

Sources: `src/portfolio.tsx` props and markup; `src/portfolio.css` layout, type, color and motion.

## Examples

Composition using the content slots supplied by the component:

```tsx
<PortfolioProfile avatarUrl="/images/personal-image.webp" name="Jakub Misiło" role="Product Engineer" />
<PortfolioLinks links={links} />
<PortfolioExperience title="My experience">
  {experience.map((row) => <PortfolioExperienceRow key={row.company} {...row} />)}
</PortfolioExperience>
<PortfolioWorkTabs title="My work" blog={<BlogList />} projects={<ProjectList />} />
```

### Example files

| File                     | Covers                       | Caption                                       |
| ------------------------ | ---------------------------- | --------------------------------------------- |
| `src/portfolio.test.tsx` | profile, links, row and tabs | pointer, keyboard and reduced-motion fixtures |
| `docs/portfolio.md`      | composition                  | public usage                                  |

Sources: the composition mirrors `portfolio-v2/src/app/page.tsx`, `experience.tsx` and `my-work-client.tsx` without importing that repository.

## Variants

### `defaultTab`

- `blog`: the initial selected tab.
- `projects`: the initial selected tab.

### `links`

- Any readonly `PortfolioLink[]`; the package does not choose contact details.

### content slots

- `blog` and `projects`: arbitrary React content, so callers compose real lists.

## States

- Profile and experience are static content states.
- A tab is selected with `aria-selected="true"`, a pill indicator, and `tabIndex=0`; the other tab is unfocused and hidden.
- Focused tabs and panels have a visible outline; pressed tabs use the source scale feedback.
- Reduced motion removes tab transition, animation and pressed scale in the CSS media query.

## Props

- `PortfolioProfile`: `avatarUrl` required; `name`, `role`, `avatarAlt` required/optional as shown in the signature; `children` is the profile content slot.
- `PortfolioLinks`: required readonly `links`; each link has `label`, `href`, and optional `target`/`rel`.
- `PortfolioExperience`: required `title` and `children` slots.
- `PortfolioExperienceRow`: required `company`, `position`, `start`, `end`, and `description`.
- `PortfolioWorkTabs`: required `title`, `blog`, and `projects`; `defaultTab` defaults to `blog`; `onTabChange` is optional.

## Usage

### When to use

Use the primitives for a centered personal profile with work history and two work lists. Pass page-owned copy and links through the slots.

### When not to use

Do not use the tabs for unrelated navigation; use ordinary links instead. Do not use the profile for a product account card.

### Rules

- `rule/portfolio-tabs-content-slots`: When rendering work lists, pass each list through `blog` or `projects`, because both tab panels and their ARIA relationships are owned by `PortfolioWorkTabs`. Evidence: `portfolio.tsx` content slots and `portfolio.test.tsx` synchronization test. Check: test `pnpm --filter @labjm/design-system test`.
  - Don't: `<PortfolioWorkTabs title="Work" />`
  - Do: `<PortfolioWorkTabs title="Work" blog={<BlogList />} projects={<ProjectList />} />`

### Content

Pass the source's labels, dates, descriptions and destinations as caller-owned strings or nodes. Keep link labels short enough to remain slash-separated at the 390px shell width.

### Anti-slop

Not applicable: no additional package call site exists in this checkout; the example is copied from the source composition.

### Limits

NEEDS REVIEW (not measured): measure the longest custom link label and tab content at the 390px shell width before adding another default slot.

## Accessibility

The profile uses a semantic heading and `img` alt text. Links use native anchors. Work controls use native buttons in a `tablist`, `tab` roles, `aria-selected`, `aria-controls`, and paired `tabpanel` roles. ArrowLeft/ArrowRight/Home/End move focus and selection; Enter/Space retain native button activation. Focus stays on the newly selected tab.

## Tokens

Portfolio CSS reads `--jm-space-1`, `--jm-space-3-5`, `--jm-space-4`, `--jm-space-6`, `--jm-space-7`, `--jm-font-size-sm`, `--jm-line-height-sm`, `--jm-font-weight-medium`, `--jm-color-text-readable`, `--jm-color-text-default`, `--jm-color-text-link`, `--jm-color-text-link-hover`, `--jm-color-border-default`, `--jm-tab-padding-inline`, `--jm-tab-padding-block`, `--jm-tab-radius`, `--jm-tab-indicator`, `--jm-tab-transition-duration`, `--jm-tab-transition-easing`, and `--jm-tab-active-scale` from `tokens.css`.

## Related

Use the Lab composition for project rows and health statuses. Use `jm-shell`, `jm-dotted` and the shared token roles from `docs/foundations.md` around this portfolio composition.
