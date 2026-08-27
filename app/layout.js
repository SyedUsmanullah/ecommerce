// Self-hosted fonts (no network fetch — works offline & behind SSL proxies).
// Family names 'Cormorant Garamond' and 'Jost' are wired to Tailwind via the
// CSS variables declared in globals.css (:root).
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-700.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource/jost/latin-300.css';
import '@fontsource/jost/latin-400.css';
import '@fontsource/jost/latin-500.css';
import '@fontsource/jost/latin-600.css';
import './globals.css';

export const metadata = {
  title: 'AFROZEH — Luxury Pret, Formals & Bridals',
  description:
    'AFROZEH inspired e-commerce landing page. Ready to wear, lawn, formals and bridal couture. Built with Next.js & Tailwind CSS.',
  keywords: ['Afrozeh', 'bridals', 'formals', 'lawn', 'ready to wear', 'Pakistan fashion'],
};

export const viewport = {
  themeColor: '#171513',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
