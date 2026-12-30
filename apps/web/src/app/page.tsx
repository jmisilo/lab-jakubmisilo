import * as stylex from '@stylexjs/stylex';
import Link from 'next/link';
import { Suspense } from 'react';
import { LuArrowUpRight } from 'react-icons/lu';

import { pageStyles } from '@/ui/page-styles';

import { ApiStatus } from './_components/api-status';

const PROJECTS = [
  {
    title: 'iMessage SDK',
    headline: "A provider-neutral TypeScript SDK for iMessage providers' APIs.",
    href: 'https://imessage-sdk.dev',
    tag: 'Powers the AI Agent!',
  },
  {
    title: 'Personal Assistant',
    headline: 'Personal AI agent with calories tracking, gmail & calendar integration, and more.',
    href: '/assistant',
  },
  {
    title: 'Model Router',
    headline: "Routes AI interactions to the right model using evaluators like Typesafe AI's Jev.",
    href: 'https://github.com/jmisilo/model-router',
    tag: 'TypeScript package',
  },
  {
    title: 'Extendable AI Widget',
    headline: 'Extendable AI widget component',
    href: '/ai-widget',
  },
  {
    title: 'CLIPxGPT Captioner',
    headline: 'My Image Captioning Model based on CLIP & GPT-2',
    href: 'https://github.com/jmisilo/clip-gpt-captioning',
    tag: 'AI model',
  },
  {
    title: 'Pagey',
    headline: 'Fastest personal page builder',
    href: 'https://pagey.xyz?utm_source=lab.jakubmisilo.com',
    tag: 'worth checking!',
  },
  {
    title: 'AI SDK Directory',
    headline: 'List of Vercel AI SDK projects & tools',
    href: 'https://aisdk.directory?utm_source=lab.jakubmisilo.com',
  },
];

const styles = stylex.create({
  stack: { display: 'flex', flexDirection: 'column', rowGap: 'var(--jm-space-4)' },
  header: { display: 'flex', flexDirection: 'column', rowGap: 'var(--jm-space-1-5)' },
  portfolio: {
    color: {
      default: 'var(--jm-color-text-link-muted)',
      '@media (hover: hover)': { ':hover': 'var(--jm-color-text-link-muted-hover)' },
    },
  },
  arrow: {
    display: 'inline-block',
    fontSize: 'var(--jm-font-size-heading-lg)',
    lineHeight: 'var(--jm-line-height-heading)',
  },
  divider: { height: 1, backgroundColor: 'var(--jm-color-border-default)' },
  projects: { paddingTop: 'var(--jm-space-2-5)' },
  project: { display: 'flex', flexDirection: 'column', rowGap: 'var(--jm-space-0-5)' },
  title: { color: 'var(--jm-color-text-emphasis)' },
  tag: { fontStyle: 'italic' },
  headline: { color: 'var(--jm-color-text-subtle)' },
});

const HomePage = () => (
  <main {...stylex.props(pageStyles.shell, pageStyles.content, styles.stack)}>
    <header {...stylex.props(styles.header)}>
      <h1>Lab JM</h1>
      <p>
        Place to experiment.{' '}
        <a
          href="https://jakubmisilo.com"
          target="_blank"
          rel="noopener noreferrer"
          {...stylex.props(styles.portfolio)}
        >
          <span>My portfolio</span>
          <LuArrowUpRight {...stylex.props(styles.arrow)} />
        </a>
      </p>
    </header>

    <Suspense fallback={<ApiStatus.Skeleton />}>
      <ApiStatus />
    </Suspense>

    <div {...stylex.props(styles.divider)} />

    <section>
      <h2 {...stylex.props(pageStyles.visuallyHidden)}>Projects</h2>
      <ul {...stylex.props(styles.stack, styles.projects)}>
        {PROJECTS.map(({ title, headline, href, tag }) => {
          const label = (
            <>
              <span {...stylex.props(pageStyles.dotted, styles.title)}>{title}</span>
              &nbsp;
              {tag && <span {...stylex.props(pageStyles.small, styles.tag)}>({tag})</span>}
            </>
          );
          return (
            <li {...stylex.props(styles.project)} key={href}>
              <div>
                {href.startsWith('/') ? (
                  <Link href={href}>{label}</Link>
                ) : (
                  <a href={href} rel="noopener noreferrer" target="_blank">
                    {label}
                  </a>
                )}
              </div>
              <p {...stylex.props(pageStyles.small, styles.headline)}>{headline}</p>
            </li>
          );
        })}
      </ul>
    </section>
  </main>
);

export default HomePage;
