import * as stylex from '@stylexjs/stylex';
import { Suspense } from 'react';

import { Skeleton } from '@/ui/skeleton';

import { AIWidget } from './_components/ai-widget';

const styles = stylex.create({
  dock: {
    position: 'fixed',
    insetInline: 0,
    bottom: 'min(16rem, 12vh)',
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    maxWidth: '100%',
    paddingInline: 'var(--jm-space-5)',
  },
});

const AIWidgetPage = () => {
  return (
    <div {...stylex.props(styles.dock)}>
      <Suspense fallback={<Skeleton variant="widget" />}>
        <AIWidget />
      </Suspense>
    </div>
  );
};

export default AIWidgetPage;
