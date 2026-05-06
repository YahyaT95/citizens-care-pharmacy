import type { Metadata } from "next";
import { siteConfig } from "@/lib/config-loader";
import { groupByCategory, CATEGORY_LABELS } from "@/domain/services";

export const metadata: Metadata = {
  title: `Pharmacy Services in Westland, MI`,
  description: `Prescription filling, immunizations, compounding, medication delivery, and free pharmacist consultations at Citizens Care Pharmacy — 32888 Warren Rd, Westland, MI. Call (734) 710-3003.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const grouped = groupByCategory(siteConfig.services);
  const { patientPortalUrl, contact } = siteConfig;

  return (
    <div className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Our Services</h1>
        <p className="text-gray-500 mb-12 max-w-2xl">
          We offer a full range of pharmacy services to meet your health needs.
          Call us if you have any questions — our pharmacists are always
          happy to help.
        </p>

        {/* Refill / Transfer CTA banner */}
        <div className="bg-[var(--brand-primary)] text-white rounded-2xl p-8 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold mb-1">
              Refills &amp; Prescription Transfers
            </h2>
            <p className="text-white/80 text-sm">
              Use our Patient Portal to request refills, transfer prescriptions,
              and manage your medications securely.
            </p>
          </div>
          {patientPortalUrl ? (
            <a
              href={patientPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 bg-[var(--brand-accent)] text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity text-sm"
            >
              Open Patient Portal →
            </a>
          ) : (
            <a
              href={`tel:${contact.phone.replace(/\D/g, "")}`}
              className="shrink-0 bg-[var(--brand-accent)] text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity text-sm"
            >
              Call {contact.phone}
            </a>
          )}
        </div>

        {/* Services by category */}
        <div className="space-y-12">
          {[...grouped.entries()].map(([category, services]) => (
            <section key={category}>
              <h2 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-3 mb-6">
                {CATEGORY_LABELS[category]}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => (
                  <li
                    key={service.id}
                    className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-gray-900">{service.name}</h3>
                      {service.requiresPrescription && (
                        <span className="shrink-0 text-xs bg-blue-50 text-blue-700 font-medium px-2 py-0.5 rounded-full">
                          Rx
                        </span>
                      )}
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-3">
                      {service.description}
                    </p>
                    {service.callToSchedule && (
                      <a
                        href={`tel:${contact.phone.replace(/\D/g, "")}`}
                        className="text-[var(--brand-primary)] text-sm font-medium hover:underline"
                      >
                        Call to schedule →
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
