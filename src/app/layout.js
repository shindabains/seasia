
import localFont from "next/font/local";
import "./globals.css";
import "./globals-custom.css";
import "./styles/site-scroll-offerings.css";

import DeferredAnalytics from "./components/DeferredAnalytics";
import GlobalClientEffects from "./components/GlobalClientEffects";
import {
  ConditionalHeader,
  ConditionalFooter,
  ConditionalChatWidgets,
} from "./components/ConditionalLayout";

const figtree = localFont({
  src: [
    { path: "./fonts/figtree-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/figtree-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/figtree-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-figtree",
  display: "swap",
  fallback: [
    "Inter",
    "Segoe UI",
    "Helvetica Neue",
    "Arial",
    "system-ui",
    "sans-serif",
  ],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <head>
        {/* Favicons from favicon_io */}
        <link rel="icon" href="/favicon_io/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon_io/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon_io/android-chrome-192x192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/favicon_io/android-chrome-512x512.png" />
        {/* GTM / GA / Clarity: single load via DeferredAnalytics (lazy where safe) to avoid duplicate tags */}

        <meta name="google-site-verification" content="ec0MI1GHh6vs_PayWtuDUNr30A6j3t1Gi9k1jUQVaPU" />
      </head>
      <body className={`${figtree.className} antialiased min-h-screen flex flex-col`}>
        <noscript>
          <iframe
            title="Google Tag Manager"
            src="https://www.googletagmanager.com/ns.html?id=GTM-WC82ML5"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <DeferredAnalytics />
        <GlobalClientEffects />
        <ConditionalHeader />

        <div id="site-content" className="relative w-full flex-1 min-h-screen">
          {children}
        </div>

        <ConditionalFooter />
        <ConditionalChatWidgets />
      </body>
    </html>
  );
}
