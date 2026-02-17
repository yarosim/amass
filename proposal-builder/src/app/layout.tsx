import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ProposalAI — AI-Powered Proposals & Promotions That Win Clients',
  description: 'Generate winning business proposals and promotional campaigns in minutes with AI. ProposalAI helps freelancers, agencies, and sales teams close more deals faster.',
  keywords: 'proposal generator, AI proposal, business proposal, promotion builder, sales proposal, proposal software',
  openGraph: {
    title: 'ProposalAI — Win More Clients with AI-Powered Proposals',
    description: 'Generate professional proposals and promotions in under 2 minutes. Powered by Google Gemini AI.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ProposalAI — AI-Powered Proposals',
    description: 'Generate winning proposals in minutes with AI.',
  },
  manifest: '/manifest.json',
  themeColor: '#3b82f6',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
