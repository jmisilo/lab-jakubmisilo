# JM design system

`@labjm/design-system` is a reusable React and CSS layer derived from the Lab
index and the portfolio homepage. It keeps their visual language in one place:
Inter Display, zinc color roles, a 20 px shell gutter, dotted links, compact
status feedback, and accessible portfolio work tabs.

[Lab](../../apps/web/README.md) consumes the token stylesheet with StyleX.
The [design system app](../../apps/design-system/README.md) imports the React
components and the complete stylesheet. Both use the same local font files.
Read the [registry](./registry.json) for the public API, source provenance,
state coverage, and the settings used by the local reference.

## Use the package

Import the complete stylesheet once at the application root, then scope the
composition with `jm` and `jm-shell`:

```tsx
import {
  LabExample,
  PortfolioExperience,
  PortfolioExperienceRow,
  PortfolioLinks,
  PortfolioProfile,
  PortfolioWorkTabs,
  Stack,
} from '@labjm/design-system';

import '@labjm/design-system/styles.css';

export function Page() {
  return (
    <main className="jm">
      <div className="jm-shell">
        <LabExample />
        <PortfolioProfile
          avatarUrl="/images/personal-image.webp"
          name="Jakub Misiło"
          role="Product Engineer"
        >
          <PortfolioLinks
            links={[
              { label: 'GitHub', href: 'https://github.com/jmisilo' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jakubmisilo/' },
            ]}
          />
        </PortfolioProfile>
        <PortfolioExperience title="My experience">
          <PortfolioExperienceRow
            company="Lab"
            position="Product Engineer"
            start="2024"
            end="Present"
            description="Building useful experiments and products."
          />
        </PortfolioExperience>
        <PortfolioWorkTabs
          title="My work"
          blog={<div>Blog entries</div>}
          projects={<div>Project entries</div>}
        />
      </div>
    </main>
  );
}
```

Use the token-only entry when a host needs the foundation without component
rules:

```tsx
import '@labjm/design-system/tokens.css';
```

The public CSS entry includes the token, Lab, portfolio, and Stack styles. Do not copy
the generated values into a host stylesheet; use the semantic roles listed in
[`docs/foundations.md`](./docs/foundations.md).

Use [`Stack`](./docs/stack.md) when a composition needs a layout container. Its
`gap`, `surface`, alignment, direction, and wrapping props are closed JM
semantic choices; `className` and `style` are intentionally not accepted.

## Reference app

The [standalone reference](../../apps/design-system/README.md) owns the site
build and hosting configuration. From the repository root, run

```sh
pnpm --filter @labjm/design-system-app dev
pnpm --filter @labjm/design-system-app build
```

The app writes `apps/design-system/dist/`. Building the shared package alone
typechecks its source and validates the registry. The Node-only
`@labjm/design-system/catalog` entry generates the app's reference data at
build time.

## Public exports

The React barrel (`src/index.ts`) re-exports these runtime components:

- Lab: `LabText`, `LabSmallText`, `LabLink`, `LabDivider`, `LabProjectRow`,
  `LabStatus`, `LabStatusSkeleton`, and `LabExample`.
- Portfolio: `PortfolioProfile`, `PortfolioLinks`, `PortfolioExperience`,
  `PortfolioExperienceRow`, and `PortfolioWorkTabs`.
- Layout: `Stack` with semantic element and JM token decisions.

It also exports the public types `LabLinkProps`, `LabProjectRowProps`,
`LabStatusValue`, `LabStatusProps`, `LabExampleProps`, `PortfolioLink`,
`WorkTab`, and `ExperienceRowProps`. `LabStatus.Skeleton` is the compound
member of `LabStatus` and is equivalent to `LabStatusSkeleton`.

The CSS exports are:

| Import                            | Use                                                                 |
| --------------------------------- | ------------------------------------------------------------------- |
| `@labjm/design-system/styles.css` | Tokens plus Lab, portfolio, and Stack component styles              |
| `@labjm/design-system/tokens.css` | Foundation tokens, font faces, `.jm`, `.jm-shell`, and `.jm-dotted` |

## Composition guidance

- Put `.jm` on the composition root. It provides the font, primitive values,
  semantic role aliases, and reset needed by the components.
- Put `.jm-shell` on the centered column. Its max widths are 480 px below
  640 px, 560 px from 640 px, and 608 px from 768 px, all with 20 px inline
  gutters.
- Use `LabLink` for destinations. Relative paths stay in the current host;
  absolute `http(s)` paths are external by default and receive safe target and
  `rel` defaults.
- Keep `LabStatus` state in both visible text and its `role="status"` name.
  `healthy`, `failed`, and `loading` are the supported values; loading also
  sets `aria-busy="true"` and renders the skeleton marker.
- Pass both work lists to `PortfolioWorkTabs`. Pointer selection and
  ArrowLeft/ArrowRight/Home/End keyboard movement keep the selected tab,
  focus, and visible panel synchronized. Reduced motion removes tab movement
  and press scale.
- Use `--jm-color-text-readable` for metadata that must meet normal-text
  contrast. `--jm-color-text-subtle` preserves the source zinc-400 reference
  but is not a readable body-text role.

## Documentation

- [Foundations](./docs/foundations.md) - type, color, spacing, shell, borders,
  radii, motion, and provenance.
- [Lab](./docs/lab.md) - text, links, divider, project rows, status states,
  loading, and wrapping rules.
- [Portfolio](./docs/portfolio.md) - profile, slash-separated links,
  experience rows, tab behavior, and accessibility.
- [Stack](./docs/stack.md) - typed semantic layout choices and compile-time
  escape-hatch checks.
- [Component registry](./registry.json) - machine-readable exports, states,
  usages, source links, and verified reference settings.

## Provenance and verification settings

The system is derived from the [Lab page](https://lab.jakubmisilo.com/) and
[portfolio page](https://jakubmisilo.com/). Local source links are listed in
the registry and in the foundations document. The relevant source files are
the Lab page and layout, the Lab API status component, and the portfolio's
profile, experience, and work-switcher compositions.

The reference settings are deliberately explicit: Inter Display 400 normal,
500 normal, and 400 italic; body 16/24 px; small text 14/20 px; headings
18/28 px and 20/28 px; 20 px shell gutters; 480/560/608 px shell max widths;
and the 100/125/150/200/350 ms motion aliases. The local reference is checked
at 390, 768, and 1280 px with no external requests. A reduced-motion pass uses
`prefers-reduced-motion: reduce` and expects zero-duration tab transitions.
See [`registry.json`](./registry.json) for the complete settings object.

## Boundaries

The package does not change either live site, choose a host's avatar or
content, or make API calls. Keep page-owned links, image URLs, and Blog and
Projects content in the composition that consumes the package.
