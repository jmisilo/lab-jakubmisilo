import {
  LabDivider,
  LabExample,
  LabLink,
  LabProjectRow,
  LabSmallText,
  LabStatus,
  LabStatusSkeleton,
  LabText,
  PortfolioExperience,
  PortfolioExperienceRow,
  PortfolioLinks,
  PortfolioProfile,
  PortfolioWorkTabs,
  Stack,
} from '@labjm/design-system';

type ExampleProps = { avatarUrl?: string };

/* @jm-example LabText */
export function LabTextExample() {
  return <LabText>Place to experiment.</LabText>;
}
/* @jm-example:end LabText */

/* @jm-example LabSmallText */
export function LabSmallTextExample() {
  return <LabSmallText>Updated a moment ago</LabSmallText>;
}
/* @jm-example:end LabSmallText */

/* @jm-example LabLink */
export function LabLinkExample() {
  return (
    <Stack direction="row" gap="comfortable" wrap="wrap">
      <LabLink href="#lab">Lab projects</LabLink>
      <LabLink href="https://jakubmisilo.com">Portfolio</LabLink>
    </Stack>
  );
}
/* @jm-example:end LabLink */

/* @jm-example LabDivider */
export function LabDividerExample() {
  return <LabDivider />;
}
/* @jm-example:end LabDivider */

/* @jm-example LabProjectRow */
export function LabProjectRowExample() {
  return (
    <Stack as="ul" gap="compact">
      <LabProjectRow
        description="A small, provider-neutral iMessage SDK."
        href="https://imessage-sdk.dev"
        note="TypeScript package"
        title="iMessage SDK"
      />
    </Stack>
  );
}
/* @jm-example:end LabProjectRow */

/* @jm-example LabStatus */
export function LabStatusExample() {
  return (
    <Stack as="div" direction="row" gap="compact" wrap="wrap" aria-label="API status states">
      <LabStatus label="API status" status="healthy" />
      <LabStatus label="API status" status="failed" />
      <LabStatus label="API status" status="loading" />
    </Stack>
  );
}
/* @jm-example:end LabStatus */

/* @jm-example LabStatusSkeleton */
export function LabStatusSkeletonExample() {
  return <LabStatusSkeleton label="API status" />;
}
/* @jm-example:end LabStatusSkeleton */

/* @jm-example LabExample */
export function LabExampleExample() {
  return (
    <LabExample
      intro={
        <>
          Place to experiment. <LabLink href="#portfolio">My portfolio</LabLink>
        </>
      }
      projects={[
        {
          title: 'iMessage SDK',
          href: 'https://imessage-sdk.dev',
          description: 'A provider-neutral TypeScript SDK for iMessage providers.',
        },
        {
          title: 'Personal Assistant',
          href: '#curated',
          note: 'local example',
          description: 'A personal AI agent with useful daily workflows.',
        },
      ]}
      title="Lab JM"
    />
  );
}
/* @jm-example:end LabExample */

/* @jm-example PortfolioProfile */
export function PortfolioProfileExample({ avatarUrl }: ExampleProps) {
  return (
    <PortfolioProfile
      avatarUrl={avatarUrl ?? '/images/personal-image.webp'}
      name="Jakub Misiło"
      role="Product Engineer"
    >
      <p>
        I&apos;m a <span className="jm-dotted">product engineer</span> building AI-powered products
        and workflows.
      </p>
    </PortfolioProfile>
  );
}
/* @jm-example:end PortfolioProfile */

/* @jm-example PortfolioLinks */
export function PortfolioLinksExample() {
  return (
    <PortfolioLinks
      links={[
        { label: "Let's talk", href: 'https://call.knmstudio.com' },
        { label: 'Email me', href: 'mailto:jakub.misilo@knmstudio.com' },
        { label: 'LI', href: 'https://www.linkedin.com/in/jmisilo/' },
      ]}
    />
  );
}
/* @jm-example:end PortfolioLinks */

/* @jm-example PortfolioExperience */
export function PortfolioExperienceExample() {
  return (
    <PortfolioExperience title="My experience">
      <PortfolioExperienceRow
        company="Campy"
        description="Building product workflows and content tools."
        end="Present"
        position="Product Engineer"
        start="Sep 2025"
      />
    </PortfolioExperience>
  );
}
/* @jm-example:end PortfolioExperience */

/* @jm-example PortfolioExperienceRow */
export function PortfolioExperienceRowExample() {
  return (
    <Stack as="ul" gap="compact">
      <PortfolioExperienceRow
        company="knmstudio"
        description="Turning useful product ideas into shipped software."
        end="Oct 2025"
        position="Product Engineer"
        start="Jan 2025"
      />
    </Stack>
  );
}
/* @jm-example:end PortfolioExperienceRow */

/* @jm-example PortfolioWorkTabs */
export function PortfolioWorkTabsExample() {
  return (
    <PortfolioWorkTabs
      blog={
        <Stack as="ul" gap="compact">
          <li>
            <a className="jm-dotted" href="#portfolio">
              Attention to Detail
            </a>
            <span>Jan 2026</span>
          </li>
        </Stack>
      }
      projects={
        <Stack as="ul" gap="compact">
          <li>
            <a className="jm-dotted" href="https://imessage-sdk.dev">
              iMessage SDK
            </a>
            <span>2026 - </span>
          </li>
        </Stack>
      }
      title="My work"
    />
  );
}
/* @jm-example:end PortfolioWorkTabs */

/* @jm-example Stack */
export function StackExample() {
  return (
    <Stack as="section" direction="row" gap="compact" align="center" surface="subtle">
      <span className="example-stack-dot" aria-hidden="true" />
      <span>Semantic layout decisions</span>
    </Stack>
  );
}
/* @jm-example:end Stack */
