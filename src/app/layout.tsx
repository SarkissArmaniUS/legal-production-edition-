import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";
import { CookieBanner } from "@/components/tags/CookieBanner";
import Script from "next/script";
import { ClickTracking } from "@/components/tags/ClickTracking";
import { layoutMetadata } from "@/lib/seo";

const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-cormorant", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...layoutMetadata("en"),
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#050505" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="en" className={`${cormorant.variable} ${manrope.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
          <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="antialiased">
      <Script id="consent-default" strategy="beforeInteractive">{`
      window.dataLayer=window.dataLayer||[];
      function gtag(){dataLayer.push(arguments);}
      var EEA=['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'];
      gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:EEA,wait_for_update:500});
      gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
      try{var c=localStorage.getItem('cookie_consent');if(c){var v=c==='granted'?'granted':'denied';gtag('consent','update',{ad_storage:v,ad_user_data:v,ad_personalization:v,analytics_storage:v});}}catch(e){}
    `}</Script>
      {adsId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${adsId}`} strategy="afterInteractive" />
          <Script id="gtag-config" strategy="afterInteractive">{`gtag('js', new Date()); gtag('config', '${adsId}');`}</Script>
        </>
      )}
      {children}
      <CookieBanner />
      <ClickTracking />
      </body>
      </html>
  );
}
