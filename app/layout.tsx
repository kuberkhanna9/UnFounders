import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { cn } from '@/lib/utils';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const inter = Inter({
  display: 'swap',
  variable: '--font-sans',
  subsets: ['latin'],
});

const playfairDisplay = Playfair_Display({
  display: 'swap',
  variable: '--font-display',
  subsets: ['latin'],
  style: ['italic'],
  weight: ['500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.unfounders.in/'),
  title: 'Unfounders — A Movement for Builders Who Think Differently',
  description:
    'Unfounders is a startup and entrepreneurship movement for founders, builders, and creators who reject the conventional path.',
  keywords: [
    'Unfounders',
    'startup founders',
    'entrepreneurship',
    'startup community',
    'builders',
    'indie founders',
    'startup India',
  ],
  icons: {
    icon: '/favicon.ico',
  },
  authors: [{ name: 'Unfounders' }],
  openGraph: {
    title: 'Unfounders',
    description: 'A movement for builders who think differently.',
    url: 'https://www.unfounders.in/',
    siteName: 'Unfounders',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unfounders',
    description: 'A movement for builders who think differently.',
    images: ['/og-image.png'],
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Unfounders',
  url: 'https://www.unfounders.in/',
  description: 'A movement for founders and builders.',
  sameAs: ['https://instagram.com/unfounders.in'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={cn(inter.className, inter.variable, playfairDisplay.variable, 'font-sans')}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
