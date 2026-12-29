import * as stylex from '@stylexjs/stylex';

import { apiClient } from '@/infrastructure/api';
import { pageStyles } from '@/ui/page-styles';
import { Skeleton } from '@/ui/skeleton';

const styles = stylex.create({
  status: { display: 'flex', alignItems: 'center', columnGap: '0.5ch' },
  dot: {
    display: 'inline-block',
    width: 'var(--jm-space-2)',
    height: 'var(--jm-space-2)',
    borderRadius: 'var(--jm-radius-full)',
  },
  healthy: { backgroundColor: 'var(--jm-color-status-healthy)' },
  failed: { backgroundColor: 'var(--jm-color-status-failed)' },
});

const Status = ({ status }: { status?: 'ok' | 'failed' }) => (
  <div {...stylex.props(pageStyles.small, styles.status)}>
    <span>API Status:</span>
    {status ? (
      <div {...stylex.props(styles.dot, status === 'ok' ? styles.healthy : styles.failed)} />
    ) : (
      <Skeleton variant="status" />
    )}
  </div>
);

export const ApiStatus = async () => <Status status={await getApiStatus()} />;

ApiStatus.Skeleton = Status;

const getApiStatus = async () => {
  try {
    const response = await apiClient.health.$get();

    if (!response.ok) {
      return 'failed';
    }

    const data = await response.json();

    return data.status === 'ok' ? 'ok' : 'failed';
  } catch {
    return 'failed';
  }
};
