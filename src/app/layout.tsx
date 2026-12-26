import type {Metadata, Viewport} from 'next';
import type {ReactNode} from 'react';
import './layers.css';
import '@fontsource-variable/schibsted-grotesk';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@/theme/gamevault.css';
import './globals.css';
import {Footer} from '@/components/layout/Footer';
import {Header} from '@/components/layout/Header';
import {Providers} from '@/components/layout/Providers';
import {SkipLink} from '@/components/layout/SkipLink';
import {site} from '@/data/site';
import {themeScript} from '@/lib/theme-mode';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {default: 'GameVault: games, consoles and PC parts in Colombo', template: '%s | GameVault'},
  description: site.description,
  openGraph: {siteName: site.name, type: 'website', locale: 'en_LK', images: ['/share.jpg']},
  twitter: {card: 'summary_large_image'},
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    {media: '(prefers-color-scheme: light)', color: '#F4F5F7'},
    {media: '(prefers-color-scheme: dark)', color: '#121316'},
  ],
};

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en" data-astryx-theme="gamevault" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: themeScript}} />
      </head>
      <body>
        <Providers>
          <SkipLink />
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
