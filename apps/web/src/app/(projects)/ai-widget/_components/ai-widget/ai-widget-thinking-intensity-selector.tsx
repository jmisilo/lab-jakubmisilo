'use client';

import type { FC } from 'react';

import * as stylex from '@stylexjs/stylex';

import type { ThinkingIntensity } from './types';
import { THINKING_INTENSITIES } from './constants';
import { controlStyles } from './control-styles';

type AIWidgetThinkingIntensitySelectorProps = {
  onSelectNextThinkingIntensity: () => void;
  thinkingIntensity: ThinkingIntensity;
};

export const AIWidgetThinkingIntensitySelector: FC<AIWidgetThinkingIntensitySelectorProps> = ({
  onSelectNextThinkingIntensity,
  thinkingIntensity,
}) => {
  const activeBars = THINKING_INTENSITIES.indexOf(thinkingIntensity) + 1;
  const barHeights = [styles.low, styles.medium, styles.high];

  return (
    <button
      type="button"
      aria-label={`Thinking intensity: ${thinkingIntensity}. Click to change thinking intensity.`}
      onClick={onSelectNextThinkingIntensity}
      {...stylex.props(controlStyles.button, controlStyles.selector)}
    >
      <span {...stylex.props(styles.bars)}>
        {[1, 2, 3].map((bar) => {
          const isActive = bar <= activeBars;

          return (
            <span
              key={bar}
              {...stylex.props(
                styles.bar,
                barHeights[bar - 1],
                isActive ? styles.active : styles.inactive,
              )}
            />
          );
        })}
      </span>
    </button>
  );
};

const styles = stylex.create({
  bars: {
    display: 'flex',
    width: 'var(--jm-space-4)',
    height: 'var(--jm-space-4)',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 'var(--jm-space-0-5)',
  },
  bar: {
    width: 'var(--jm-space-1)',
    borderRadius: 'var(--jm-radius-full)',
    transitionProperty: 'background-color',
    transitionDuration: 'var(--jm-duration-default)',
    transitionTimingFunction: 'var(--jm-ease-out)',
  },
  low: { height: 'var(--jm-space-1)' },
  medium: { height: 'var(--jm-space-2)' },
  high: { height: 'var(--jm-space-3)' },
  active: { backgroundColor: '#111111', opacity: 1 },
  inactive: { backgroundColor: '#d8d8d8', opacity: 0.55 },
});
