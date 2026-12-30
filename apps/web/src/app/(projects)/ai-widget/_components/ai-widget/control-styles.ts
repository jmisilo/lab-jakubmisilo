import * as stylex from '@stylexjs/stylex';

const shadow = '0 5px 3px rgba(0,0,0,0.02), 0 2px 2px rgba(0,0,0,0.03), 0 1px 1px rgba(0,0,0,0.03)';

export const controlStyles = stylex.create({
  button: {
    borderRadius: 'var(--jm-radius-full)',
    padding: 'var(--jm-space-2)',
    scale: { default: null, ':active': '0.97' },
    transitionProperty: 'all',
    transitionDuration: 'var(--jm-duration-fast)',
    transitionTimingFunction: 'var(--jm-ease-standard)',
  },
  selector: {
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#f1f1f1',
    backgroundColor: {
      default: 'var(--jm-color-surface-default)',
      '@media (hover: hover)': { ':hover': '#fcfcfc' },
    },
    boxShadow: shadow,
  },
  submit: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: {
      default: 'var(--jm-color-black)',
      '@media (hover: hover)': { ':enabled:hover': '#030303' },
    },
    boxShadow: `${shadow}, inset -3px 0 4px rgba(255,255,255,0.15), inset 1px 2px 2px rgba(255,255,255,0.15)`,
    cursor: { default: null, ':disabled': 'not-allowed' },
    opacity: { default: null, ':disabled': 0.65 },
  },
});
