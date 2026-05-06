import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config-loader";
import { SITE_URL, buildLocalBusinessSchema } from "@/lib/seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geist = Geist({ subsets: ["latin"] });

const { businessName, contact, seo, brand } = siteConfig;
const { city, state, zip, street } = contact.address;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${businessName} | Pharmacy in ${city}, ${state}`,
    template: `%s | ${businessName}`,
  },
  description: seo.metaDescription,
  keywords: [
    `pharmacy ${city} ${state}`,
    "pharmacy near me",
    `prescription pharmacy ${city}`,
    `immunizations ${city} ${state}`,
    `medication delivery ${city} Michigan`,
    `compounding pharmacy ${state}`,
    "citizens care pharmacy",
    `pharmacy ${zip}`,
    "pharmacy Garden City MI",
    "pharmacy Livonia MI",
    "pharmacy Canton MI",
    "prescription refills Westland",
    "flu shots Westland MI",
    "neighborhood pharmacy Michigan",
  ],
  authors: [{ name: businessName }],
  creator: businessName,
  publisher: businessName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: businessName,
    title: `${businessName} | Pharmacy in ${city}, ${state}`,
    description: seo.metaDescription,
    images: [
      {
        url: `${SITE_URL}/logo.svg`,
        width: 512,
        height: 512,
        alt: `${businessName} logo`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${businessName} | Pharmacy in ${city}, ${state}`,
    description: seo.metaDescription,
    images: [`${SITE_URL}/logo.svg`],
  },
  verification: {
    google: "bhLtYXXXWB39LoyxVwPPIxmV2uI5fXE0s5YpoIg6OZU",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  other: {
    // Geo tags — boost relevance for "near me" searches
    "geo.region": `US-${state}`,
    "geo.placename": `${city}, Michigan`,
    "geo.position": "42.34006803636427;-83.36704652379623",
    ICBM: "42.34006803636427, -83.36704652379623",
    // Business contact in meta
    "contact:phone_number": contact.phone,
    "contact:street_address": street,
    "contact:locality": city,
    "contact:region": state,
    "contact:postal_code": zip,
    "contact:country_name": "United States",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = buildLocalBusinessSchema();

  return (
    <html
      lang="en"
      className="h-full antialiased"
      style={
        {
          "--brand-primary": brand.primaryColor,
          "--brand-accent": brand.accentColor,
        } as React.CSSProperties
      }
    >
      <body className={`${geist.className} min-h-full flex flex-col`}>
        {/* Pharmacy structured data — Google knowledge panel + local pack */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
