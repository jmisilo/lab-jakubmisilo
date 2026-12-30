import type { ReactElement } from 'react';
import type { Root } from 'react-dom/client';

import { act } from 'react';
import { createRoot } from 'react-dom/client';

import {
  LabDivider,
  LabExample,
  LabLink,
  LabProjectRow,
  LabSmallText,
  LabStatus,
  LabStatusSkeleton,
  LabText,
} from './lab';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

describe('Lab primitives and patterns', () => {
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

  it('renders text, small text, internal/external links, and a divider', () => {
    render(
      <div className="jm">
        <LabText>Body copy</LabText>
        <LabSmallText>Metadata</LabSmallText>
        <LabLink href="/assistant">Internal destination</LabLink>
        <LabLink href="https://example.com">External destination</LabLink>
        <LabDivider />
      </div>,
    );
    expect(container.querySelector('.jm-lab-text')?.textContent).toBe('Body copy');
    expect(container.querySelector('.jm-lab-small')?.textContent).toBe('Metadata');
    const links = [...container.querySelectorAll('a')];
    expect(links).toHaveLength(2);
    expect(links[0]?.getAttribute('target')).toBeNull();
    expect(links[1]?.getAttribute('target')).toBe('_blank');
    expect(links[1]?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(container.querySelector('[role="separator"]')).not.toBeNull();
  });

  it('renders an annotated project row with wrapping copy', () => {
    render(
      <ul className="jm">
        <LabProjectRow
          title="A long project title that wraps without overflowing the Lab shell"
          href="/projects/example"
          note="TypeScript package"
          description="A description that remains readable when the available column becomes narrow."
        />
      </ul>,
    );
    const row = container.querySelector('.jm-lab-project-row');
    expect(row?.querySelector('a')?.getAttribute('href')).toBe('/projects/example');
    expect(row?.querySelector('.jm-lab-project-note')?.textContent).toBe('(TypeScript package)');
    expect(row?.querySelector('.jm-lab-project-description')?.textContent).toContain('readable');
  });

  it('names healthy, failed, and loading status states and exposes the skeleton', () => {
    for (const status of ['healthy', 'failed', 'loading'] as const) {
      render(<LabStatus status={status} />);
      const node = container.querySelector('[role="status"]');
      expect(node?.getAttribute('aria-label')).toBe(`API status: ${status}`);
      expect(node?.textContent).toContain(status);
      expect(node?.getAttribute('data-status')).toBe(status);
      expect(node?.querySelector('.jm-lab-status-skeleton') !== null).toBe(status === 'loading');
    }
    render(<LabStatusSkeleton label="API status" />);
    expect(container.querySelector('[role="status"]')?.getAttribute('aria-busy')).toBe('true');
  });

  it('composes internal and external rows with every status state', () => {
    render(<LabExample />);
    expect(container.querySelector('[data-testid="lab-example"]')).not.toBeNull();
    expect(container.querySelectorAll('.jm-lab-project-row')).toHaveLength(2);
    expect(container.querySelectorAll('.jm-lab-status')).toHaveLength(3);
    expect(container.querySelector('a[href="/assistant"]')).not.toBeNull();
    expect(
      container.querySelector('a[href="https://imessage-sdk.dev"]')?.getAttribute('target'),
    ).toBe('_blank');
  });
});
