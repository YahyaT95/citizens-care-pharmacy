import type { Metadata } from "next";
import { siteConfig } from "@/lib/config-loader";

export const metadata: Metadata = {
  title: `Our Pharmacists & Staff | Citizens Care Pharmacy Westland MI`,
  description: `Meet Dr. Nada Joudi and the Citizens Care Pharmacy team in Westland, MI. Licensed pharmacists offering personalized care and free consultations.`,
  alternates: { canonical: "/staff" },
};

export default function StaffPage() {
  const { staff, contact } = siteConfig;

  return (
    <main>
      {/* Hero */}
      <section className="bg-[var(--brand-primary)] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Our Team</h1>
          <p className="text-xl text-white/80">
            Dedicated professionals who treat you like family.
          </p>
        </div>
      </section>

      {/* Staff grid */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {staff.map((member) => (
              <li
                key={member.id}
                className="flex gap-6 bg-gray-50 rounded-2xl p-8 border border-gray-100"
              >
                <div
                  className="w-16 h-16 rounded-full bg-[var(--brand-primary)] text-white text-2xl font-bold flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 text-xl">{member.name}</h2>
                  <p className="text-[var(--brand-primary)] text-sm font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 bg-gray-50 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Have a question for our team?
        </h2>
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
