'use client';

import type { FC } from 'react';

import * as stylex from '@stylexjs/stylex';
import { motion } from 'motion/react';

import type { AIWidgetMessage } from './types';

type AIWidgetUserMessageProps = {
  message: AIWidgetMessage;
};

const styles = stylex.create({
  message: {
    marginLeft: 'var(--jm-space-10)',
    alignSelf: 'flex-end',
    borderRadius: 'var(--jm-radius-3xl)',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#f2f2f2',
    backgroundColor: 'var(--jm-color-surface-default)',
    paddingInline: 'var(--jm-space-4)',
    paddingBlock: 'var(--jm-space-2-5)',
    color: 'var(--jm-color-black)',
    boxShadow: '0 8px 8px rgba(0, 0, 0, 0.02)',
  },
});

export const AIWidgetUserMessage: FC<AIWidgetUserMessageProps> = ({ message }) => {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      {...stylex.props(styles.message)}
      initial={{ opacity: 0, y: 8 }}
      transition={{
        duration: 0.2,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      {message.parts.map((part, index) => {
        if (part.type === 'text') {
          return <span key={`${message.id}-${index}`}>{part.text}</span>;
        }

        return null;
      })}
    </motion.div>
  );
};
