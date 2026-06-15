import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'NStudio | Premium Creative Digital Agency & Studio Management System',
  description: 'NStudio is an Apple-inspired premium digital agency providing expert Graphic Design, Branding, UI/UX, Web & Mobile Development, Photography, Videography, and Digital Marketing.',
  keywords: [
    'Digital Agency',
    'Creative Studio',
    'Branding Design',
    'UI/UX Design',
    'Web Development',
    'Mobile App Development',
    'Photography',
    'Videography',
    'NStudio',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} dark antialiased`}>
      <body className="bg-brand-dark text-light-gray min-h-screen selection:bg-primary-blue/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
