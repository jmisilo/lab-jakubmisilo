import * as stylex from '@stylexjs/stylex';

const pulse = stylex.keyframes({ '50%': { opacity: 0.5 } });

const styles = stylex.create({
  placeholder: {
    display: 'inline-block',
    backgroundColor: 'var(--jm-color-surface-skeleton)',
    borderRadius: 'var(--jm-radius-sm)',
    animationName: pulse,
    animationDuration: '2s',
    animationTimingFunction: 'var(--jm-ease-standard)',
    animationIterationCount: 'infinite',
  },
  status: {
    width: 'var(--jm-space-2)',
    height: 'var(--jm-space-2)',
    borderRadius: 'var(--jm-radius-full)',
  },
  year: { width: 'var(--jm-space-10)', height: '1.125rem' },
  widget: {
    width: '21.875rem',
    height: 'var(--jm-space-13-5)',
    borderRadius: 'var(--jm-radius-full)',
  },
});

export const Skeleton = ({ variant }: { variant: 'status' | 'year' | 'widget' }) => (
  <div {...stylex.props(styles.placeholder, styles[variant])} />
);
