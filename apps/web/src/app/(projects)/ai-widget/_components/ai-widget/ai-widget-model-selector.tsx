'use client';

import type { FC } from 'react';

import * as stylex from '@stylexjs/stylex';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import useMeasure from 'react-use-measure';

import type { ModelChoice } from './types';
import { controlStyles } from './control-styles';

type AIWidgetModelSelectorProps = {
  onSelectNextModel: () => void;
  selectedModel: ModelChoice;
};

export const AIWidgetModelSelector: FC<AIWidgetModelSelectorProps> = ({
  onSelectNextModel,
  selectedModel,
}) => {
  const [modelIndicatorContentRef, modelIndicatorContentBounds] = useMeasure();

  return (
    <motion.button
      type="button"
      aria-label={`Selected model: ${selectedModel.provider} ${selectedModel.label}. Click to change model.`}
      onClick={onSelectNextModel}
      {...stylex.props(controlStyles.button, controlStyles.selector, styles.button)}
    >
      <motion.div
        animate={
          modelIndicatorContentBounds.width
            ? { width: modelIndicatorContentBounds.width + 2 }
            : undefined
        }
        {...stylex.props(styles.viewport)}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
      >
        <div ref={modelIndicatorContentRef} {...stylex.props(styles.content)}>
          <MotionConfig transition={{ duration: 0.15, type: 'spring', bounce: 0 }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={`${selectedModel.id}-icon`}
                {...stylex.props(styles.icon)}
                exit={{ opacity: 0, scale: 0.35, filter: 'blur(6px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                initial={{ opacity: 0.3, scale: 0.35, filter: 'blur(6px)' }}
              >
                <selectedModel.Icon />
              </motion.span>
            </AnimatePresence>

            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={`${selectedModel.id}-label`}
                {...stylex.props(styles.label)}
                exit={{ opacity: 0, scale: 0.95, filter: 'blur(6px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                initial={{ opacity: 0.3, scale: 0.95, filter: 'blur(6px)' }}
              >
                {selectedModel.label}
              </motion.span>
            </AnimatePresence>
          </MotionConfig>
        </div>
      </motion.div>
    </motion.button>
  );
};

const styles = stylex.create({
  button: {
    overflow: 'hidden',
    paddingRight: 'var(--jm-space-2-25)',
    transitionProperty: 'background-color, scale',
  },
  viewport: { overflow: 'hidden' },
  content: {
    display: 'flex',
    width: 'max-content',
    alignItems: 'center',
    columnGap: 'var(--jm-space-1-5)',
  },
  icon: { display: 'inline-flex', flexShrink: 0 },
  label: {
    fontSize: '0.75rem',
    lineHeight: '1rem',
    whiteSpace: 'nowrap',
    color: 'var(--jm-color-black)',
  },
});
