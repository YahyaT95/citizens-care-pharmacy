import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config-loader";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: siteConfig.seo.metaTitle,
  description: siteConfig.seo.metaDescription,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { brand } = siteConfig;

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
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
