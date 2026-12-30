'use client';

import type { FC } from 'react';

import * as stylex from '@stylexjs/stylex';
import { LuBrain } from 'react-icons/lu';

import { LoadingText } from '../loading-text';

type AIWidgetReasoningProps = {
  isStreaming: boolean;
};

const styles = stylex.create({
  reasoning: {
    display: 'flex',
    alignItems: 'center',
    columnGap: 'var(--jm-space-1-5)',
    color: '#959595',
  },
});

export const AIWidgetReasoning: FC<AIWidgetReasoningProps> = ({ isStreaming }) => {
  return (
    <div {...stylex.props(styles.reasoning)}>
      <LuBrain />

      <div>
        {isStreaming ? (
          <LoadingText color="#959595">Thinking</LoadingText>
        ) : (
          'Thought for few seconds'
        )}
      </div>
    </div>
  );
};
