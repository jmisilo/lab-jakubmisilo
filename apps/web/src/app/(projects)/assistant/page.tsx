import * as stylex from '@stylexjs/stylex';
import Image from 'next/image';

import { pageStyles } from '@/ui/page-styles';

const styles = stylex.create({
  stack: { display: 'flex', flexDirection: 'column', rowGap: 'var(--jm-space-5)' },
  intro: { rowGap: 'var(--jm-space-3)' },
  link: { fontWeight: 'var(--jm-font-weight-medium)', color: 'var(--jm-color-text-strong)' },
  previews: {
    display: 'grid',
    gap: 'var(--jm-space-2)',
    gridTemplateColumns: {
      default: 'minmax(0, 1fr)',
      '@media (min-width: 460px)': 'repeat(2, minmax(0, 1fr))',
    },
  },
  image: { width: '100%', height: 'auto' },
  caption: { textAlign: 'center', color: 'var(--jm-color-text-subtle)', fontStyle: 'italic' },
});

export default function AssistantPage() {
  return (
    <div {...stylex.props(styles.stack)}>
      <div {...stylex.props(styles.stack, styles.intro)}>
        <h1>Personal Assistant</h1>

        <p>
          Personal AI Agent, powered by AI SDK & Chat SDK, with custom context management layer &{' '}
          <a
            href="https://x.com/misilo_jakub/status/2077402569312186725?s=20"
            target="_blank"
            rel="noreferrer noopener"
            {...stylex.props(pageStyles.dotted, styles.link)}
          >
            knowledge tree
          </a>{' '}
          solution. Built-in functionalities like tasks scheduling, noting, and calendar management
          allow me to run big chunk of my operations from the agent itself. It lives in my{' '}
          <a
            href="https://imessage-sdk.dev"
            target="_blank"
            rel="noreferrer noopener"
            {...stylex.props(pageStyles.dotted, styles.link)}
          >
            iMessage
          </a>
          , powered by my{' '}
          <a
            href="https://imessage-sdk.dev"
            target="_blank"
            rel="noreferrer noopener"
            {...stylex.props(pageStyles.dotted, styles.link)}
          >
            own iMessage SDK
          </a>
          .
        </p>
      </div>

      <div {...stylex.props(styles.stack)}>
        <div {...stylex.props(styles.previews)}>
          <Image
            src="https://landing-storage.knmstudio.com/portfolio/lab/wc-tracking.PNG"
            alt="agent conversation preview"
            {...stylex.props(styles.image)}
            loading="lazy"
            width={1206}
            height={2622}
          />

          <Image
            src="https://landing-storage.knmstudio.com/portfolio/lab/personal-ai-agent.PNG"
            alt="agent conversation preview"
            {...stylex.props(styles.image)}
            loading="lazy"
            width={1206}
            height={2622}
          />
        </div>

        <p {...stylex.props(pageStyles.small, styles.caption)}>
          Conversations preview. I switched to iMessage then 😉
        </p>
      </div>
    </div>
  );
}
