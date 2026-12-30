import type { ReactNode } from 'react';
import type { Root } from 'react-dom/client';

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { act } from 'react';
import { createRoot } from 'react-dom/client';

import {
  PortfolioExperience,
  PortfolioExperienceRow,
  PortfolioLinks,
  PortfolioProfile,
  PortfolioWorkTabs,
} from './portfolio';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let roots: Root[] = [];
function mount(node: ReactNode) {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  roots.push(root);
  act(() => root.render(node));
  return host;
}

afterEach(() => {
  act(() => roots.forEach((root) => root.unmount()));
  roots = [];
  document.body.innerHTML = '';
});

describe('portfolio composition', () => {
  it('renders the profile avatar, slash-separated links and composable experience rows', () => {
    const host = mount(
      <>
        <PortfolioProfile avatarUrl="/avatar.webp" name="Ada Lovelace" role="Product Engineer">
          <p>Building useful products.</p>
        </PortfolioProfile>
        <PortfolioLinks
          links={[
            { label: 'Email me', href: 'mailto:ada@example.com' },
            { label: 'X', href: 'https://x.example' },
          ]}
        />
        <PortfolioExperience title="My experience">
          <PortfolioExperienceRow
            company="Campy"
            position="Product Engineer"
            start="Sep 2025"
            end="Present"
            description="Built a content machine."
          />
        </PortfolioExperience>
      </>,
    );
    expect(host.querySelector('img')?.getAttribute('src')).toBe('/avatar.webp');
    expect(host.textContent).toContain('Building useful products.');
    expect(host.querySelectorAll('.jm-portfolio-links__separator')).toHaveLength(1);
    expect(host.textContent).toContain('Campy');
    expect(host.textContent).toContain('Sep 2025 - Present');
  });

  it('keeps selection, visible content and aria state synchronized on pointer selection', () => {
    const host = mount(
      <PortfolioWorkTabs
        title="My work"
        blog={<p>Article list</p>}
        projects={<p>Project list</p>}
      />,
    );
    const tabs = () => [...host.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const panels = () => [...host.querySelectorAll<HTMLDivElement>('[role="tabpanel"]')];
    expect(tabs()[0]?.getAttribute('aria-selected')).toBe('true');
    expect(panels()[0]?.hasAttribute('hidden')).toBe(false);
    expect(panels()[1]?.hasAttribute('hidden')).toBe(true);
    act(() => tabs()[1]!.click());
    expect(tabs()[1]?.getAttribute('aria-selected')).toBe('true');
    expect(panels()[0]?.hasAttribute('hidden')).toBe(true);
    expect(panels()[1]?.hasAttribute('hidden')).toBe(false);
    expect(host.textContent).toContain('Project list');
  });

  it('moves focus and selects the next tab with ArrowRight', () => {
    const host = mount(
      <PortfolioWorkTabs title="My work" blog="Blog list" projects="Projects list" />,
    );
    const tabs = [...host.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    tabs[0]!.focus();
    act(() =>
      tabs[0]!.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'ArrowRight' })),
    );
    expect(document.activeElement).toBe(tabs[1]);
    expect(tabs[1]?.getAttribute('aria-selected')).toBe('true');
    expect(tabs[0]?.getAttribute('tabindex')).toBe('-1');
  });

  it('removes tab movement and scale in the reduced-motion CSS branch', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/portfolio.css'), 'utf8');
    expect(css).toMatch(/prefers-reduced-motion:\s*reduce/);
    expect(css).toMatch(/transition-duration:\s*0ms/);
    expect(css).toMatch(/animation:\s*none/);
    expect(css).toMatch(/\.jm-portfolio-work__tab:active\s*\{\s*scale:\s*1/);
  });
});
