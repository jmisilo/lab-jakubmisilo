import type { ReactNode } from 'react';

import { createRoot } from 'react-dom/client';

import type { LabProjectRowProps } from '@labjm/design-system';
import {
  LabExample,
  LabLink,
  PortfolioExperience,
  PortfolioExperienceRow,
  PortfolioLinks,
  PortfolioProfile,
  PortfolioWorkTabs,
} from '@labjm/design-system';

import '@labjm/design-system/styles.css';

import avatarUrl from './personal-image.webp';

import './showcase.css';

const LAB_PROJECTS = [
  {
    title: 'iMessage SDK',
    href: 'https://imessage-sdk.dev',
    note: 'Powers the AI Agent!',
    description: "A provider-neutral TypeScript SDK for iMessage providers' APIs.",
  },
  {
    title: 'Personal Assistant',
    href: 'https://lab.jakubmisilo.com/assistant',
    description:
      'Personal AI agent with calories tracking, gmail & calendar integration, and more.',
  },
  {
    title: 'Model Router',
    href: 'https://github.com/jmisilo/model-router',
    note: 'TypeScript package',
    description:
      "Routes AI interactions to the right model using evaluators like Typesafe AI's Jev.",
  },
  {
    title: 'AI SDK Directory',
    href: 'https://aisdk.directory',
    description: 'List of Vercel AI SDK projects & tools.',
  },
  {
    title: 'Portfolio reference',
    href: '#portfolio',
    description: 'Jump to the companion portfolio composition in this local reference.',
  },
] satisfies readonly LabProjectRowProps[];

const EXPERIENCE = [
  {
    company: 'Campy',
    start: 'Sep 2025',
    end: 'Present',
    position: 'Product Engineer',
    description:
      'Built a Content Machine - AI-assisted content processing workflow for new & existing content of the Campy App, automating content pre-moderation, enrichment and review process. Resulted in reducing error rate for content within the app - 6.5% -> ~0.02%, and significant reduction of time spent on manual content review.',
  },
  {
    company: 'knmstudio',
    start: 'Jan 2025',
    end: 'Oct 2025',
    position: 'Product Engineer',
    description:
      'Co-founded product development & design studio for busy startup founders. Helped to turn their problems and ideas into shipped products. I owned discovery, architecture, implementation and communication, across several projects. Shipped our own products - Pagey & AI SDK Directory.',
  },
  {
    company: 'New Native',
    start: 'May 2022',
    end: 'Dec 2024',
    position: 'Software Engineer',
    description:
      'I helped to scale lablab.ai online hackathon platform from 0 to 200k users. Planned, designed, and built an enterprise platform for NYSE x Cohere Hackathon. AI Startup of the Year 2023: The Europas Tech Startup Awards.',
  },
] as const;

const PROJECTS = [
  {
    title: 'iMessage SDK',
    headline: 'Provider-neutral TypeScript SDK for iMessage APIs',
    date: '2026 - ',
    href: 'https://imessage-sdk.dev?utm_source=jakubmisilo.com',
  },
  {
    title: 'Personal AI Agent',
    headline: 'My own AI-powered personal assistant',
    date: '2026 - ',
    href: 'https://lab.jakubmisilo.com/assistant?utm_source=jakubmisilo.com',
  },
  {
    title: 'Pagey',
    headline: 'Fastest personal page builder',
    date: 'Summer 2025',
    href: 'https://pagey.xyz?utm_source=jakubmisilo.com',
  },
  {
    title: 'Lab JM',
    headline: 'My experimentation lab',
    date: '2026 - ',
    href: 'https://lab.jakubmisilo.com?utm_source=jakubmisilo.com',
  },
  {
    title: 'AI SDK Directory',
    headline: 'List of Vercel AI SDK projects & tools',
    date: 'October 2025',
    href: 'https://aisdk.directory?utm_source=jakubmisilo.com',
  },
  {
    title: 'CLIPxGPT Captioner',
    headline: 'Image Captioning Model based on CLIP & GPT-2',
    date: '2022 - 2023',
    href: 'https://github.com/jmisilo/clip-gpt-captioning',
  },
] as const;

const BLOG_POSTS = [
  {
    title: 'Pagey - from zero to validation (and why we sunset it)',
    date: 'Feb 2026',
    href: 'https://jakubmisilo.com/blog/pagey-from-zero-to-validation',
  },
  {
    title: 'Attention to Detail',
    date: 'Jan 2026',
    href: 'https://jakubmisilo.com/blog/attention-to-detail',
  },
] as const;

function LinkList({ children }: { children: ReactNode }) {
  return <ul className="showcase-work-list">{children}</ul>;
}

function BlogList() {
  return (
    <LinkList>
      {BLOG_POSTS.map((post) => (
        <li className="showcase-work-row" key={post.href}>
          <a
            className="jm-dotted showcase-work-link"
            href={post.href}
            rel="noreferrer"
            target="_blank"
          >
            {post.title}
          </a>
          <span className="showcase-work-date">{post.date}</span>
        </li>
      ))}
    </LinkList>
  );
}

function ProjectList() {
  return (
    <LinkList>
      {PROJECTS.map((project) => (
        <li className="showcase-work-project" key={project.href}>
          <div className="showcase-work-row">
            <a
              className="jm-dotted showcase-work-link"
              href={project.href}
              rel="noreferrer"
              target="_blank"
            >
              {project.title}
            </a>
            <span className="showcase-work-date">{project.date}</span>
          </div>
          <p>{project.headline}</p>
        </li>
      ))}
    </LinkList>
  );
}

function Foundations() {
  return (
    <section
      className="jm-shell showcase-section showcase-foundations"
      data-testid="foundations"
      id="foundations"
    >
      <div className="showcase-section-heading">
        <p className="showcase-kicker">01 / foundations</p>
        <h2>Shared foundations</h2>
        <p>Color roles, type, spacing, shape and motion used by both compositions.</p>
      </div>

      <div className="showcase-foundation-grid">
        <div className="showcase-foundation-card">
          <div className="showcase-card-heading">
            <h3>Color roles</h3>
            <span className="showcase-card-note">semantic aliases</span>
          </div>
          <div className="showcase-swatches">
            {[
              ['surface', '--jm-color-surface-default', 'white'],
              ['ink', '--jm-color-text-strong', 'zinc-950'],
              ['body', '--jm-color-text-default', 'zinc-500'],
              ['readable', '--jm-color-text-readable', 'zinc-500'],
              ['subtle', '--jm-color-text-subtle', 'zinc-400'],
              ['border', '--jm-color-border-default', 'zinc-200'],
              ['healthy', '--jm-color-status-healthy', 'green'],
              ['failed', '--jm-color-status-failed', 'red-500'],
            ].map(([label, variable, value]) => (
              <div className="showcase-swatch" key={label}>
                <span
                  className="showcase-swatch-color"
                  style={{ backgroundColor: `var(${variable})` }}
                />
                <span>
                  <strong>{label}</strong>
                  <small>{value}</small>
                </span>
              </div>
            ))}
          </div>
          <p className="showcase-foundation-footnote">
            Zinc-400 keeps the source&apos;s low-contrast metadata. Zinc-500 is the readable
            alternative for normal copy.
          </p>
        </div>

        <div className="showcase-foundation-card">
          <div className="showcase-card-heading">
            <h3>Type specimen</h3>
            <span className="showcase-card-note">Inter Display</span>
          </div>
          <div className="showcase-type-specimen">
            <div className="showcase-type-line showcase-type-line--heading">
              <span>Page heading</span>
              <small>20 / 28 · 500</small>
            </div>
            <div className="showcase-type-line showcase-type-line--section">
              <span>Section heading</span>
              <small>18 / 28 · 500</small>
            </div>
            <div className="showcase-type-line">
              <span>Body copy that stays readable.</span>
              <small>16 / 24 · 400</small>
            </div>
            <div className="showcase-type-line showcase-type-line--small">
              <span>Small metadata and dates</span>
              <small>14 / 20 · 400</small>
            </div>
            <div className="showcase-type-line showcase-type-line--italic">
              <span>Optional italic note</span>
              <small>14 / 20 · italic</small>
            </div>
          </div>
        </div>

        <div className="showcase-foundation-card">
          <div className="showcase-card-heading">
            <h3>Spacing rhythm</h3>
            <span className="showcase-card-note">4 px base</span>
          </div>
          <div className="showcase-spacing-specimen">
            {[
              ['space-1', '--jm-space-1'],
              ['space-2', '--jm-space-2'],
              ['space-4', '--jm-space-4'],
              ['space-7', '--jm-space-7'],
              ['space-11', '--jm-space-11'],
            ].map(([label, variable]) => (
              <div className="showcase-spacing-line" key={label}>
                <span>{label}</span>
                <i style={{ width: `var(${variable})` }} />
              </div>
            ))}
          </div>
          <p className="showcase-foundation-footnote">
            20 px gutters · 480 / 560 / 608 px shell max widths · 1 px dividers.
          </p>
        </div>

        <div className="showcase-foundation-card">
          <div className="showcase-card-heading">
            <h3>Shape &amp; motion</h3>
            <span className="showcase-card-note">small feedback</span>
          </div>
          <div className="showcase-shape-specimen">
            <div className="showcase-shape-row">
              <span className="showcase-shape-pill showcase-shape-pill--small">4 px</span>
              <span className="showcase-shape-pill showcase-shape-pill--large">24 px</span>
              <span className="showcase-shape-pill showcase-shape-pill--full">full</span>
              <span className="showcase-shape-label">radii</span>
            </div>
            <div className="showcase-motion-row">
              <span className="jm-dotted showcase-dotted-sample">
                Dotted emphasis <span aria-hidden="true">↗</span>
              </span>
              <span className="showcase-shape-label">8.5% stroke · 3.5 px offset</span>
            </div>
            <div className="showcase-motion-row">
              <span className="showcase-motion-pair">
                <span>Link color</span>
                <strong>125 ms</strong>
              </span>
              <span className="showcase-motion-pair">
                <span>Tab selection</span>
                <strong>200 ms</strong>
              </span>
            </div>
          </div>
          <p className="showcase-foundation-footnote">
            The active tab uses a full pill and 0.95 press scale; reduced motion removes movement.
          </p>
        </div>

        <div className="showcase-foundation-card showcase-usage-card">
          <div className="showcase-card-heading">
            <h3>Usage</h3>
            <span className="showcase-card-note">public API</span>
          </div>
          <pre>
            <code>{`import { LabExample } from '@labjm/design-system';
import '@labjm/design-system/styles.css';

<main className="jm">
  <div className="jm-shell">
    <LabExample />
  </div>
</main>`}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}

function LabComposition() {
  return (
    <section className="jm-shell showcase-section showcase-composition" id="lab">
      <div className="showcase-section-heading">
        <p className="showcase-kicker">02 / lab composition</p>
        <h2>Lab example</h2>
        <p>Source-derived project rows and named API states.</p>
      </div>
      <div className="showcase-composition-surface">
        <LabExample
          id="lab-example"
          intro={
            <>
              Place to experiment. <LabLink href="#portfolio">My portfolio</LabLink>
            </>
          }
          projects={LAB_PROJECTS}
          title="Lab JM"
        />
      </div>
    </section>
  );
}

function PortfolioComposition() {
  return (
    <section
      className="jm-shell showcase-section showcase-composition"
      data-testid="portfolio-example"
      id="portfolio"
    >
      <div className="showcase-section-heading">
        <p className="showcase-kicker">03 / portfolio composition</p>
        <h2>Portfolio example</h2>
        <p>Profile, experience and work tabs from the personal homepage.</p>
      </div>
      <div className="showcase-composition-surface showcase-portfolio-surface">
        <PortfolioProfile avatarUrl={avatarUrl} name="Jakub Misiło" role="Product Engineer">
          <p>
            I&apos;m a <span className="jm-dotted">product engineer</span> building AI-powered
            products, workflows and software.
          </p>
          <p>
            Over the past <span className="jm-dotted">+4 years</span> working at startups, I{' '}
            <span className="jm-dotted">owned projects end-to-end</span> - from understanding
            users&apos; needs, designing solutions to shipping, measuring impact and iterating on
            them.
          </p>
        </PortfolioProfile>

        <PortfolioLinks
          links={[
            { label: "Let's talk", href: 'https://call.knmstudio.com' },
            { label: 'Email me', href: 'mailto:jakub.misilo@knmstudio.com' },
            { label: 'X', href: 'https://x.com/misilo_jakub' },
            { label: 'LI', href: 'https://www.linkedin.com/in/jmisilo/' },
          ]}
        />

        <PortfolioExperience title="My experience">
          {EXPERIENCE.map((row) => (
            <PortfolioExperienceRow key={`${row.company}-${row.start}`} {...row} />
          ))}
        </PortfolioExperience>

        <PortfolioWorkTabs blog={<BlogList />} projects={<ProjectList />} title="My work" />
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <div className="jm showcase-root">
      <header className="showcase-site-header">
        <div className="jm-shell showcase-site-header__inner">
          <a className="showcase-wordmark" href="#top" id="top">
            JM / design system
          </a>
          <nav aria-label="Showcase sections" className="showcase-nav">
            <a href="#foundations">Foundations</a>
            <a href="#lab">Lab</a>
            <a href="#portfolio">Portfolio</a>
          </nav>
        </div>
      </header>

      <main>
        <div className="showcase-intro jm-shell">
          <p className="showcase-kicker">A local reference</p>
          <h1>JM design system</h1>
          <p>
            Foundations, Lab and portfolio examples, bundled locally from the public package
            exports.
          </p>
        </div>
        <Foundations />
        <div className="showcase-compositions">
          <LabComposition />
          <PortfolioComposition />
        </div>
      </main>

      <footer className="showcase-footer jm-shell">
        <span>JM / local reference</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('The showcase root element is missing.');
}

document.body.classList.add('jm');
document.body.style.margin = '0';
createRoot(rootElement).render(<Showcase />);
