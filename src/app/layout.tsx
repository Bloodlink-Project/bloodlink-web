import type { Metadata } from 'next';
import './globals.css';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import { ralewayFont } from '@/shared/font';
import Providers from '@/components/providers';
import NextTopLoader from 'nextjs-toploader';

export const metadata: Metadata = {
  title: 'Bloodlink',
  description: 'Bloodlink is a platform for blood donation',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body className={`${ralewayFont.className}  antialiased`}>
        <NextTopLoader color="#df2804" />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
