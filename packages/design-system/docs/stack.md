# Stack layout primitive

`Stack` is the closed JM layout primitive for repeated content. It renders a
native semantic element and accepts named layout decisions only. Arbitrary
`className`, inline `style`, pixel gaps, and palette values are deliberately
not part of `StackProps`; add a named decision to the package when the system
needs one.

```tsx
import { Stack } from '@labjm/design-system';

<Stack as="section" gap="section" surface="subtle" aria-labelledby="heading">
  <h2 id="heading">Projects</h2>
  <Stack as="ul" gap="compact">
    <Stack as="li">A project</Stack>
  </Stack>
</Stack>;
```

## Decisions

| Prop        | Accepted values                                                                                   | Default       | Purpose                                            |
| ----------- | ------------------------------------------------------------------------------------------------- | ------------- | -------------------------------------------------- |
| `as`        | `article`, `aside`, `div`, `footer`, `form`, `header`, `li`, `main`, `nav`, `ol`, `section`, `ul` | `div`         | Preserve native HTML semantics while adding layout |
| `gap`       | `none`, `tight`, `compact`, `comfortable`, `section`                                              | `comfortable` | Choose the JM spacing rhythm between children      |
| `surface`   | `default`, `subtle`, `muted`, `selection`, `skeleton`                                             | `default`     | Choose the JM surface role behind the stack        |
| `align`     | `start`, `center`, `end`, `stretch`                                                               | `stretch`     | Choose cross-axis alignment                        |
| `justify`   | `start`, `center`, `end`, `between`                                                               | `start`       | Choose main-axis distribution                      |
| `direction` | `column`, `row`                                                                                   | `column`      | Choose the main axis                               |
| `wrap`      | `nowrap`, `wrap`                                                                                  | `nowrap`      | Allow children to continue on another line         |

Native attributes such as `id`, `aria-*`, `data-*`, and `onClick` are forwarded
to the selected element. `className` and `style` are excluded so the JM token
contract cannot be bypassed at a call site.

## Accessibility

Use `as` to retain the meaning of the content: `nav` for navigation, `main` for
the primary document content, and `ul`/`li` for lists. Add an accessible name
with `aria-label` or `aria-labelledby` when the selected landmark needs one.
The primitive does not add a role that could conflict with the native element.

## Checks

`src/stack.test.tsx` includes positive semantic rendering checks and
`@ts-expect-error` fixtures for arbitrary classes, inline styles, raw gaps, and
raw surfaces. The source-derived catalog also verifies the exported Stack
component and every named union at build time.
