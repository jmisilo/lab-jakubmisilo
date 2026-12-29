import type { Metadata } from 'next';
import type { FC, PropsWithChildren } from 'react';

import * as stylex from '@stylexjs/stylex';
import { Analytics } from '@vercel/analytics/next';
import localFont from 'next/font/local';
import { Suspense } from 'react';

import { url } from '@labjm/utilities/url-composer';

import { Footer } from '@/ui/footer';
import { pageStyles } from '@/ui/page-styles';

import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'lab.jakubmisilo.com',
  description: "Jakub Misilo's space to experiment & explore new tech and ideas.",
  authors: [{ name: 'Jakub Misilo', url: 'https://jakubmisilo.com' }],
  metadataBase: new URL(url.origin),
};

const interDisplay = localFont({
  src: [
    {
      path: './_utils/fonts/inter-display/InterDisplay-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './_utils/fonts/inter-display/InterDisplay-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './_utils/fonts/inter-display/InterDisplay-Italic.woff2',
      weight: '400',
      style: 'italic',
    },
  ],
  display: 'swap',
  variable: '--font-inter-display',
});

const styles = stylex.create({
  body: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  main: {
    position: 'relative',
    width: '100%',
    flex: '1',
    paddingTop: { default: 'var(--jm-space-8)', '@media (min-width: 40rem)': '4rem' },
  },
  footer: {
    paddingTop: { default: 'var(--jm-space-12)', '@media (min-width: 40rem)': '4rem' },
    paddingBottom: 'var(--jm-space-5)',
  },
});

const RootLayout: FC<PropsWithChildren> = async ({ children }) => {
  return (
    <html lang="en" className="jm">
      {process.env.NODE_ENV !== 'production' && (
        <head>
          {/* eslint-disable-next-line */}
          <script crossOrigin="anonymous" src="//unpkg.com/react-scan/dist/auto.global.js" />
        </head>
      )}

      <body
        className={`${interDisplay.className} ${interDisplay.variable} ${stylex.props(styles.body).className}`}
      >
        <div {...stylex.props(styles.main)}>{children}</div>

        <div {...stylex.props(pageStyles.shell, styles.footer)}>
          <Suspense fallback={<Footer.Skeleton />}>
            <Footer />
          </Suspense>
        </div>
      </body>

      <Analytics />
    </html>
  );
};

export default RootLayout;
