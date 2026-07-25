import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Letters to You',
  description: 'A small celestial birthday surprise crafted for a special day.',
  keywords: ['Birthday', 'Viona Nathania', 'Letters to You', 'Albert Willyam'],
  authors: [{ name: 'Albert Willyam' }],
  openGraph: {
    title: 'Letters to You — A small birthday surprise',
    description: 'A small surprise for someone celebrating a special day.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} dark scroll-smooth h-full antialiased`}
    >
      <body className="bg-[#070B18] text-slate-100 min-h-full flex flex-col font-sans selection:bg-amber-400/30 selection:text-amber-200">
        {children}
      </body>
    </html>
  );
}
