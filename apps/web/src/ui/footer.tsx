import * as stylex from '@stylexjs/stylex';
import { connection } from 'next/server';
import { LuArrowUpRight } from 'react-icons/lu';

import { pageStyles } from './page-styles';
import { Skeleton } from './skeleton';

const styles = stylex.create({
  footer: { display: 'flex', alignItems: 'center', color: 'var(--jm-color-text-subtle)' },
  row: { justifyContent: 'space-between' },
  credit: { display: 'flex', alignItems: 'center', columnGap: '0.5ch' },
  code: {
    color: {
      default: 'var(--jm-color-text-subtle)',
      '@media (hover: hover)': { ':hover': 'var(--jm-color-text-link-hover)' },
    },
  },
  arrow: {
    display: 'inline-block',
    fontSize: 'var(--jm-font-size-body)',
    lineHeight: 'var(--jm-line-height-body)',
  },
});

export const Footer = async () => {
  await connection();

  return (
    <footer {...stylex.props(pageStyles.small, styles.footer, styles.row)}>
      <div {...stylex.props(styles.credit)}>
        <a href="https://jakubmisilo.com" target="_blank" rel="noopener noreferrer">
          © Jakub Misiło
        </a>

        <span>{new Date().getFullYear()}</span>
      </div>

      <div>
        <a
          href="https://github.com/jmisilo/lab-jakubmisilo/"
          target="_blank"
          rel="noopener noreferrer"
          {...stylex.props(styles.code)}
        >
          <span>Code</span>

          <LuArrowUpRight {...stylex.props(styles.arrow)} />
        </a>
      </div>
    </footer>
  );
};

const FooterSkeleton = () => {
  return (
    <footer {...stylex.props(pageStyles.small, styles.footer, styles.credit)}>
      <a href="https://jakubmisilo.com" target="_blank" rel="noopener noreferrer">
        © Jakub Misiło
      </a>
      <Skeleton variant="year" />
    </footer>
  );
};

Footer.Skeleton = FooterSkeleton;
