'use client';

import type { KeyboardEvent, ReactNode } from 'react';

import { useId, useRef, useState } from 'react';

export type PortfolioLink = { label: string; href: string; target?: string; rel?: string };
export type WorkTab = 'blog' | 'projects';
export type ExperienceRowProps = {
  company: string;
  position: string;
  start: string;
  end: string;
  description: ReactNode;
};

export function PortfolioProfile({
  avatarUrl,
  name,
  role,
  avatarAlt,
  children,
}: {
  avatarUrl: string;
  name: string;
  role: string;
  avatarAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="jm-portfolio-profile">
      <header className="jm-portfolio-profile__identity">
        <img className="jm-portfolio-profile__avatar" src={avatarUrl} alt={avatarAlt ?? name} />
        <div>
          <h1>{name}</h1>
          <p className="jm-portfolio-profile__role">{role}</p>
        </div>
      </header>
      {children && <div className="jm-portfolio-profile__content">{children}</div>}
    </section>
  );
}

export function PortfolioLinks({ links }: { links: readonly PortfolioLink[] }) {
  return (
    <nav className="jm-portfolio-links" aria-label="Profile links">
      {links.map((link, index) => (
        <span className="jm-portfolio-links__item" key={`${link.label}-${link.href}`}>
          <a
            className="jm-portfolio-link"
            href={link.href}
            target={link.target ?? '_blank'}
            rel={link.rel ?? 'noopener noreferrer nofollow'}
          >
            {link.label} <span aria-hidden="true">↗</span>
          </a>
          {index < links.length - 1 && <span className="jm-portfolio-links__separator">/</span>}
        </span>
      ))}
    </nav>
  );
}

export function PortfolioExperience({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="jm-portfolio-experience">
      <h2>{title}</h2>
      <ul className="jm-portfolio-experience__list">{children}</ul>
    </section>
  );
}

export function PortfolioExperienceRow({
  company,
  position,
  start,
  end,
  description,
}: ExperienceRowProps) {
  return (
    <li className="jm-portfolio-experience__row">
      <article>
        <div className="jm-portfolio-experience__heading">
          <h3>{company}</h3>
          <div className="jm-portfolio-experience__meta">
            <span>{position}</span>
            <span role="separator">/</span>
            <span>
              {start} - {end}
            </span>
          </div>
        </div>
        <p>{description}</p>
      </article>
    </li>
  );
}

export function PortfolioWorkTabs({
  title,
  blog,
  projects,
  defaultTab = 'blog',
  onTabChange,
}: {
  title: ReactNode;
  blog: ReactNode;
  projects: ReactNode;
  defaultTab?: WorkTab;
  onTabChange?: (tab: WorkTab) => void;
}) {
  const [tab, setTab] = useState<WorkTab>(defaultTab);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId().replaceAll(':', '');
  const tabs: readonly WorkTab[] = ['blog', 'projects'];
  const content = { blog, projects };
  const select = (next: WorkTab) => {
    setTab(next);
    onTabChange?.(next);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') return;
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const current = tabs.indexOf(tab);
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? tabs.length - 1
          : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    select(tabs[next]!);
    refs.current[next]?.focus();
  };
  return (
    <section className="jm-portfolio-work">
      <h2>{title}</h2>
      <div className="jm-portfolio-work__body" data-testid="work-tabs">
        <div className="jm-portfolio-work__tabs" role="tablist" aria-label="My work">
          {tabs.map((id, index) => (
            <button
              ref={(element) => {
                refs.current[index] = element;
              }}
              className="jm-portfolio-work__tab"
              type="button"
              role="tab"
              key={id}
              id={`${baseId}-${id}-tab`}
              aria-selected={tab === id}
              aria-controls={`${baseId}-${id}-panel`}
              tabIndex={tab === id ? 0 : -1}
              onClick={() => select(id)}
              onKeyDown={onKeyDown}
            >
              {tab === id && <span aria-hidden="true" className="jm-portfolio-work__indicator" />}
              {id === 'blog' ? 'Blog' : 'Projects'}
            </button>
          ))}
        </div>
        {tabs.map((id) => (
          <div
            className="jm-portfolio-work__panel"
            role="tabpanel"
            key={id}
            id={`${baseId}-${id}-panel`}
            aria-labelledby={`${baseId}-${id}-tab`}
            hidden={tab !== id}
          >
            {content[id]}
          </div>
        ))}
      </div>
    </section>
  );
}
