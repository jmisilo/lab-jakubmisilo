'use client';

import type { FC } from 'react';

import * as stylex from '@stylexjs/stylex';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { LuArrowUp, LuLoaderCircle } from 'react-icons/lu';

import { controlStyles } from './control-styles';

type AIWidgetSubmitButtonProps = {
  disabled: boolean;
};

export const AIWidgetSubmitButton: FC<AIWidgetSubmitButtonProps> = ({ disabled }) => {
  return (
    <motion.div
      layout="position"
      layoutId="submit-button"
      {...stylex.props(styles.wrapper)}
      transition={{
        ease: [0.25, 0.5, 0.8, 0.4],
        duration: 0.13,
      }}
    >
      <button
        type="submit"
        {...stylex.props(controlStyles.button, controlStyles.submit)}
        disabled={disabled}
      >
        <span {...stylex.props(styles.content)}>
          <MotionConfig
            transition={{
              duration: 0.22,
              type: 'spring',
              bounce: 0,
            }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {disabled ? (
                <motion.span
                  key="loading"
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  {...stylex.props(styles.iconWrapper)}
                  exit={{ opacity: 0, scale: 0.35, filter: 'blur(6px)' }}
                  initial={{ opacity: 0.3, scale: 0.35, filter: 'blur(6px)' }}
                >
                  <LuLoaderCircle {...stylex.props(styles.icon, styles.spinner)} />
                </motion.span>
              ) : (
                <motion.span
                  key="submit"
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  {...stylex.props(styles.iconWrapper)}
                  exit={{ opacity: 0, scale: 0.35, filter: 'blur(6px)' }}
                  initial={{ opacity: 0.3, scale: 0.35, filter: 'blur(6px)' }}
                >
                  <LuArrowUp {...stylex.props(styles.icon)} />
                </motion.span>
              )}
            </AnimatePresence>
          </MotionConfig>
        </span>
      </button>
    </motion.div>
  );
};

const spin = stylex.keyframes({ to: { transform: 'rotate(360deg)' } });

const styles = stylex.create({
  wrapper: { display: 'inline-flex', flexShrink: 0 },
  content: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: { display: 'inline-flex' },
  icon: {
    width: 'var(--jm-space-4)',
    height: 'var(--jm-space-4)',
    color: 'var(--jm-color-white)',
  },
  spinner: {
    animationName: spin,
    animationDuration: '1s',
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
  },
});
