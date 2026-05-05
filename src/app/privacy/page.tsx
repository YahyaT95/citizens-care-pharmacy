import type { Metadata } from "next";
import { siteConfig } from "@/lib/config-loader";

export const metadata: Metadata = {
  title: `Privacy Policy & Accessibility | ${siteConfig.businessName}`,
  description:
    "Our HIPAA Notice of Privacy Practices and website accessibility statement.",
};

export default function PrivacyPage() {
  const { businessName, contact } = siteConfig;

  return (
    <main className="py-16 px-4">
      <div className="max-w-3xl mx-auto prose prose-gray">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Privacy Policy &amp; Accessibility
        </h1>
        <p className="text-gray-500 text-sm mb-10">Last updated: April 2026</p>

        {/* HIPAA Notice */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            HIPAA Notice of Privacy Practices
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            This Notice describes how medical information about you may be used
            and disclosed and how you can get access to this information. Please
            review it carefully.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Our Responsibilities
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            {businessName} is required by law to maintain the privacy of protected
            health information (PHI), provide you with this Notice of our legal
            duties and privacy practices, and notify you following a breach of
            your unsecured PHI.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            How We Use and Disclose Your PHI
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>
              <strong>Treatment:</strong> To fill and refill your prescriptions and
              coordinate care with your healthcare providers.
            </li>
            <li>
              <strong>Payment:</strong> To process insurance claims and resolve
              billing matters.
            </li>
            <li>
              <strong>Healthcare Operations:</strong> For quality improvement,
              staff training, and compliance activities.
            </li>
            <li>
              <strong>Legal Requirements:</strong> When required by Michigan law
              or federal regulations including MCL 333.17754.
            </li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Your Rights
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Right to access your PHI</li>
            <li>Right to request corrections to your PHI</li>
            <li>Right to an accounting of disclosures</li>
            <li>Right to request restrictions on use and disclosure</li>
            <li>Right to receive communications by alternative means or at alternative locations</li>
            <li>Right to a copy of this Notice</li>
            <li>Right to file a complaint with HHS Office for Civil Rights</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Website &amp; Electronic Communications
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            This website does not collect Protected Health Information. Prescription
            refill and transfer requests are handled exclusively through our pharmacy
            management system&apos;s patient portal, which maintains HIPAA-compliant
            security standards. The contact form on this site is for general
            non-PHI inquiries only; patients are instructed not to include
            prescription or health information in those messages.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
            Contact Our Privacy Officer
          </h3>
          <address className="not-italic text-gray-700">
            <p>{businessName}</p>
            <p>
              {contact.address.street}, {contact.address.city},{" "}
              {contact.address.state} {contact.address.zip}
            </p>
            <p>
              Phone:{" "}
              <a
                href={`tel:${contact.phone.replace(/\D/g, "")}`}
                className="text-[var(--brand-primary)] underline"
              >
                {contact.phone}
              </a>
            </p>
          </address>
        </section>

        {/* Accessibility */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Accessibility Statement
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            {businessName} is committed to ensuring digital accessibility for
            people with disabilities. We continually improve the user experience
            for everyone and apply the relevant accessibility standards (WCAG 2.1
            Level AA).
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            If you experience any difficulty accessing content on this website,
            please contact us and we will do our best to assist you:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>
              Phone:{" "}
              <a
                href={`tel:${contact.phone.replace(/\D/g, "")}`}
                className="text-[var(--brand-primary)] underline"
              >
                {contact.phone}
              </a>
            </li>
            {contact.email && (
              <li>
                Email:{" "}
                <a
                  href={`mailto:${contact.email}`}
                  className="text-[var(--brand-primary)] underline"
                >
                  {contact.email}
                </a>
              </li>
            )}
          </ul>
        </section>

        {/* Cookie notice */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookie Policy</h2>
          <p className="text-gray-700 leading-relaxed">
            This website is statically generated and does not use tracking cookies
            or third-party analytics. The Netlify Forms contact form may set a
            session cookie for spam prevention only.
          </p>
        </section>
      </div>
    </main>
  );
}
