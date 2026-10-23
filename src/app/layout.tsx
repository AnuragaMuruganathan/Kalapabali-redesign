import type { Metadata, Viewport } from "next";
import { Rokkitt } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

const rokkitt = Rokkitt({
  subsets: ["latin"],
  variable: "--font-rokkitt",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kalapa Bali — Boutique Jungle Resort & Yoga Retreat in Canggu",
    template: "%s · Kalapa Bali",
  },
  description:
    "Antique teak villas and bungalows in a Canggu jungle garden. Two pools, Rasa restaurant, Sva spa and daily yoga. Book direct for the best rate.",
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Kalapa pool and teak houses" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#faf6ec",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Resort",
  name: site.name,
  url: site.url,
  image: `${site.url}/og.jpg`,
  telephone: site.phone.label,
  email: site.email.label,
  priceRange: "From IDR 1,188,000",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "ID",
  },
  checkinTime: "14:00",
  checkoutTime: "12:00",
  petsAllowed: false,
  sameAs: Object.values(site.social),
};

const motionFlag = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={rokkitt.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-ivory">
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
