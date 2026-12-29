import type { ComponentPropsWithoutRef, ReactNode } from 'react';

const cx = (...names: Array<string | undefined>) => names.filter(Boolean).join(' ');

export type LabTextProps = ComponentPropsWithoutRef<'p'>;
export const LabText = ({ className, ...props }: LabTextProps) => (
  <p {...props} className={cx('jm-lab-text', className)} />
);

export type LabSmallTextProps = ComponentPropsWithoutRef<'small'>;
export const LabSmallText = ({ className, ...props }: LabSmallTextProps) => (
  <small {...props} className={cx('jm-lab-small', className)} />
);

export interface LabLinkProps extends Omit<
  ComponentPropsWithoutRef<'a'>,
  'href' | 'rel' | 'target'
> {
  href: string;
  external?: boolean;
  rel?: string;
  target?: string;
}

export const LabLink = ({
  children,
  className,
  external,
  href,
  rel,
  target,
  ...props
}: LabLinkProps) => {
  const isExternal = external ?? /^https?:\/\//i.test(href);
  return (
    <a
      {...props}
      className={cx('jm-lab-link', className)}
      data-external={isExternal ? 'true' : undefined}
      href={href}
      rel={rel ?? (isExternal ? 'noopener noreferrer' : undefined)}
      target={target ?? (isExternal ? '_blank' : undefined)}
    >
      {children}
      {isExternal && (
        <span aria-hidden="true" className="jm-lab-external-mark">
          ↗
        </span>
      )}
    </a>
  );
};

export type LabDividerProps = ComponentPropsWithoutRef<'hr'>;
export const LabDivider = ({ className, role = 'separator', ...props }: LabDividerProps) => (
  <hr {...props} className={cx('jm-lab-divider', className)} role={role} />
);

export interface LabProjectRowProps extends Omit<
  ComponentPropsWithoutRef<'li'>,
  'children' | 'title'
> {
  title: ReactNode;
  href: string;
  description?: ReactNode;
  headline?: ReactNode;
  note?: ReactNode;
  tag?: ReactNode;
  external?: boolean;
}

export const LabProjectRow = ({
  className,
  description,
  external,
  headline,
  href,
  note,
  tag,
  title,
  ...props
}: LabProjectRowProps) => (
  <li {...props} className={cx('jm-lab-project-row', className)}>
    <LabLink className="jm-lab-project-link" external={external} href={href}>
      <span className="jm-lab-project-title">{title}</span>
      {(note ?? tag) !== undefined && (
        <LabSmallText className="jm-lab-project-note">({note ?? tag})</LabSmallText>
      )}
    </LabLink>
    {(description ?? headline) !== undefined && (
      <LabSmallText className="jm-lab-project-description">{description ?? headline}</LabSmallText>
    )}
  </li>
);

export type LabStatusValue = 'healthy' | 'failed' | 'loading' | 'ok';
export interface LabStatusProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'aria-busy' | 'children'
> {
  status?: LabStatusValue;
  state?: LabStatusValue;
  label?: string;
}

const LabStatusBase = ({
  'aria-label': ariaLabel,
  className,
  label = 'API status',
  role = 'status',
  state,
  status,
  ...props
}: LabStatusProps) => {
  const value =
    (status ?? state ?? 'loading') === 'ok' ? 'healthy' : (status ?? state ?? 'loading');
  const loading = value === 'loading';
  return (
    <div
      {...props}
      aria-busy={loading ? 'true' : undefined}
      aria-label={ariaLabel ?? `${label}: ${value}`}
      className={cx('jm-lab-status', className)}
      data-status={value}
      role={role}
    >
      <span className="jm-lab-status-label">{label}:</span>
      <span aria-hidden="true" className="jm-lab-status-indicator" />
      <span className="jm-lab-status-value">{value}</span>
      {loading && <span aria-hidden="true" className="jm-lab-status-skeleton" />}
    </div>
  );
};

export type LabStatusSkeletonProps = Omit<LabStatusProps, 'state' | 'status'>;
export const LabStatusSkeleton = (props: LabStatusSkeletonProps) => (
  <LabStatusBase {...props} status="loading" />
);
export const LabStatus = Object.assign(LabStatusBase, { Skeleton: LabStatusSkeleton });

const DEFAULT_PROJECTS = [
  {
    title: 'iMessage SDK',
    href: 'https://imessage-sdk.dev',
    tag: 'Powers the AI Agent!',
    headline: "A provider-neutral TypeScript SDK for iMessage providers' APIs.",
  },
  {
    title: 'Personal Assistant',
    href: '/assistant',
    headline: 'Personal AI agent with calories tracking, gmail & calendar integration, and more.',
  },
] satisfies readonly LabProjectRowProps[];

export interface LabExampleProps extends Omit<
  ComponentPropsWithoutRef<'section'>,
  'children' | 'title'
> {
  title?: ReactNode;
  intro?: ReactNode;
  projects?: readonly LabProjectRowProps[];
  statuses?: readonly LabStatusValue[];
}

export const LabExample = ({
  className,
  intro,
  projects = DEFAULT_PROJECTS,
  statuses = ['healthy', 'failed', 'loading'],
  title = 'Lab JM',
  ...props
}: LabExampleProps) => (
  <section {...props} className={cx('jm-lab-example', className)} data-testid="lab-example">
    <header className="jm-lab-header">
      <h1 className="jm-lab-heading">{title}</h1>
      <LabText>
        {intro ?? (
          <>
            Place to experiment. <LabLink href="https://jakubmisilo.com">My portfolio</LabLink>
          </>
        )}
      </LabText>
    </header>
    <div aria-label="API status states" className="jm-lab-status-list">
      {statuses.map((status) => (
        <LabStatus key={status} status={status} />
      ))}
    </div>
    <LabDivider />
    <ul className="jm-lab-projects">
      {projects.map((project) => (
        <LabProjectRow key={project.href} {...project} />
      ))}
    </ul>
  </section>
);
