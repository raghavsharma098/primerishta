import type { Metadata, Viewport } from "next";
import { Geist, Anek_Gurmukhi, Tiro_Gurmukhi } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
import ScrollToTopFAB from "@/components/ScrollToTopFAB";
import ReactQueryProvider from "@/app/ReactQueryProvider";
import { Toaster } from "@/components/ui/sonner";
import ZohoChat from "@/components/ZohoChat";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const anekGurmukhi = Anek_Gurmukhi({
  subsets: ["latin", "gurmukhi"],
  variable: "--font-anek-gurmukhi",
  // weight: ["400", "500", "600", "700", "800"],
});
const tiroGurmukhi = Tiro_Gurmukhi({
  subsets: ["latin", "gurmukhi"],
  variable: "--font-tiro-gurmukhi",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Find Your Perfect Partner with Primerishta | Trusted Matchmaking",
  description:
    "Looking for a genuine life partner? Primerishta brings verified profiles, caring support, and meaningful connections to help you find love that lasts. Start your journey today.",
  alternates: {
    canonical: process.env.NEXT_PUBLIC_BASE_URL,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){
                w[l]=w[l]||[];
                w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
                var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s), dl=l!='dataLayer'?'&l='+l:'';
                j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_ID}');
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${anekGurmukhi.variable} ${tiroGurmukhi.variable}`}
      >
        {/* GTM NoScript */}
        <noscript>
          <iframe
            title="google-tag-manager"
            src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <ReactQueryProvider>
          <TopNav />
          <Header />
          {children}
          <Footer />
          <Toaster position="top-right" richColors />
          <ScrollToTopFAB />
          <ZohoChat />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
