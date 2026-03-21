import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { cn } from '@/lib/utils';
import { SpeedInsights } from '@vercel/speed-insights/next';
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
  title: 'UnFounders — A movement for builders who think differently',
  description: 'Join the waitlist for UnFounders. Limited drops. Exclusive access.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn(inter.className, inter.variable, playfairDisplay.variable, 'font-sans')}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
