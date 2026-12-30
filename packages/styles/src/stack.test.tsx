import type { ReactElement } from 'react';
import type { Root } from 'react-dom/client';

import { act } from 'react';
import { createRoot } from 'react-dom/client';

import { Stack } from './stack';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

// These are intentional compile-time contract fixtures. If any starts
// compiling, the primitive has regained an arbitrary styling escape hatch.
// @ts-expect-error Stack does not accept arbitrary class names.
const invalidStackClassName = <Stack className="gap-8" />;
// @ts-expect-error Stack does not accept arbitrary inline styles.
const invalidStackStyle = <Stack style={{ gap: '17px' }} />;
// @ts-expect-error Stack accepts only named JM spacing decisions.
const invalidStackGap = <Stack gap="17px" />;
// @ts-expect-error Stack accepts only named JM surface roles.
const invalidStackSurface = <Stack surface="zinc-100" />;
void invalidStackClassName;
void invalidStackStyle;
void invalidStackGap;
void invalidStackSurface;

describe('Stack', () => {
  let container: HTMLDivElement;
  let root: Root;
  const render = (element: ReactElement) => act(() => root.render(element));

  beforeEach(() => {
    container = document.body.appendChild(document.createElement('div'));
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it('renders a semantic element with named layout decisions', () => {
    render(
      <Stack
        align="center"
        as="nav"
        direction="row"
        gap="section"
        justify="between"
        surface="subtle"
        wrap="wrap"
        aria-label="Primary"
      >
        <Stack as="ul" gap="compact">
          <Stack as="li">One</Stack>
        </Stack>
      </Stack>,
    );

    const nav = container.querySelector('nav');
    expect(nav).not.toBeNull();
    expect(nav?.getAttribute('class')).toBe('jm-stack');
    expect(nav?.getAttribute('data-jm-stack')).toBe('true');
    expect(nav?.getAttribute('data-jm-stack-gap')).toBe('section');
    expect(nav?.getAttribute('data-jm-stack-surface')).toBe('subtle');
    expect(nav?.getAttribute('data-jm-stack-align')).toBe('center');
    expect(nav?.getAttribute('data-jm-stack-direction')).toBe('row');
    expect(nav?.getAttribute('data-jm-stack-justify')).toBe('between');
    expect(nav?.getAttribute('data-jm-stack-wrap')).toBe('wrap');
    expect(nav?.getAttribute('aria-label')).toBe('Primary');
    expect(nav?.hasAttribute('style')).toBe(false);
    expect(nav?.querySelector('ul > li')?.textContent).toBe('One');
  });

  it('uses stable JM defaults and keeps native attributes available', () => {
    render(<Stack id="content">Copy</Stack>);

    const node = container.querySelector('[data-jm-stack]');
    expect(node?.getAttribute('data-jm-stack-gap')).toBe('comfortable');
    expect(node?.getAttribute('data-jm-stack-surface')).toBe('default');
    expect(node?.getAttribute('data-jm-stack-align')).toBe('stretch');
    expect(node?.getAttribute('data-jm-stack-direction')).toBe('column');
    expect(node?.getAttribute('data-jm-stack-justify')).toBe('start');
    expect(node?.getAttribute('data-jm-stack-wrap')).toBe('nowrap');
    expect(node?.getAttribute('id')).toBe('content');
    expect(node?.textContent).toBe('Copy');
  });
});
