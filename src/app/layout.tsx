import type { Metadata } from 'next';
import { DM_Serif_Display, Manrope } from 'next/font/google';
import './globals.css';

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://traveastore.com'),
  title: 'Travéa — Travel smarter. Feel beautiful.',
  description:
    'Dispensador de viaje 3 en 1 para productos de cuidado personal. Práctico, recargable y elegante. Envío gratuito y pago contra reembolso en España y Portugal.',
  icons: {
    icon: '/images/travea-logo-removebg-preview.png',
  },
  openGraph: {
    title: 'Travéa — Botella Dispensadora de Viaje para Mujer',
    description: 'Organiza tus productos de cuidado personal y viaja con total comodidad.',
    images: [{ url: '/images/products/travea-main-product.jpg', width: 1200, height: 630, alt: 'Travéa Travel Dispenser Bottle' }],
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${dmSerifDisplay.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-ivory text-charcoal font-sans antialiased selection:bg-sage selection:text-olive">
        {children}
      </body>
    </html>
  );
}
