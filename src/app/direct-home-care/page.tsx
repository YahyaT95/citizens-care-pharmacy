import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config-loader";

export const metadata: Metadata = {
  title: `Prescription Delivery in Westland, MI | Direct Home Care`,
  description: `Citizens Care Pharmacy delivers prescriptions to your door in Westland, Garden City, Livonia, Canton, and nearby Michigan cities. Visit once to enroll — free delivery for eligible patients.`,
  alternates: { canonical: "/direct-home-care" },
};

const STEPS = [
  {
    icon: MapPinIcon,
    title: "Visit Us In Person",
    description:
      "Come to our pharmacy to meet our team and set up your account. Bring your insurance card and a valid ID.",
  },
  {
    icon: UserCheckIcon,
    title: "Set Up Your Account",
    description:
      "Our pharmacist will verify your information, review your prescriptions, and register you for Direct Home Care.",
  },
  {
    icon: ClipboardIcon,
    title: "Confirm Your Prescriptions",
    description:
      "We'll coordinate with your doctor to transfer or fill your prescriptions and confirm everything is ready.",
  },
  {
    icon: TruckIcon,
    title: "Get Delivery to Your Door",
    description:
      "Once your account is active, we deliver your prescriptions right to your home — no extra trip needed.",
  },
];

const BENEFITS = [
  "Prescription delivery to your home address",
  "No more waiting in line for refills",
  "Personalized service from a pharmacist who knows you",
  "Coordination with your doctor on transfers and refills",
  "Ideal for seniors, busy families, and those with mobility challenges",
  "Same trusted care as visiting in person",
];

export default function DirectHomeCarePage() {
  const { contact, nearbyAreas } = siteConfig;

  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-primary)]/90 text-white py-16 md:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-2 mb-6">
            <TruckIcon />
            <span className="text-sm font-semibold tracking-wide">Prescription Delivery Service</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            Direct Home Care
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-8 leading-relaxed">
            Set up your account with one visit, then we'll deliver your prescriptions
            straight to your door. No more waiting in line — just the care you need, at home.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${contact.phone.replace(/\D/g, "")}`}
              className="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-[var(--brand-primary)] transition-colors"
            >
              <PhoneIcon />
              Call to Get Started
            </a>
            <a
              href={contact.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-[var(--brand-primary)] transition-colors"
            >
              <MapPinIcon />
              Visit Us to Enroll
            </a>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              How It Works
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Getting started is simple. One in-person visit sets you up for
              convenient prescription delivery.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  className="relative bg-gray-50 rounded-xl p-6 text-center border border-gray-100"
                >
                  <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[var(--brand-primary)] text-white flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </span>
                  <div className="w-14 h-14 mx-auto rounded-full bg-[var(--brand-primary)]/10 flex items-center justify-center text-[var(--brand-primary)] mb-4">
                    <Icon />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Benefits + CTA card */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Why Choose Direct Home Care?
            </h2>
            <ul className="space-y-4">
              {BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckIcon className="shrink-0 mt-0.5 text-green-600" />
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center shadow-sm">
            <div className="w-12 h-12 mx-auto rounded-full bg-[var(--brand-primary)]/10 flex items-center justify-center text-[var(--brand-primary)] mb-4">
              <ShieldIcon />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Your First Step</h3>
            <p className="text-gray-500 mb-6 leading-relaxed text-sm">
              Call us or stop by the pharmacy to set up your Direct Home Care
              account. We'll handle the rest — from coordinating with your doctor
              to delivering to your door.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={`tel:${contact.phone.replace(/\D/g, "")}`}
                className="inline-flex items-center justify-center gap-2 bg-[var(--brand-primary)] text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity w-full"
              >
                <PhoneIcon />
                Call {contact.phone}
              </a>
              <a
                href={contact.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 font-semibold px-6 py-3 rounded-lg hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors w-full"
              >
                <MapPinIcon />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ-style notes */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Important Information
          </h2>
          <div className="bg-gray-50 rounded-2xl p-6 md:p-8 space-y-5 text-sm text-gray-500">
            <p>
              <strong className="text-gray-900">Who is this for?</strong>{" "}
              Direct Home Care is available to patients who have completed an
              in-person visit and set up an account at Citizens Care Pharmacy.
            </p>
            <p>
              <strong className="text-gray-900">What gets delivered?</strong>{" "}
              Prescriptions that have been filled and verified by our pharmacists.
              Over-the-counter products are available for pickup during your visit.
            </p>
            <p>
              <strong className="text-gray-900">Delivery area:</strong>{" "}
              We currently deliver to Westland and surrounding areas
              {nearbyAreas.length > 0 && (
                <> including {nearbyAreas.join(", ")}</>
              )}.
            </p>
            <p>
              <strong className="text-gray-900">How do I start?</strong>{" "}
              Call us at{" "}
              <a
                href={`tel:${contact.phone.replace(/\D/g, "")}`}
                className="text-[var(--brand-primary)] hover:underline font-medium"
              >
                {contact.phone}
              </a>{" "}
              or visit us during business hours to get enrolled.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

// Inline SVG icons
function PhoneIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
    </svg>
  );
}

function UserCheckIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
  );
}

function ClipboardIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
    </svg>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`w-5 h-5 ${className}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  );
}
