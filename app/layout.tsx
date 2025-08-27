import './globals.css';
import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import PWAInstallButton from '@/components/PWAInstallButton';

const cairo = Cairo({ subsets: ['arabic', 'latin'] });

export const metadata: Metadata = {
  title: 'Vertex',
  description: 'Vertex Mobile Application',
  manifest: '/manifest.json',
  themeColor: '#6366f1',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Vertex" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className={cairo.className}>
        {children}
        <PWAInstallButton />
      </body>
    </html>
  );
}
