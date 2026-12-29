import * as stylex from '@stylexjs/stylex';
import Link from 'next/link';
import { LuCornerUpLeft, LuUndo2 } from 'react-icons/lu';

const styles = stylex.create({
  link: { display: 'inline-flex' },
  pill: {
    display: 'flex',
    alignItems: 'center',
    columnGap: 'var(--jm-space-1-5)',
    paddingInline: 'var(--jm-space-3-5)',
    paddingBlock: 'var(--jm-space-2)',
    borderRadius: 'var(--jm-radius-full)',
    backgroundColor: {
      default: 'var(--jm-color-zinc-200-70)',
      '@media (hover: hover)': {
        ':hover': 'color-mix(in srgb, var(--jm-color-zinc-200) 90%, transparent)',
      },
    },
    color: '#434242',
    fontSize: '0.75rem',
    lineHeight: 1,
    scale: { default: null, [stylex.when.ancestor(':active')]: '0.95' },
    transitionProperty: 'scale, background-color',
    transitionDuration: 'var(--jm-duration-tab), var(--jm-duration-link)',
    transitionTimingFunction: 'var(--jm-ease-standard)',
  },
  returnPill: { columnGap: 'var(--jm-space-1)' },
  icon: { width: 'var(--jm-space-3-5)', height: 'var(--jm-space-3-5)' },
  undo: {
    rotate: '12deg',
    translate: {
      default: null,
      '@media (hover: hover)': {
        [stylex.when.ancestor(':hover')]: { ':not(:active)': 'var(--jm-space-0-75)' },
      },
      ':active': '1px',
    },
    transition: 'translate var(--jm-duration-tab) var(--jm-ease-standard)',
  },
});

export const BackLink = ({ undo = false }: { undo?: boolean }) => (
  <Link href="/" {...stylex.props(styles.link, stylex.defaultMarker())}>
    <span {...stylex.props(styles.pill, undo && styles.returnPill)}>
      {!undo && <LuCornerUpLeft {...stylex.props(styles.icon)} />}
      <span>Back</span>
      {undo && <LuUndo2 {...stylex.props(styles.icon, styles.undo)} />}
    </span>
  </Link>
);
