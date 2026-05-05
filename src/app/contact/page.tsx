import type { Metadata } from "next";
import { siteConfig } from "@/lib/config-loader";
import HoursCard from "@/components/sections/HoursCard";
import LocationMap from "@/components/sections/LocationMap";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: `Contact | ${siteConfig.businessName}`,
  description: `Contact ${siteConfig.businessName} in ${siteConfig.contact.address.city}, ${siteConfig.contact.address.state}. Call ${siteConfig.contact.phone} or send us a message.`,
};

export default function ContactPage() {
  const { patientPortalUrl, contact, businessName } = siteConfig;

  return (
    <>
      {/* Hero */}
      <section className="bg-[var(--brand-primary)] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-3">Contact Us</h1>
          <p className="text-white/80 text-lg">
            We'd love to hear from you. Call us, stop by, or send a message below.
          </p>
        </div>
      </section>

      {/* Patient portal banner — primary CTA for prescription actions */}
      <section className="py-10 px-4 bg-gray-50 border-b border-gray-200">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-sm p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-1">
              Prescription Refills &amp; Transfers
            </h2>
            <p className="text-gray-500 text-sm max-w-md">
              To protect your privacy, all prescription-related requests are
              handled securely through our Patient Portal — or call us directly.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            {patientPortalUrl && (
              <a
                href={patientPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center bg-[var(--brand-primary)] text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity text-sm"
              >
                Patient Portal →
              </a>
            )}
            <a
              href={`tel:${contact.phone.replace(/\D/g, "")}`}
              className="text-center border-2 border-[var(--brand-primary)] text-[var(--brand-primary)] font-semibold px-6 py-3 rounded-lg hover:bg-[var(--brand-primary)] hover:text-white transition-colors text-sm"
            >
              Call {contact.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Location + hours */}
      <LocationMap />
      <HoursCard />

      {/* General contact form */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Send Us a Message
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            For general inquiries about {businessName}. For prescription matters,
            please use the Patient Portal or call us.
          </p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
