import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingChat from '@/components/FloatingChat';
import './globals.css';


export const metadata: Metadata = {
  title: {
    default: 'Eigur | AI receptionist for Indian businesses: website + WhatsApp',
    template: '%s | Eigur',
  },
  description:
    'Eigur builds AI receptionists that answer your customers on your website and WhatsApp in English and Hindi, day and night, book appointments and send you every lead. Live in 7 days. Free demo for your business.',
  metadataBase: new URL('https://eigur.in'),
  openGraph: {
    title: 'Eigur | Your AI receptionist, live in 7 days',
    description: 'Answers customers day and night on your website and WhatsApp, books appointments, and sends you every lead. Get a free demo built for your business.',
    url: 'https://eigur.in',
    siteName: 'Eigur',
    locale: 'en_IN',
    type: 'website',
  },
  alternates: { canonical: '/' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Syne:wght@600;700;800&display=swap"
        />
      </head>
      <body className="font-sans antialiased bg-[#fafaf9] text-[#0f0f1a]">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <FloatingChat />
        </div>
      </body>
    </html>
  );
}
