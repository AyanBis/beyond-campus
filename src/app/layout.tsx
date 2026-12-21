import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Manrope, DM_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#041f2b',
};

export const metadata: Metadata = {
  title: 'Beyond Campus | Startup Grind KIIT Innovation Challenge',
  description:
    'Every Campus Has Problems. Every Problem Has Potential. An online campus innovation challenge by Startup Grind KIIT open to college students across India. Submission deadline: 8 January 2027.',
  keywords: [
    'Beyond Campus',
    'Startup Grind KIIT',
    'campus innovation challenge',
    'student pitch competition',
    'online innovation challenge India',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${manrope.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
