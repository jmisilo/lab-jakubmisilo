import * as stylex from '@stylexjs/stylex';

import { BackLink } from '@/ui/back-link';
import { pageStyles } from '@/ui/page-styles';

const styles = stylex.create({
  message: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    rowGap: 'var(--jm-space-3-5)',
  },
});

const NotFound = () => (
  <div {...stylex.props(styles.message)}>
    <h1 {...stylex.props(pageStyles.visuallyHidden)}>Not found</h1>
    <h2>Nothing is there</h2>
    <BackLink undo />
  </div>
);

export default NotFound;
