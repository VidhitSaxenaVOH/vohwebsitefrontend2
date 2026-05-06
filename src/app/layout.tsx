// import type { Metadata } from "next";

// export const dynamic = 'force-dynamic';
// // import { Geist, Geist_Mono } from "next/font/google";
// import { Lato, Lora } from "next/font/google";
// import "./globals.css";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// // LATO — content / body font
// export const poppins = Lato({
//   subsets: ["latin"],
//   weight: ["300", "400", "700", "900"],
//   variable: "--font-poppins"
// });

// // LORA — title / heading font
// export const ibmPlexSans = Lora({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-ibm"
// });

// export const metadata: Metadata = {
//   metadataBase: new URL('https://vohnetwork.com'),
//   title: {
//     default: 'Voice of Healthcare',
//     template: '%s | Voice of Healthcare',
//   },
//   description:
//     'Voice of Healthcare acts as an industry connect platform that sources ideas, synergizes stakeholders, and solves bottlenecks to advance healthcare relentlessly.',
//   keywords: [
//     'healthcare',
//     'medical news',
//     'health industry',
//     'VOH',
//     'voice of healthcare',
//     'healthcare insights',
//     'healthcare podcasts',
//   ],
//   authors: [{ name: 'Voice of Healthcare', url: 'https://vohnetwork.com' }],
//   creator: 'Voice of Healthcare',
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       'max-video-preview': -1,
//       'max-image-preview': 'large',
//       'max-snippet': -1,
//     },
//   },
//   openGraph: {
//     type: 'website',
//     locale: 'en_IN',
//     url: 'https://vohnetwork.com',
//     siteName: 'Voice of Healthcare',
//     title: 'Voice of Healthcare',
//     description:
//       'Voice of Healthcare acts as an industry connect platform that sources ideas, synergizes stakeholders, and solves bottlenecks to advance healthcare relentlessly.',
//     images: [
//       {
//         url: '/og-image.jpg',
//         width: 1200,
//         height: 630,
//         alt: 'Voice of Healthcare',
//       },
//     ],
//   },
//   twitter: {
//     card: 'summary_large_image',
//     title: 'Voice of Healthcare',
//     description:
//       'Voice of Healthcare — industry connect platform advancing healthcare.',
//     images: ['/og-image.jpg'],
//   },
//   icons: {
//   icon: [
//     { url: "/favicon.ico" },
//     { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
//     { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }
//   ],
//   apple: "/apple-touch-icon.png",
// },
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body
//         // className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} ${ibmPlexSans.variable} antialiased`}
//         className={`${poppins.variable} ${ibmPlexSans.variable} antialiased`}
//       >
//         <Navbar />
//         {children}
//         <Footer />
//       </body>
//     </html>
//   );
// }


import type { Metadata } from "next";
import Script from "next/script";
import { Lato, Lora } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Removed global force-dynamic — individual pages set their own strategy

// LATO — content / body font
export const poppins = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-poppins",
  display: "swap",
  preload: false,
});

// LORA — title / heading font
export const ibmPlexSans = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://vohnetwork.com'),
  alternates: {
    canonical: '/',
  },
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
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${ibmPlexSans.variable} antialiased`}
      >
        {/* ✅ Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KN85HFRQ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* ✅ Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KN85HFRQ');`}
        </Script>

        {/* ✅ Meta Pixel */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '3148838002002282');
fbq('track', 'PageView');`}
        </Script>
        <noscript>
          <img height="1" width="1" style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=3148838002002282&ev=PageView&noscript=1"
          />
        </noscript>

        <div id="site-navbar"><Navbar /></div>
        {children}
        <div id="site-footer"><Footer /></div>
      </body>
    </html>
  );
}