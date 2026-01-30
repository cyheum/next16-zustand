import './globals.css';

import type { Metadata } from 'next';
import { Geist, Geist_Mono, Noto_Sans } from 'next/font/google';

import { InitialFetch } from '@/components';
import { Toaster } from '@/shadcn';

const notoSans = Noto_Sans({
  variable: '--font-noto-sans',
  subsets: ['latin'],
});

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Next16-zustand',
  description: 'Next16-zustand',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${notoSans.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <InitialFetch />
        <div id="myportal" />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
