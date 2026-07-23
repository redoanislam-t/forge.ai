import './globals.css';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { AuthProvider } from '@/components/auth-provider';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://forgeai.app'),
  title: 'ForgeAI — Build Your Brand with Intelligence',
  description:
    'ForgeAI helps entrepreneurs create logos, brand identities, and business tools — all from one intelligent workspace.',
  openGraph: {
    title: 'ForgeAI — Build Your Brand with Intelligence',
    description:
      'ForgeAI helps entrepreneurs create logos, brand identities, and business tools — all from one intelligent workspace.',
    type: 'website',
    siteName: 'ForgeAI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ForgeAI — Build Your Brand with Intelligence',
    description:
      'ForgeAI helps entrepreneurs create logos, brand identities, and business tools — all from one intelligent workspace.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${mono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            {children}
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
