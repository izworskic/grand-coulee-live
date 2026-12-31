import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import './operations-history.css';
import './photographic-dam.css';
import './river-context.css';
import './visit-planner.css';
import './return-visit.css';
import './light-theme.css';

const aerial = {
  url: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Grand_coulee_dam_aerial_2.jpg',
  alt: 'Grand Coulee Dam and the Columbia River seen from the air',
  width: 3601, height: 2401, type: 'image/jpeg',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://chrisizworski.com'),
  title: 'Grand Coulee Dam Today | Tours, Laser Show & Conditions | Chris Izworski',
  description: 'Check Grand Coulee Dam visitor hours, the next tour, laser show times, local weather and Lake Roosevelt conditions. By Chris Izworski.',
  authors: [{name: 'Chris Izworski', url: 'https://chrisizworski.com/chris-izworski/'}],
  creator: 'Chris Izworski',
  alternates: {
    canonical: '/national-tools/grand-coulee/',
    types: { 'application/rss+xml': 'https://chrisizworski.com/tools/feed.xml' },
  },
  openGraph: {
    title: 'Grand Coulee Dam Today | Tours, Laser Show & Conditions | Chris Izworski',
    description: 'See what is open today, the next plant tour, laser show timing, weather and live Grand Coulee visitor conditions. By Chris Izworski.',
    type: 'website',
    images: [aerial],
    url: '/national-tools/grand-coulee/'
  },
  twitter: { card: 'summary_large_image', images: [{url: "https://chrisizworski.com/assets/x-cards/grand-coulee-dam-today-5494aced-chris-izworski.jpg", width: 1200, height: 630, alt: "Grand Coulee Dam Today. Page by Chris Izworski."}], title: 'Grand Coulee Dam Today | Chris Izworski', description: 'Tour times, laser show timing, weather and live visitor conditions. By Chris Izworski.' },
  other: { 'google-adsense-account': 'ca-pub-8222782620788075' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
      <Script async strategy="afterInteractive" src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8222782620788075" crossOrigin="anonymous" />
    </html>
  );
}
