import type { Metadata } from 'next';
import { EB_Garamond, Open_Sans } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/lib/store-context';
import SiteChrome from '@/components/SiteChrome';

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-eb-garamond',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-open-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ZAYNAH — Bridal, Fine Jewelry & Loose Natural Diamonds',
  description:
    'Discover ZAYNAH: sculptural fine jewelry, modern bridal engagement rings, certified loose natural diamonds, and our interactive 3D ring designer.',
  openGraph: {
    title: 'ZAYNAH — Bridal, Fine Jewelry & Loose Natural Diamonds',
    description:
      'Discover ZAYNAH: sculptural fine jewelry, modern bridal engagement rings, certified loose natural diamonds, and our interactive 3D ring designer.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZAYNAH — Bridal, Fine Jewelry & Loose Natural Diamonds',
    description:
      'Discover ZAYNAH: sculptural fine jewelry, modern bridal engagement rings, certified loose natural diamonds, and our interactive 3D ring designer.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${ebGaramond.variable} ${openSans.variable}`}>
      <body
        className="min-h-screen bg-white font-sans text-[#171614] antialiased"
        suppressHydrationWarning
      >
        <StoreProvider>
          <SiteChrome>{children}</SiteChrome>
        </StoreProvider>
      </body>
    </html>
  );
}
