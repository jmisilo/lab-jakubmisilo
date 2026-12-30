import type { ComponentType, KeyboardEvent, ReactNode } from 'react';

import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';

import {
  LabExample,
  LabLink,
  PortfolioExperience,
  PortfolioExperienceRow,
  PortfolioLinks,
  PortfolioProfile,
  PortfolioWorkTabs,
  Stack,
} from '@labjm/design-system';

import * as Examples from './examples';
import examplesSource from './examples.tsx?raw';
import avatarUrl from './personal-image.webp';

import '@labjm/design-system/styles.css';
import './showcase.css';

type PageId = 'introduction' | 'foundations' | 'components' | 'curated';
type Route = PageId | { kind: 'component'; name: string };
type ExampleProps = { avatarUrl?: string };
type JMCatalog = typeof __JM_CATALOG__;
type JMCatalogComponent = JMCatalog['components'][number];
type JMCatalogToken = JMCatalog['tokens'][number];

const PAGE_IDS: readonly PageId[] = ['introduction', 'foundations', 'components', 'curated'];

const PAGE_META: Record<PageId, { label: string; description: string }> = {
  introduction: {
    label: 'Introduction',
    description:
      'The colors, type, spacing and React components behind Lab JM and Jakub Misiło’s portfolio.',
  },
  foundations: {
    label: 'Foundations',
    description: 'Semantic color, type, spacing, shape and motion decisions from the package.',
  },
  components: {
    label: 'Components',
    description: 'The public React exports with live states, source and TypeScript props.',
  },
  curated: {
    label: 'Curated',
    description: 'The Lab and portfolio compositions, kept together as usage references.',
  },
};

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
      'Personal AI agent with calories tracking, Gmail and Calendar integration, and more.',
  },
  {
    title: 'Model Router',
    href: 'https://github.com/jmisilo/model-router',
    note: 'TypeScript package',
    description: 'Routes AI interactions to the right model using evaluator-driven selection.',
  },
  {
    title: 'AI SDK Directory',
    href: 'https://aisdk.directory',
    description: 'A list of Vercel AI SDK projects and tools.',
  },
  {
    title: 'Foundations reference',
    href: '#foundations',
    description: 'Jump to the token roles used by this composition.',
  },
] as const;

const EXPERIENCE = [
  {
    company: 'Campy',
    start: 'Sep 2025',
    end: 'Present',
    position: 'Product Engineer',
    description:
      'Built a Content Machine - an AI-assisted content processing workflow for new and existing content in the Campy app.',
  },
  {
    company: 'knmstudio',
    start: 'Jan 2025',
    end: 'Oct 2025',
    position: 'Product Engineer',
    description:
      'Co-founded a product development and design studio. Owned discovery, architecture, implementation and communication across several projects.',
  },
  {
    company: 'New Native',
    start: 'May 2022',
    end: 'Dec 2024',
    position: 'Software Engineer',
    description:
      'Helped scale lablab.ai and planned, designed and built an enterprise platform for a NYSE x Cohere hackathon.',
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
    headline: 'Fast personal page builder',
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
    headline: 'A list of Vercel AI SDK projects and tools',
    date: 'October 2025',
    href: 'https://aisdk.directory?utm_source=jakubmisilo.com',
  },
  {
    title: 'CLIPxGPT Captioner',
    headline: 'Image captioning model based on CLIP and GPT-2',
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

const CATALOG: JMCatalog = __JM_CATALOG__;

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function componentHash(name: string) {
  return `component-${slugify(name)}`;
}

function routeForHash(hash: string): Route {
  const normalized = hash.replace(/^#/, '').trim().toLowerCase();
  if (normalized.startsWith('--jm-')) return 'foundations';
  if (normalized === 'top') return 'introduction';
  if (normalized === 'lab' || normalized === 'portfolio') return 'curated';
  if (PAGE_IDS.includes(normalized as PageId)) return normalized as PageId;
  const component = CATALOG.components.find((entry) => componentHash(entry.name) === normalized);
  return component ? { kind: 'component', name: component.name } : 'introduction';
}

function routePage(route: Route): PageId {
  return typeof route === 'string' ? route : 'components';
}

function sourceForExample(name: string) {
  const startMarker = `/* @jm-example ${name} */`;
  const endMarker = `/* @jm-example:end ${name} */`;
  const start = examplesSource.indexOf(startMarker);
  const end = examplesSource.indexOf(endMarker, start + startMarker.length);
  if (start < 0 || end < 0) return '';
  const example = examplesSource
    .slice(start + startMarker.length, end)
    .replace(/^\s*\n/, '')
    .replace(/\n\s*$/, '')
    .trim();
  const names = CATALOG.components
    .map((component) => component.name)
    .filter((component) => new RegExp(`<${component}(?=[\\s./>])`).test(example));
  const props = example.includes(': ExampleProps')
    ? 'type ExampleProps = { avatarUrl?: string };\n\n'
    : '';
  return `import { ${names.join(', ')} } from '@labjm/design-system';\nimport '@labjm/design-system/styles.css';\n\n${props}${example}`;
}

function highlightLine(line: string) {
  const tokenPattern =
    /(\/\/.*|\/\*.*?\*\/|'[^']*'|"[^"]*"|`[^`]*`|\b(?:import|from|export|const|function|return|true|false|undefined)\b|<\/?[A-Za-z][\w.]*)/g;
  const parts: ReactNode[] = [];
  let cursor = 0;
  let match = tokenPattern.exec(line);
  while (match) {
    if (match.index > cursor) parts.push(line.slice(cursor, match.index));
    const token = match[0];
    const tokenClass =
      token.startsWith('//') || token.startsWith('/*')
        ? 'code-token--comment'
        : token.startsWith('<')
          ? 'code-token--tag'
          : token.startsWith('"') || token.startsWith("'") || token.startsWith('`')
            ? 'code-token--string'
            : 'code-token--keyword';
    parts.push(
      <span className={`code-token ${tokenClass}`} key={`${match.index}-${token}`}>
        {token}
      </span>,
    );
    cursor = match.index + token.length;
    match = tokenPattern.exec(line);
  }
  if (cursor < line.length) parts.push(line.slice(cursor));
  return parts;
}

function CodeBlock({ source }: { source: string }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copySource() {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(source);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = source;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.append(textarea);
        textarea.select();
        try {
          if (!document.execCommand('copy')) throw new Error('Copy command was rejected.');
        } finally {
          textarea.remove();
        }
      }
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  }

  return (
    <div className="code-block">
      <div className="code-block__toolbar">
        <span>TypeScript / JSX</span>
        <span className="code-block__actions">
          {copyError && <span role="alert">Copy failed. Select the code manually.</span>}
          <button type="button" onClick={copySource}>
            {copied ? 'Copied' : 'Copy'}
          </button>
        </span>
      </div>
      <pre aria-label="Example source" tabIndex={0}>
        <code>
          {source.split('\n').map((line, index) => (
            <span className="code-line" key={`${index}-${line}`}>
              <span aria-hidden="true" className="code-line__number">
                {index + 1}
              </span>
              <span className="code-line__content">{highlightLine(line)}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

function ExampleFrame({
  children,
  label,
  source,
}: {
  children: ReactNode;
  label: string;
  source: string;
}) {
  const [showCode, setShowCode] = useState(false);
  return (
    <article className="preview-card">
      <div className="preview-card__content">{children}</div>
      <div className="preview-card__footer">
        <span>{label}</span>
        <button
          aria-expanded={showCode}
          className="show-code-button"
          type="button"
          onClick={() => setShowCode((visible) => !visible)}
        >
          {showCode ? 'Hide code' : 'Show code'}
          <span aria-hidden="true">{showCode ? '−' : '+'}</span>
        </button>
      </div>
      {showCode && <CodeBlock source={source} />}
    </article>
  );
}

function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="page-header">
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}

function TokenRow({ token, current }: { token: JMCatalogToken; current?: boolean }) {
  const isColor = /--jm-(color-|surface-|text-|border-|status-|tab-indicator)/.test(token.name);
  const value = `var(${token.name})`;
  const sampleStyle = token.name.includes('radius')
    ? { borderRadius: value }
    : token.name.includes('space-') || token.name.includes('padding-')
      ? { width: value }
      : token.name.includes('font-size')
        ? { fontSize: value }
        : token.name.includes('font-weight')
          ? { fontWeight: value }
          : undefined;
  const sampleKind =
    token.name.includes('space') || token.name.includes('padding')
      ? 'spacing'
      : token.name.includes('radius')
        ? 'radius'
        : token.name.includes('font') || token.name.includes('line-height')
          ? 'type'
          : token.name.includes('duration') ||
              token.name.includes('ease') ||
              token.name.includes('transition')
            ? 'motion'
            : 'neutral';
  return (
    <div
      className="token-row"
      aria-current={current ? 'location' : undefined}
      data-token-name={token.name}
      id={token.name}
    >
      {isColor ? (
        <span
          aria-hidden="true"
          className="token-row__swatch"
          style={{ backgroundColor: `var(${token.name})` }}
        />
      ) : (
        <span
          aria-hidden="true"
          style={sampleStyle}
          className={`token-row__sample token-row__sample--${sampleKind}`}
        />
      )}
      <div className="token-row__name">
        <code>{token.name}</code>
        <span>{token.semantic ? 'semantic' : 'primitive'}</span>
      </div>
      <code className="token-row__value">{token.value}</code>
      <p>{token.purpose}</p>
    </div>
  );
}

function PropsTable({ component }: { component: JMCatalogComponent }) {
  const props = component.ownProps;
  return (
    <>
      <div className="props-table-wrap">
        <table className="props-table">
          <caption>Generated from the TypeScript props for {component.name}</caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
              <th scope="col">Description</th>
            </tr>
          </thead>
          <tbody>
            {props.length ? (
              props.map((prop) => (
                <tr key={prop.name}>
                  <th scope="row">
                    <code>{prop.name}</code>
                    {prop.required && <span className="prop-required">required</span>}
                  </th>
                  <td>
                    <code>{prop.type}</code>
                  </td>
                  <td>{prop.default ? <code>{prop.default}</code> : '—'}</td>
                  <td>
                    {prop.description}
                    {prop.inherited && <span className="prop-inherited">Inherited</span>}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4}>No own props.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {component.inheritedNotes?.length ? (
        <p className="props-inherited-note">{component.inheritedNotes.join(' ')}</p>
      ) : null}
    </>
  );
}

const COMPONENT_EXAMPLES: Record<string, ComponentType<ExampleProps>> = {
  LabText: Examples.LabTextExample,
  LabSmallText: Examples.LabSmallTextExample,
  LabLink: Examples.LabLinkExample,
  LabDivider: Examples.LabDividerExample,
  LabProjectRow: Examples.LabProjectRowExample,
  LabStatus: Examples.LabStatusExample,
  LabStatusSkeleton: Examples.LabStatusSkeletonExample,
  LabExample: Examples.LabExampleExample,
  PortfolioProfile: Examples.PortfolioProfileExample,
  PortfolioLinks: Examples.PortfolioLinksExample,
  PortfolioExperience: Examples.PortfolioExperienceExample,
  PortfolioExperienceRow: Examples.PortfolioExperienceRowExample,
  PortfolioWorkTabs: Examples.PortfolioWorkTabsExample,
  Stack: Examples.StackExample,
};

function ComponentPreview({ component }: { component: JMCatalogComponent }) {
  const Example = COMPONENT_EXAMPLES[component.name];
  if (!Example)
    return <p className="empty-preview">No live preview is registered for this export.</p>;
  return <Example avatarUrl={avatarUrl} />;
}

function IntroductionPage() {
  const healthyToken = CATALOG.tokens.find((token) => token.name === '--jm-color-status-healthy');
  const statusComponent = CATALOG.components.find((component) => component.name === 'LabStatus');
  return (
    <Stack as="div" data-showcase-page="introduction" gap="section">
      <PageHeader title="JM design system" description={PAGE_META.introduction.description} />
      <section className="prose-section intro-description">
        <h2>What is here</h2>
        <p>
          Explore the tokens in{' '}
          <a className="jm-dotted" href="#foundations">
            Foundations
          </a>
          , open a{' '}
          <a className="jm-dotted" href="#components">
            component
          </a>{' '}
          to see its live examples and props, or see how the two sites use them in{' '}
          <a className="jm-dotted" href="#curated">
            Curated
          </a>
          .
        </p>
        <p>
          Press <kbd>⌘ K</kbd> / <kbd>Ctrl K</kbd> to find a token or component. Each example
          includes the code that renders it.
        </p>
      </section>
      <section className="prose-section">
        <h2>Rendered from @labjm/design-system</h2>
        <ExampleFrame label="LabStatus · live states" source={sourceForExample('LabStatus')}>
          <Examples.LabStatusExample />
        </ExampleFrame>
        {healthyToken && <TokenRow token={healthyToken} />}
      </section>
      <section className="prose-section intro-props">
        <h2>Props</h2>
        {statusComponent && <PropsTable component={statusComponent} />}
      </section>
    </Stack>
  );
}

function FoundationsPage({ selected }: { selected: string }) {
  const tokens = CATALOG.tokens ?? [];
  return (
    <Stack as="div" data-showcase-page="foundations" data-testid="foundations" gap="section">
      <PageHeader title="Foundations" description={PAGE_META.foundations.description} />
      <section className="prose-section">
        <h2>Semantic choices first</h2>
        <p>
          Use roles such as <code>--jm-color-text-readable</code> and <code>--jm-space-4</code> at
          the point of use. Each role resolves to a primitive below, so a host can theme the package
          without copying generated values.
        </p>
      </section>
      <section className="token-section" aria-labelledby="token-inventory">
        <div className="section-heading-row">
          <div>
            <h2 id="token-inventory">Token inventory</h2>
            <p>
              {tokens.length} tokens from <code>src/tokens.css</code>.
            </p>
          </div>
          <span className="section-count">{tokens.length}</span>
        </div>
        {tokens.length ? (
          <div className="token-list">
            {tokens.map((token) => (
              <TokenRow key={token.name} token={token} current={selected === token.name} />
            ))}
          </div>
        ) : (
          <p className="empty-state">The generated catalog has no tokens yet.</p>
        )}
      </section>
      <section className="prose-section foundation-notes">
        <h2>Reference settings</h2>
        <div className="note-grid">
          <div>
            <span>Type</span>
            <p>Inter Display · body 16/24 · small 14/20 · headings 18/28 and 20/28</p>
          </div>
          <div>
            <span>Shell</span>
            <p>20 px gutters · max widths 480 / 560 / 608 px at 0 / 640 / 768 px</p>
          </div>
          <div>
            <span>Motion</span>
            <p>100 / 125 / 150 / 200 / 350 ms · reduced motion removes movement</p>
          </div>
          <div>
            <span>Contrast</span>
            <p>Zinc-400 preserves source metadata; zinc-500 is the readable alternative.</p>
          </div>
        </div>
      </section>
    </Stack>
  );
}

function ComponentsPage() {
  return (
    <Stack as="div" data-showcase-page="components" gap="section">
      <PageHeader title="Components" description={PAGE_META.components.description} />
      <section className="prose-section">
        <h2>Public exports</h2>
        <p>
          Select an export to inspect its live variants, source-backed example and generated props.
          The list is read from the package catalog, so a new export cannot remain undocumented.
        </p>
      </section>
      <div className="component-list" aria-label="JM components">
        {CATALOG.components.map((component) => (
          <a
            className="component-list__item"
            href={`#${componentHash(component.name)}`}
            key={component.name}
          >
            <div>
              <h2>{component.name}</h2>
              <p>{component.description}</p>
            </div>
            <div className="component-list__meta">
              <span>{component.states.length} states</span>
              <span aria-hidden="true">→</span>
            </div>
          </a>
        ))}
      </div>
    </Stack>
  );
}

function ComponentDetailPage({ component }: { component: JMCatalogComponent }) {
  const source = sourceForExample(component.name);
  return (
    <Stack as="div" data-showcase-page="component-detail" gap="section">
      <div className="detail-breadcrumb">
        <a href="#components">Components</a>
        <span aria-hidden="true">/</span>
        <span>{component.name}</span>
      </div>
      <PageHeader title={component.name} description={component.description} />
      <section className="component-meta">
        <div>
          <span className="meta-label">Export</span>
          <code>{component.export}</code>
        </div>
        <div>
          <span className="meta-label">Source</span>
          <code>{component.source}</code>
        </div>
        <div>
          <span className="meta-label">Usage</span>
          <code>{component.usage}</code>
        </div>
      </section>
      <section className="prose-section" aria-labelledby="live-example-heading">
        <div className="section-heading-row">
          <div>
            <h2 id="live-example-heading">Live example</h2>
            <p>
              Rendered from <code>showcase/examples.tsx</code>.
            </p>
          </div>
        </div>
        <ExampleFrame label={`${component.name} · live preview`} source={source}>
          <ComponentPreview component={component} />
        </ExampleFrame>
      </section>
      <section className="prose-section" aria-labelledby="states-heading">
        <h2 id="states-heading">States</h2>
        <div className="state-list">
          {component.states.map((state) => (
            <span key={state}>{state}</span>
          ))}
        </div>
      </section>
      <section className="prose-section" aria-labelledby="props-heading">
        <h2 id="props-heading">Props</h2>
        <PropsTable component={component} />
      </section>
    </Stack>
  );
}

function LinkList({ children }: { children: ReactNode }) {
  return <ul className="curated-work-list">{children}</ul>;
}

function BlogList() {
  return (
    <LinkList>
      {BLOG_POSTS.map((post) => (
        <li className="curated-work-row" key={post.href}>
          <a className="jm-dotted" href={post.href} rel="noreferrer" target="_blank">
            {post.title}
          </a>
          <span>{post.date}</span>
        </li>
      ))}
    </LinkList>
  );
}

function ProjectList() {
  return (
    <LinkList>
      {PROJECTS.map((project) => (
        <li className="curated-work-project" key={project.href}>
          <div className="curated-work-row">
            <a className="jm-dotted" href={project.href} rel="noreferrer" target="_blank">
              {project.title}
            </a>
            <span>{project.date}</span>
          </div>
          <p>{project.headline}</p>
        </li>
      ))}
    </LinkList>
  );
}

function CuratedPage() {
  return (
    <Stack as="div" data-showcase-page="curated" gap="section">
      <PageHeader title="Curated" description={PAGE_META.curated.description} />
      <a className="foundations-reference" data-testid="foundations" href="#foundations">
        <span>Foundations reference</span>
        <small>Inspect every token role used by these compositions →</small>
      </a>
      <section className="curated-section" data-testid="lab-composition" id="lab">
        <div className="section-heading-row">
          <div>
            <span className="eyebrow">Lab composition</span>
            <h2>Lab JM</h2>
            <p>Projects, destinations, notes and named API status states.</p>
          </div>
        </div>
        <div className="jm-shell curated-surface">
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
      <section className="curated-section" data-testid="portfolio-example" id="portfolio">
        <div className="section-heading-row">
          <div>
            <span className="eyebrow">Portfolio composition</span>
            <h2>Jakub Misiło</h2>
            <p>Profile, slash-separated links, experience and work tabs.</p>
          </div>
        </div>
        <div className="jm-shell curated-surface curated-surface--portfolio">
          <PortfolioProfile avatarUrl={avatarUrl} name="Jakub Misiło" role="Product Engineer">
            <p>
              I&apos;m a <span className="jm-dotted">product engineer</span> building AI-powered
              products, workflows and software.
            </p>
            <p>
              Over the past <span className="jm-dotted">+4 years</span> working at startups, I{' '}
              <span className="jm-dotted">owned projects end-to-end</span> - from understanding
              users&apos; needs to shipping and iterating on them.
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
    </Stack>
  );
}

function SearchDialog({
  onClose,
  onSelect,
}: {
  onClose: () => void;
  onSelect: (hash: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = [
    ...PAGE_IDS.map((id) => ({
      group: 'Pages',
      hash: `#${id}`,
      label: PAGE_META[id].label,
      meta: PAGE_META[id].description,
    })),
    ...CATALOG.components.map((component) => ({
      group: 'Components',
      hash: `#${componentHash(component.name)}`,
      label: component.name,
      meta: component.description,
    })),
    ...CATALOG.tokens.map((token) => ({
      group: 'Foundations',
      hash: '#' + token.name,
      label: token.name,
      meta: `${token.value} · ${token.purpose}`,
    })),
  ].filter((result) => {
    const normalized = query.trim().toLowerCase();
    return (
      !normalized ||
      `${result.label} ${result.meta} ${result.group}`.toLowerCase().includes(normalized)
    );
  });

  useEffect(() => {
    const trigger = document.activeElement;
    inputRef.current?.focus();
    return () => {
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    document.querySelector('.search-result.is-selected')?.scrollIntoView({ block: 'nearest' });
  }, [selected]);

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelected((current) => Math.min(current + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelected((current) => Math.max(current - 1, 0));
    } else if (event.key === 'Enter' && results[selected]) {
      event.preventDefault();
      onSelect(results[selected].hash);
    }
  }

  return (
    <div className="search-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        aria-label="Search JM design system"
        aria-modal="true"
        className="search-dialog"
        role="dialog"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="search-dialog__input-wrap">
          <SearchIcon />
          <input
            ref={inputRef}
            aria-label="Search reference"
            placeholder="Search components, tokens, pages..."
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
          />
          <kbd>Esc</kbd>
        </div>
        <div aria-live="polite" className="search-results">
          {results.length ? (
            results.map((result, index) => (
              <button
                className={index === selected ? 'search-result is-selected' : 'search-result'}
                key={`${result.group}-${result.label}-${result.hash}`}
                type="button"
                onClick={() => onSelect(result.hash)}
                onMouseMove={() => setSelected(index)}
              >
                <span>
                  <strong>{result.label}</strong>
                  <small>{result.meta}</small>
                </span>
                <em>{result.group}</em>
              </button>
            ))
          ) : (
            <p className="search-empty">No matching reference pages.</p>
          )}
        </div>
        <div className="search-dialog__hint">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> to navigate
          </span>
          <span>
            <kbd>Enter</kbd> to open
          </span>
        </div>
      </section>
    </div>
  );
}

function NavigationLink({
  current,
  href,
  label,
  onNavigate,
}: {
  current: boolean;
  href: string;
  label: string;
  onNavigate: () => void;
}) {
  return (
    <a
      aria-current={current ? 'page' : undefined}
      className={current ? 'is-current' : undefined}
      href={href}
      onClick={onNavigate}
    >
      {label}
    </a>
  );
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" className="search-icon" viewBox="0 0 16 16">
      <circle cx="7" cy="7" r="4.5" />
      <path d="m10.5 10.5 3 3" />
    </svg>
  );
}

function Sidebar({
  route,
  open,
  onClose,
  onSearch,
}: {
  route: Route;
  open: boolean;
  onClose: () => void;
  onSearch: () => void;
}) {
  const page = routePage(route);
  const sidebarRef = useRef<HTMLElement>(null);
  const closeAfterNavigate = () => onClose();
  useEffect(() => {
    if (!open) return;
    const trigger = document.activeElement;
    sidebarRef.current?.focus();
    return () => {
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [open]);
  return (
    <aside
      ref={sidebarRef}
      className={open ? 'docs-sidebar is-open' : 'docs-sidebar'}
      tabIndex={-1}
    >
      <div className="sidebar-topline">
        <a className="wordmark" href="#introduction" onClick={closeAfterNavigate}>
          <strong>JM</strong>
          <span>Design system</span>
        </a>
        <button
          aria-label="Close navigation"
          className="sidebar-close"
          type="button"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <button className="search-trigger" type="button" onClick={onSearch}>
        <span>
          <SearchIcon /> Search reference
        </span>
        <kbd>⌘ K</kbd>
      </button>
      <nav aria-label="Design system reference" className="sidebar-nav">
        <div className="sidebar-group">
          <p>Introduction</p>
          <NavigationLink
            current={page === 'introduction'}
            href="#introduction"
            label="Introduction"
            onNavigate={closeAfterNavigate}
          />
        </div>
        <div className="sidebar-group">
          <p>Catalog</p>
          <NavigationLink
            current={page === 'foundations'}
            href="#foundations"
            label="Foundations"
            onNavigate={closeAfterNavigate}
          />
          <NavigationLink
            current={page === 'components' && typeof route === 'string'}
            href="#components"
            label="Components"
            onNavigate={closeAfterNavigate}
          />
          {(page === 'components' || typeof route === 'object') && (
            <div aria-label="Component exports" className="sidebar-subnav">
              {CATALOG.components.map((component) => (
                <NavigationLink
                  current={typeof route === 'object' && route.name === component.name}
                  href={`#${componentHash(component.name)}`}
                  key={component.name}
                  label={component.name}
                  onNavigate={closeAfterNavigate}
                />
              ))}
            </div>
          )}
        </div>
        <div className="sidebar-group">
          <p>Compositions</p>
          <NavigationLink
            current={page === 'curated'}
            href="#curated"
            label="Curated"
            onNavigate={closeAfterNavigate}
          />
        </div>
      </nav>
    </aside>
  );
}

function MobileBar({ onMenu, onSearch }: { onMenu: () => void; onSearch: () => void }) {
  return (
    <header className="mobile-bar">
      <button aria-label="Open navigation" type="button" onClick={onMenu}>
        <span aria-hidden="true">☰</span>
      </button>
      <a href="#introduction">
        <strong>JM</strong> Design system
      </a>
      <button aria-label="Search reference" type="button" onClick={onSearch}>
        <SearchIcon />
      </button>
    </header>
  );
}

function App() {
  const [hash, setHash] = useState(window.location.hash);
  const route = routeForHash(hash);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    pageRef.current?.focus({ preventScroll: true });
    const anchor = hash.slice(1).toLowerCase();
    const target = document.getElementById(anchor);
    if (target)
      target.scrollIntoView({
        block: anchor.startsWith('--jm-') ? 'center' : 'start',
        behavior: 'instant',
      });
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [hash]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === 'Escape') {
        setSidebarOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const page = routePage(route);
  const detail =
    typeof route === 'object'
      ? CATALOG.components.find((component) => component.name === route.name)
      : undefined;

  function selectSearchResult(hash: string) {
    setSearchOpen(false);
    setSidebarOpen(false);
    if (window.location.hash === hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'center' });
    } else window.location.hash = hash;
  }

  return (
    <div className="jm docs-app">
      <div className="docs-layout" inert={searchOpen}>
        <MobileBar onMenu={() => setSidebarOpen(true)} onSearch={() => setSearchOpen(true)} />
        <Sidebar
          onClose={() => setSidebarOpen(false)}
          onSearch={() => setSearchOpen(true)}
          open={sidebarOpen}
          route={route}
        />
        {sidebarOpen && (
          <button
            aria-label="Close navigation"
            className="sidebar-backdrop"
            type="button"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <main inert={sidebarOpen} ref={pageRef} className="docs-content" tabIndex={-1}>
          <div className="docs-main" key={hash}>
            {page === 'introduction' && <IntroductionPage />}
            {page === 'foundations' && <FoundationsPage selected={hash.slice(1)} />}
            {page === 'components' && !detail && <ComponentsPage />}
            {page === 'curated' && <CuratedPage />}
            {detail && <ComponentDetailPage component={detail} />}
          </div>
        </main>
      </div>
      {searchOpen && (
        <SearchDialog onClose={() => setSearchOpen(false)} onSelect={selectSearchResult} />
      )}
    </div>
  );
}

const rootElement = document.getElementById('root');

if (!rootElement) throw new Error('The showcase root element is missing.');

document.body.classList.add('jm');
createRoot(rootElement).render(<App />);
