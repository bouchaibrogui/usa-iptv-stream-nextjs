import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://usa-iptv-stream.com'),
  title: {
    default: 'USA IPTV Stream | Live TV in 4K, Without Buffering',
    template: '%s | USA IPTV Stream',
  },
  description:
    'IPTV streaming in the USA, built around picture quality: 57,000+ live channels, 185,000+ movies, 49,000+ series in HD, 4K and 8K. Live sports, movies and TV that hold up on your Wi-Fi. Free 24-hour trial.',
  keywords: ['usa iptv stream', 'iptv stream usa', 'iptv streaming service usa', 'iptv stream quality usa', 'iptv free trial', 'iptv no buffering', 'iptv 4k usa'],
  alternates: {
    canonical: 'https://usa-iptv-stream.com/',
    languages: { en: 'https://usa-iptv-stream.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://usa-iptv-stream.com/',
    siteName: 'USA IPTV Stream',
    title: 'USA IPTV Stream | Live TV in 4K, Without Buffering',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in HD, 4K and 8K — live TV, sports and movies that hold their quality. Free 24-hour trial.',
    images: [{ url: '/hero-usa-iptv-stream.jpg', width: 1600, height: 900, alt: 'Watch USA IPTV Stream in 4K at home in the USA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'USA IPTV Stream | Live TV in 4K, Without Buffering',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. Free 24-hour trial.',
    images: ['/hero-usa-iptv-stream.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-usa-iptv-stream.svg', type: 'image/svg+xml' }], apple: '/logo-usa-iptv-stream.svg' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
