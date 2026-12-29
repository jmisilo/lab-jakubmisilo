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

  const render = (element: ReactElement) => {
    act(() => {
      root.render(element);
    });
    return container;
  };

  beforeEach(() => {
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it('renders the shared text, small text, link, and divider primitives', () => {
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
    expect(links[0]?.getAttribute('href')).toBe('/assistant');
    expect(links[0]?.getAttribute('target')).toBeNull();
    expect(links[1]?.getAttribute('href')).toBe('https://example.com');
    expect(links[1]?.getAttribute('target')).toBe('_blank');
    expect(links[1]?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(links[1]?.getAttribute('data-external')).toBe('true');
    expect(container.querySelector('[role="separator"]')).not.toBeNull();
  });

  it('renders a project row with a wrapping title, optional italic note, and description', () => {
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
    expect(row).not.toBeNull();
    expect(row?.querySelector('a')?.getAttribute('href')).toBe('/projects/example');
    expect(row?.querySelector('.jm-lab-project-note')?.textContent).toBe('(TypeScript package)');
    expect(row?.querySelector('.jm-lab-project-description')?.textContent).toContain(
      'A description that remains readable',
    );
    expect(
      row?.querySelector('.jm-lab-project-title')?.classList.contains('jm-lab-project-title'),
    ).toBe(true);
  });

  it.each([
    ['healthy', 'API status: healthy'],
    ['failed', 'API status: failed'],
    ['loading', 'API status: loading'],
  ] as const)('exposes the %s status visibly and by accessible name', (status, name) => {
    render(<LabStatus status={status} />);

    const statusNode = container.querySelector('[role="status"]');
    expect(statusNode?.getAttribute('aria-label')).toBe(name);
    expect(statusNode?.textContent).toContain(status);
    expect(statusNode?.getAttribute('data-status')).toBe(status);
    if (status === 'loading') {
      expect(statusNode?.getAttribute('aria-busy')).toBe('true');
      expect(statusNode?.querySelector('.jm-lab-status-skeleton')).not.toBeNull();
    } else {
      expect(statusNode?.getAttribute('aria-busy')).toBeNull();
      expect(statusNode?.querySelector('.jm-lab-status-skeleton')).toBeNull();
    }
  });

  it('keeps the loading skeleton available as an explicit state pattern', () => {
    render(<LabStatusSkeleton label="API status" />);

    const statusNode = container.querySelector('[role="status"]');
    expect(statusNode?.getAttribute('aria-label')).toBe('API status: loading');
    expect(statusNode?.getAttribute('aria-busy')).toBe('true');
    expect(statusNode?.querySelector('.jm-lab-status-skeleton')).not.toBeNull();
  });

  it('composes the Lab example with internal and external rows and every status state', () => {
    render(<LabExample />);

    expect(container.querySelector('[data-testid="lab-example"]')).not.toBeNull();
    expect(container.querySelectorAll('.jm-lab-project-row').length).toBeGreaterThanOrEqual(2);
    expect(container.querySelectorAll('.jm-lab-status')).toHaveLength(3);
    expect(container.querySelector('a[href="/assistant"]')).not.toBeNull();
    expect(
      container.querySelector('a[href="https://imessage-sdk.dev"]')?.getAttribute('target'),
    ).toBe('_blank');
  });
});
