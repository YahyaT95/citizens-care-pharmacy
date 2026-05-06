import type { Metadata } from "next";
import { siteConfig } from "@/lib/config-loader";

export const metadata: Metadata = {
  title: `Accepted Insurance Plans | Citizens Care Pharmacy Westland MI`,
  description: `Citizens Care Pharmacy in Westland, MI accepts Medicare, Medicaid, Blue Cross Blue Shield, United Healthcare, Aetna, Cigna, and 50+ more insurance plans.`,
  alternates: { canonical: "/insurance" },
};

export default function InsurancePage() {
  const { insurance, contact } = siteConfig;
  const totalProviders = insurance.reduce((sum, cat) => sum + cat.providers.length, 0);

  return (
    <main>
      {/* Hero */}
      <section className="bg-[var(--brand-primary)] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Accepted Insurance Plans</h1>
          <p className="text-xl text-white/80">
            We work with {totalProviders > 0 ? `${totalProviders}+` : "most major"} insurance
            providers so you can focus on your health, not your bill.
          </p>
        </div>
      </section>

      {/* Insurance categories */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto space-y-10">
          {insurance.map((category) => (
            <div key={category.category}>
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                {category.category}
              </h2>
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {category.providers.map((provider) => (
                  <li
                    key={provider}
                    className="bg-gray-50 rounded-lg px-4 py-2.5 text-sm text-gray-700 border border-gray-100"
                  >
                    {provider}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Not on list CTA */}
      <section className="py-12 px-4 bg-gray-50 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Don&apos;t see your plan?
        </h2>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          Call us — we may still be able to help, or work to get your plan
          accepted. We&apos;re always expanding our network.
        </p>
        <a
          href={`tel:${contact.phone.replace(/\D/g, "")}`}
          className="inline-flex items-center gap-2 bg-[var(--brand-primary)] text-white font-semibold px-8 py-3 rounded-lg text-lg hover:opacity-90 transition-opacity"
        >
          Call {contact.phone}
        </a>
      </section>
    </main>
  );
}
