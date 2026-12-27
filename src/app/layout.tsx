import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/dm-sans/opsz.css';
import 'lenis/dist/lenis.css';
import './globals.css';
import '../landing/landing.css';
import { SmoothScroll } from '../landing/SmoothScroll';
import { PageTransitionProvider } from '../landing/PageTransition';

const TITLE = 'Veiron Labs — Applied AI Research & Engineering';
const DESCRIPTION =
  'Veiron Labs builds systems to understand, model, and anticipate complex real-world environments. Applied AI research and engineering: Aakashavani and Swarmic.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32' },
      { url: '/favicon.png', sizes: '256x256' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website' },
  twitter: { card: 'summary_large_image' },
  referrer: 'strict-origin-when-cross-origin',
};

export const viewport: Viewport = { themeColor: "#050505", width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-loading="" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "if(location.pathname!=='/'||location.hash)document.documentElement.removeAttribute('data-loading')",
          }}
        />
        <noscript><style>{'html[data-loading]{overflow:auto!important}.pre{display:none!important}'}</style></noscript>
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <SmoothScroll />
        <PageTransitionProvider>
          <main id="main">{children}</main>
        </PageTransitionProvider>
      </body>
    </html>
  );
}
