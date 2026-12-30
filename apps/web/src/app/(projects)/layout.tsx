import type { FC, PropsWithChildren } from 'react';

import * as stylex from '@stylexjs/stylex';

import { BackLink } from '@/ui/back-link';
import { pageStyles } from '@/ui/page-styles';

const styles = stylex.create({ navigation: { display: 'flex' } });

const ProjectsLayout: FC<PropsWithChildren> = ({ children }) => (
  <div {...stylex.props(pageStyles.shell, pageStyles.content)}>
    <div {...stylex.props(styles.navigation)}>
      <BackLink />
    </div>
    {children}
  </div>
);

export default ProjectsLayout;
