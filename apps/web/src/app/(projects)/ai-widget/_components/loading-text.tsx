'use client';

import type { FC } from 'react';

import * as stylex from '@stylexjs/stylex';
import { useEffect, useState } from 'react';

type LoadingTextProps = {
  children: string;
  totalAmountOfDots?: number;
  color?: `#${string}`;
};

const ANIMATION_INTERVAL_DURATION = 750;

const gradientMove = stylex.keyframes({
  '0%': { backgroundPosition: '200% 0%' },
  '100%': { backgroundPosition: '-200% 0%' },
});

const styles = stylex.create({
  loading: (color: string, duration: number) => ({
    fontSize: 'var(--jm-font-size-sm)',
    lineHeight: 'var(--jm-line-height-sm)',
    fontWeight: 'var(--jm-font-weight-medium)',
    color,
    backgroundImage: `linear-gradient(
      90deg,
      currentColor 0%,
      color-mix(in oklab, currentColor 60%, transparent) 20%,
      color-mix(in oklab, currentColor 30%, transparent) 40%,
      color-mix(in oklab, currentColor 30%, transparent) 60%,
      color-mix(in oklab, currentColor 60%, transparent) 85%,
      currentColor 100%
    )`,
    backgroundSize: '200% 100%',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    animationName: gradientMove,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    animationDuration: `${duration}ms`,
  }),
  dot: {
    letterSpacing: '0.025em',
  },
  hidden: {
    opacity: 0,
  },
});

export const LoadingText: FC<LoadingTextProps> = ({
  children,
  totalAmountOfDots = 3,
  color = '#333333',
}) => {
  const [amountOfDots, setAmountOfDots] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAmountOfDots((prev) => {
        if (prev < totalAmountOfDots) {
          return prev + 1;
        }

        return 0;
      });
    }, ANIMATION_INTERVAL_DURATION);

    return () => clearInterval(interval);
  }, [totalAmountOfDots]);

  const duration = 2 * ANIMATION_INTERVAL_DURATION * (totalAmountOfDots + 1);

  return (
    <div {...stylex.props(styles.loading(color, duration))}>
      <span>{children}</span>

      {Array(totalAmountOfDots)
        .fill(0)
        .map((_, index) => (
          <span
            key={`dot-${index}`}
            {...stylex.props(styles.dot, index >= amountOfDots && styles.hidden)}
          >
            .
          </span>
        ))}
    </div>
  );
};
