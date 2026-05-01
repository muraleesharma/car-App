import type { Metadata, Viewport } from 'next';
import './globals.css';
import { siteConfig } from '@/lib/site';
import { Analytics } from '@/components/analytics';
import { EventTracker } from '@/components/event-tracker';

export const viewport: Viewport = {
  themeColor: '#dc2626',
  colorScheme: 'dark'
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  alternates: {
    canonical: '/'
  },
  icons: {
    icon: [{ url: '/icon.png' }],
    shortcut: [{ url: '/icon.png' }],
    apple: [{ url: '/apple-icon.png' }]
  },
  other: {
    'geo.region': 'IN-TN',
    'geo.placename': 'Virugambakkam, Chennai',
    'geo.position': '13.0467331;80.1926928',
    ICBM: '13.0467331, 80.1926928',
    'msapplication-config': '/browserconfig.xml',
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { 'google-site-verification': process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {})
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.name,
    url: siteConfig.siteUrl,
    images: [
      {
        url: '/brand/hm-car-care-logo.png',
        width: 1024,
        height: 1024,
        alt: 'HM Car Care Logo'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: ['/brand/hm-car-care-logo.png']
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body className="antialiased">
        {children}
        <Analytics />
        <EventTracker />
      </body>
    </html>
  );
}
