import Script from "next/script";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import { Analytics } from "@vercel/analytics/react";
import { GA_MEASUREMENT_ID } from "@/lib/seo";
import { HTML_LANG, launchedTwins, type TrLang } from "@/lib/i18n";

/**
 * The <html> shell for /th and /zh. Each is its own root layout (the English
 * site is the (en) route group), so the server-rendered markup carries the
 * right lang attribute, which browsers, translators and screen readers read.
 */
export default function RootShell({ lang, children }: { lang: TrLang; children: React.ReactNode }) {
  return (
    <html lang={HTML_LANG[lang]}>
      <body className="flex min-h-screen flex-col bg-white font-body">
        <Nav lang={lang} twins={launchedTwins()} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} />
        <Analytics />
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
