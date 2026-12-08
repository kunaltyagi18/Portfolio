import type { Metadata } from 'next';
import 'lenis/dist/lenis.css';
import './globals.css';
import './motion.css';

export const metadata: Metadata = {
  title: 'Vinayak Vyas — Director, Creative Producer & Editor',
  description:
    'Selected films, campaigns, editing and motion graphics by filmmaker Vinayak Vyas.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/Boldonse-Regular.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
