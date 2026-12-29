import type { ComponentPropsWithoutRef, ReactNode } from 'react';

const cx = (...names: Array<string | undefined>) => names.filter(Boolean).join(' ');

export const LabText = ({ className, ...props }: ComponentPropsWithoutRef<'p'>) => (
  <p {...props} className={cx('jm-lab-text', className)} />
);

export const LabSmallText = ({ className, ...props }: ComponentPropsWithoutRef<'small'>) => (
  <small {...props} className={cx('jm-lab-small', className)} />
);

export interface LabLinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'href'> {
  href: string;
  external?: boolean;
}

export const LabLink = ({ children, className, external, href, ...props }: LabLinkProps) => {
  const isExternal = external ?? /^https?:\/\//i.test(href);
  return (
    <a
      {...props}
      className={cx('jm-lab-link', className)}
      data-external={isExternal ? 'true' : undefined}
      href={href}
      rel={props.rel ?? (isExternal ? 'noopener noreferrer' : undefined)}
      target={props.target ?? (isExternal ? '_blank' : undefined)}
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

export const LabDivider = ({
  className,
  role = 'separator',
  ...props
}: ComponentPropsWithoutRef<'hr'>) => (
  <hr {...props} className={cx('jm-lab-divider', className)} role={role} />
);

export interface LabProjectRowProps extends Omit<
  ComponentPropsWithoutRef<'li'>,
  'children' | 'title'
> {
  title: ReactNode;
  href: string;
  description?: ReactNode;
  note?: ReactNode;
  external?: boolean;
}

export const LabProjectRow = ({
  className,
  description,
  external,
  href,
  note,
  title,
  ...props
}: LabProjectRowProps) => (
  <li {...props} className={cx('jm-lab-project-row', className)}>
    <LabLink className="jm-lab-project-link" external={external} href={href}>
      <span className="jm-lab-project-title">{title}</span>
      {note !== undefined && <LabSmallText className="jm-lab-project-note">({note})</LabSmallText>}
    </LabLink>
    {description !== undefined && (
      <LabSmallText className="jm-lab-project-description">{description}</LabSmallText>
    )}
  </li>
);

export type LabStatusValue = 'healthy' | 'failed' | 'loading';
export interface LabStatusProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  status?: LabStatusValue;
  label?: string;
}

const LabStatusBase = ({
  'aria-label': ariaLabel,
  className,
  label = 'API status',
  role = 'status',
  status = 'loading',
  ...props
}: LabStatusProps) => (
  <div
    {...props}
    aria-busy={status === 'loading' ? 'true' : undefined}
    aria-label={ariaLabel ?? `${label}: ${status}`}
    className={cx('jm-lab-status', className)}
    data-status={status}
    role={role}
  >
    <span className="jm-lab-status-label">{label}:</span>
    <span
      aria-hidden="true"
      className={cx(
        'jm-lab-status-indicator',
        status === 'loading' ? 'jm-lab-status-skeleton' : undefined,
      )}
    />
    <span className="jm-lab-status-value">{status}</span>
  </div>
);

export const LabStatusSkeleton = (props: Omit<LabStatusProps, 'status'>) => (
  <LabStatusBase {...props} status="loading" />
);
export const LabStatus = Object.assign(LabStatusBase, { Skeleton: LabStatusSkeleton });

const DEFAULT_PROJECTS = [
  {
    title: 'iMessage SDK',
    href: 'https://imessage-sdk.dev',
    note: 'Powers the AI Agent!',
    description: "A provider-neutral TypeScript SDK for iMessage providers' APIs.",
  },
  {
    title: 'Personal Assistant',
    href: '/assistant',
    description:
      'Personal AI agent with calories tracking, gmail & calendar integration, and more.',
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
