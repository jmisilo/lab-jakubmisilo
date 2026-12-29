'use client';

import type { FC } from 'react';

import * as stylex from '@stylexjs/stylex';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { LuCheck, LuLoaderCircle } from 'react-icons/lu';

import type { AIWidgetMessage } from './types';
import { LoadingText } from '../loading-text';

type MatchDetailWorkflowProps = {
  part: Extract<AIWidgetMessage['parts'][number], { type: 'tool-retrieve-match-detail' }>;
};

const MATCH_DETAIL_WORKFLOW_STEP_LABELS: Record<
  NonNullable<MatchDetailWorkflowProps['part']['output']>['steps'][number]['step'],
  string
> = {
  'analyze-query': 'Analyzing the query',
  'locate-event': 'Locating the event',
  'retrieve-action-chain': 'Retrieving action chain',
};

const spin = stylex.keyframes({
  to: { transform: 'rotate(360deg)' },
});

const styles = stylex.create({
  steps: {
    display: 'flex',
    flexDirection: 'column',
    rowGap: 'var(--jm-space-1-5)',
  },
  step: {
    display: 'flex',
    alignItems: 'center',
    columnGap: 'var(--jm-space-1-5)',
    color: '#959595',
  },
  iconSlot: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    display: 'inline-flex',
  },
  iconSize: {
    width: 'var(--jm-space-4)',
    height: 'var(--jm-space-4)',
  },
  done: {
    color: 'var(--jm-color-status-healthy)',
  },
  pending: {
    animationName: spin,
    animationDuration: '1s',
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
  },
});

export const MatchDetailWorkflow: FC<MatchDetailWorkflowProps> = ({ part }) => {
  if (part.state !== 'output-available') {
    return <LoadingText>Loading</LoadingText>;
  }

  return (
    <div {...stylex.props(styles.steps)}>
      {part.output.steps.map(({ step, status }, index) => {
        return (
          <motion.div
            key={step}
            animate={{ opacity: 1 }}
            {...stylex.props(styles.step)}
            initial={{ opacity: 0 }}
            transition={{
              delay: index * 0.1,
              duration: 0.2,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            <span {...stylex.props(styles.iconSlot, styles.iconSize)}>
              <MotionConfig
                transition={{
                  duration: 0.22,
                  type: 'spring',
                  bounce: 0,
                }}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {status === 'done' ? (
                    <motion.span
                      key="done"
                      {...stylex.props(styles.iconWrapper)}
                      initial={{
                        opacity: 0.3,
                        scale: 0.35,
                        filter: 'blur(6px)',
                      }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 0.35, filter: 'blur(6px)' }}
                    >
                      <LuCheck {...stylex.props(styles.iconSize, styles.done)} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="pending"
                      {...stylex.props(styles.iconWrapper)}
                      initial={{
                        opacity: 0.3,
                        scale: 0.35,
                        filter: 'blur(6px)',
                      }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 0.35, filter: 'blur(6px)' }}
                    >
                      <LuLoaderCircle {...stylex.props(styles.iconSize, styles.pending)} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </MotionConfig>
            </span>

            <span>{MATCH_DETAIL_WORKFLOW_STEP_LABELS[step]}</span>
          </motion.div>
        );
      })}
    </div>
  );
};
