import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CommandPalette } from '@/components/CommandPalette';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const SITE_URL = 'https://portfolio-bibhav-pokharel.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Bibhav Pokharel | Junior Full-Stack Developer',
  description:
    'Portfolio of Bibhav Pokharel, Junior Full-Stack Developer (MERN Stack), MSc Advanced Computer Science with Distinction from Keele University and BSc CSIT graduate.',
  keywords: [
    'Bibhav Pokharel',
    'Advanced Computer Science',
    'Keele University',
    'British International College',
    'Software Developer',
    'Full Stack Developer',
    'React',
    'Next.js',
    'Node.js',
    'Express',
    'PostgreSQL',
    'MERN Stack',
    'TypeScript',
  ],
  authors: [{ name: 'Bibhav Pokharel' }],
  creator: 'Bibhav Pokharel',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'Bibhav Pokharel | Junior Full-Stack Developer',
    description:
      'Explore projects, skills, education, and GitHub repositories of Bibhav Pokharel.',
    siteName: 'Bibhav Pokharel Portfolio',
    images: [{ url: '/profile.jpg', alt: 'Bibhav Pokharel' }],
  },
  twitter: {
    card: 'summary',
    title: 'Bibhav Pokharel | Full-Stack Developer',
    description:
      'MERN Stack. MSc Advanced Computer Science with Distinction.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased min-h-screen bg-background text-fg selection:bg-accent selection:text-accent-contrast transition-colors duration-200`}
      >
        <div className="relative min-h-screen flex flex-col justify-between">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <CommandPalette />
        </div>
      </body>
    </html>
  );
}
