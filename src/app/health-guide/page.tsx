import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config-loader";
import {
  HEALTH_CATEGORIES,
  HEALTH_CONDITIONS,
} from "../../../business/health-guide";

export const metadata: Metadata = {
  title: `OTC Health Guide | Citizens Care Pharmacy Westland MI`,
  description: `Browse 25+ common health conditions, symptoms, over-the-counter product recommendations, and when to see a doctor — from the pharmacists at Citizens Care Pharmacy in Westland, MI.`,
  alternates: { canonical: "/health-guide" },
};

export default function HealthGuidePage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-[var(--brand-primary)] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Health Guide</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Trusted information on common conditions, OTC remedies, and when to
            seek professional care — from your neighborhood pharmacists.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 px-4 bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-6">
            Browse by Category
          </h2>
          <ul className="flex flex-wrap gap-3">
            {HEALTH_CATEGORIES.map((cat) => (
              <li key={cat.id}>
                <a
                  href={`#${cat.id}`}
                  className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium px-4 py-2 rounded-full hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
                >
                  <span aria-hidden="true">{cat.icon}</span>
                  {cat.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Conditions grouped by category */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto space-y-16">
          {HEALTH_CATEGORIES.map((cat) => {
            const conditions = HEALTH_CONDITIONS.filter(
              (c) => c.category === cat.id
            );
            if (conditions.length === 0) return null;

            return (
              <div key={cat.id} id={cat.id}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl" aria-hidden="true">
                    {cat.icon}
                  </span>
                  <h2 className="text-2xl font-bold text-gray-900">{cat.name}</h2>
                </div>
                <p className="text-gray-500 mb-8">{cat.description}</p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {conditions.map((condition) => (
                    <li key={condition.id}>
                      <Link
                        href={`/health-guide/${condition.id}`}
                        className="flex items-start gap-3 bg-gray-50 rounded-xl p-5 border border-gray-100 hover:shadow-md hover:border-[var(--brand-primary)]/30 transition-all group"
                      >
                        <span
                          className="text-2xl mt-0.5"
                          aria-hidden="true"
                        >
                          {condition.icon}
                        </span>
                        <div>
                          <h3 className="font-semibold text-gray-900 group-hover:text-[var(--brand-primary)] transition-colors">
                            {condition.name}
                          </h3>
                          <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                            {condition.description}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-10 px-4 bg-amber-50 border-t border-amber-200">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-amber-800 text-sm leading-relaxed">
            <strong>Medical Disclaimer:</strong> This Health Guide is for
            informational purposes only and does not constitute medical advice,
            diagnosis, or treatment. Always consult with your pharmacist or
            physician before starting any medication or treatment.
          </p>
        </div>
      </section>
    </main>
  );
}
