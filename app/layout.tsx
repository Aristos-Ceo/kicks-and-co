import type { Metadata } from 'next';
import './globals.css';
import './outform-redesign.css';
import './outform-campaign.css';
import IntroLoader from '@/components/intro-loader';

export const metadata: Metadata = {
  title: { default: 'Kicks and Co. — Find Your Next Form.', template: '%s — Kicks and Co.' },
  description: 'A considered selection of sneakers. A culture shaped by movement. Find your next form with Kicks and Co.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: { title: 'Kicks and Co. — Find Your Next Form.', description: 'A considered selection of sneakers. A culture shaped by movement.', siteName: 'KICKS AND CO.', type: 'website' },
  icons: { icon: '/brand/kicks-mark.svg', shortcut: '/brand/kicks-mark.svg', apple: '/brand/kicks-mark.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Hide the intro before first paint when it has already played in this session (prevents a flash on reload). */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('outform-intro-seen-v2')==='1')document.documentElement.classList.add('of-intro-seen')}catch(e){}" }} />
        <noscript><style>{'.of-loader{display:none!important}'}</style></noscript>
      </head>
      <body><IntroLoader />{children}</body>
    </html>
  );
}
