'use client';

import type { FC, PropsWithChildren } from 'react';

import * as stylex from '@stylexjs/stylex';
import { Streamdown } from 'streamdown';

import type { AIWidgetMessage } from './types';
import { LoadingText } from '../loading-text';
import { AIWidgetReasoning } from './ai-widget-reasoning';
import { MatchDetailWorkflow } from './match-detail-workflow';

type AIWidgetAssistantMessageProps = {
  message: AIWidgetMessage;
  showLoader: boolean;
};

// Streamdown renders the link confirmation dialog inside the text block.
// A native paragraph cannot contain the dialog's block elements.
const markdownComponents = {
  p: ({ children }: PropsWithChildren) => <div role="paragraph">{children}</div>,
};

const styles = stylex.create({
  message: {
    marginRight: 'var(--jm-space-10)',
    display: 'flex',
    flexDirection: 'column',
    rowGap: 'var(--jm-space-2-5)',
    color: '#333333',
  },
});

export const AIWidgetAssistantMessage: FC<AIWidgetAssistantMessageProps> = ({
  message,
  showLoader,
}) => {
  return (
    <div data-markdown {...stylex.props(styles.message)}>
      {showLoader ? (
        <LoadingText>Loading</LoadingText>
      ) : (
        <>
          {message.parts.map((part, index) => {
            if (part.type === 'text') {
              return (
                <Streamdown components={markdownComponents} key={`${message.id}-${index}`}>
                  {part.text}
                </Streamdown>
              );
            }

            if (part.type === 'reasoning') {
              return (
                <AIWidgetReasoning
                  key={`${message.id}-${index}`}
                  isStreaming={part.state === 'streaming'}
                />
              );
            }

            if (part.type === 'tool-retrieve-match-detail') {
              return <MatchDetailWorkflow key={`${message.id}-${index}`} part={part} />;
            }

            return null;
          })}
        </>
      )}
    </div>
  );
};
