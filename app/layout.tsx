import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Droplytics — AI-powered CSV Analytics',
  description: 'Drag a CSV. Get insights in seconds. AI-powered analytics for spreadsheets, exports, and messy business data.',
  keywords: ['csv analytics', 'data analysis', 'AI insights', 'spreadsheet analytics'],
  openGraph: {
    title: 'Droplytics',
    description: 'Drag a CSV. Get insights in seconds.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
