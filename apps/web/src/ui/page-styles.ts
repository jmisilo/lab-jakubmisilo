import * as stylex from '@stylexjs/stylex';

export const pageStyles = stylex.create({
  shell: {
    width: '100%',
    maxWidth: {
      default: 'var(--jm-shell-max-width-mobile)',
      '@media (min-width: 40rem)': 'var(--jm-shell-max-width-sm)',
      '@media (min-width: 48rem)': 'var(--jm-shell-max-width-md)',
    },
    marginInline: 'auto',
    paddingInline: 'var(--jm-space-5)',
  },
  content: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    rowGap: 'var(--jm-space-11)',
    overflow: 'hidden',
  },
  small: {
    fontSize: 'var(--jm-font-size-sm)',
    lineHeight: 'var(--jm-line-height-sm)',
  },
  dotted: {
    textDecorationLine: 'underline',
    textDecorationStyle: 'dotted',
    textDecorationThickness: 'var(--jm-decoration-dotted-thickness)',
    textUnderlineOffset: 'var(--jm-decoration-dotted-offset)',
  },
  visuallyHidden: {
    position: 'absolute',
    width: 1,
    height: 1,
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  },
});
