import type { Metadata } from 'next';
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dinesh Bhardwaj — Software Engineer & Competitive Programmer',
  description:
    'Portfolio of Dinesh Bhardwaj (dinesh-2047): Full-stack real-time systems, LeetCode Knight (2026 rated, Top 2.32%), IIT Roorkee Zonal Winner, and open-source builder.',
  keywords: [
    'Dinesh Bhardwaj',
    'dinesh-2047',
    'Software Engineer',
    'Next.js',
    'MERN',
    'LeetCode Knight',
    'Competitive Programming',
    'Open Source',
    'Portfolio',
  ],
  authors: [{ name: 'Dinesh Bhardwaj', url: 'https://github.com/dinesh-2047' }],
  openGraph: {
    title: 'Dinesh Bhardwaj — Software Engineer & CP Knight',
    description:
      'Building real-time platforms, scalable contributor tooling for 5,000+ developers, and top-2.32% competitive programming solutions.',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/dinesh-avatar.jpg', width: 400, height: 400, alt: 'Dinesh Bhardwaj' }],
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeInitScript = `
    (function () {
      try {
        var saved = localStorage.getItem('db-theme');
        if (saved === 'light' || saved === 'dark') {
          document.documentElement.setAttribute('data-theme', saved);
        } else {
          document.documentElement.setAttribute('data-theme', 'dark');
        }
      } catch (e) {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    })();
  `;

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-[#FF4D29] selection:text-[#0B0B0A]">
        {children}
      </body>
    </html>
  );
}

