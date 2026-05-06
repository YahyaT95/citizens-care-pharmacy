import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config-loader";
import LocationMap from "@/components/sections/LocationMap";

export const metadata: Metadata = {
  title: `About Us | Neighborhood Pharmacy in Westland, MI`,
  description: `Citizens Care Pharmacy has served Westland, MI since 2010. Personalized pharmaceutical care at 32888 Warren Rd — we know our patients by name.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { businessName, aboutText, established, contact } = siteConfig;

  return (
    <>
      {/* Hero */}
      <section className="bg-[var(--brand-primary)] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">About Us</h1>
          {established && (
            <p className="text-white/70 text-sm mb-4">
              Serving the community since {established}
            </p>
          )}
          <p className="text-xl text-white/85 leading-relaxed max-w-2xl">
            {aboutText}
          </p>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Why {businessName}?
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            {[
              {
                title: "Personalized Care",
                body: "We know our patients by name and take time to answer every question.",
              },
              {
                title: "Neighborhood Convenience",
                body: "Right in Westland — easy parking, short wait times, friendly faces.",
              },
              {
                title: "Expert Pharmacists",
                body: "Our licensed pharmacists are available to consult on medications, interactions, and side effects.",
              },
            ].map(({ title, body }) => (
              <li key={title} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 leading-relaxed">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LocationMap />

      {/* CTA */}
      <section className="py-12 px-4 bg-[var(--brand-primary)] text-white text-center">
        <p className="text-xl font-semibold mb-4">Ready to make us your pharmacy?</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`tel:${contact.phone.replace(/\D/g, "")}`}
            className="inline-block bg-[var(--brand-accent)] text-white font-semibold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity"
          >
            Call {contact.phone}
          </a>
          <Link
            href="/services"
            className="inline-block border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-[var(--brand-primary)] transition-colors"
          >
            See Our Services
          </Link>
        </div>
      </section>
    </>
  );
}
