import type { Metadata } from "next";

export const dynamic = 'force-dynamic';
// import { Geist, Geist_Mono } from "next/font/google";
import { Poppins, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// POPPINS
export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins"
});

// IBM PLEX SANS
export const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm"
});

export const metadata: Metadata = {
  title: {
    default: 'Voice of Healthcare',
    template: '%s | Voice of Healthcare',
  },
  description:
    'Voice of Healthcare acts as an industry connect platform that sources ideas, synergizes stakeholders, and solves bottlenecks to advance healthcare relentlessly.',
  keywords: [
    'healthcare',
    'medical news',
    'health industry',
    'VOH',
    'voice of healthcare',
    'healthcare insights',
    'healthcare podcasts',
  ],
  authors: [{ name: 'Voice of Healthcare', url: 'https://vohnetwork.com' }],
  creator: 'Voice of Healthcare',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://vohnetwork.com',
    siteName: 'Voice of Healthcare',
    title: 'Voice of Healthcare',
    description:
      'Voice of Healthcare acts as an industry connect platform that sources ideas, synergizes stakeholders, and solves bottlenecks to advance healthcare relentlessly.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Voice of Healthcare',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Voice of Healthcare',
    description:
      'Voice of Healthcare — industry connect platform advancing healthcare.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        // className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} ${ibmPlexSans.variable} antialiased`}
        className={`${poppins.variable} ${ibmPlexSans.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
