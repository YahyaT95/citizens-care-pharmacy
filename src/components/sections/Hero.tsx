import Link from "next/link";
import { siteConfig } from "@/lib/config-loader";
import OpenStatusBadge from "@/components/ui/OpenStatusBadge";

export default function Hero() {
  const { businessName, tagline, contact, patientPortalUrl, hours } = siteConfig;

  return (
    <section className="relative bg-white overflow-hidden">
      {/* Soft gradient blobs */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)]/5 via-white to-[var(--brand-accent)]/5 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--brand-primary)]/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--brand-accent)]/5 rounded-full translate-y-1/3 -translate-x-1/4 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left: text content */}
          <div className="text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900 leading-tight">
              Your Neighborhood Pharmacy in{" "}
              <span className="text-[var(--brand-primary)]">Westland, MI</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-500 mb-8 leading-relaxed">
              {tagline}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-4">
              <a
                href={`tel:${contact.phone.replace(/\D/g, "")}`}
                className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-lg text-white hover:scale-[1.035] hover:shadow-[0_6px_22px_rgba(200,150,12,0.45)] transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, #255418 0%, #C8960C 100%)",
                  animation: "btn-bounce-in 0.75s cubic-bezier(0.34,1.56,0.64,1) both",
                }}
                aria-label={`Call us at ${contact.phone}`}
              >
                <PhoneIcon />
                Call Us — {contact.phone}
              </a>
              {patientPortalUrl ? (
                <a
                  href={patientPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gray-900 text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Patient Portal
                </a>
              ) : (
                <Link
                  href="/health-guide"
                  className="inline-flex items-center gap-2 bg-gray-900 text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
                >
                  <SearchIcon />
                  Health Guide
                </Link>
              )}
            </div>

            {/* Secondary CTAs */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
              <Link
                href="/direct-home-care"
                className="inline-flex items-center gap-2 border-2 border-gray-200 text-gray-700 font-medium px-5 py-2.5 rounded-lg hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
              >
                <TruckIcon />
                Direct Home Care
              </Link>
              <a
                href={contact.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium px-5 py-2.5 rounded-lg text-white hover:scale-[1.035] hover:shadow-[0_6px_22px_rgba(200,150,12,0.45)] transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, #255418 0%, #C8960C 100%)",
                  animation: "btn-bounce-in 0.75s cubic-bezier(0.34,1.56,0.64,1) 130ms both",
                }}
              >
                <MapPinIcon />
                Get Directions
              </a>
            </div>

            {/* Live open/closed badge */}
            <OpenStatusBadge hours={hours} showTodayHours />
          </div>

          {/* Right: decorative card panel */}
          <div className="hidden lg:flex justify-center items-center relative">
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-72 h-72 bg-[var(--brand-primary)]/10 rounded-full blur-2xl" />
              </div>

              {/* Info cards */}
              <div className="relative z-10 flex flex-col gap-4 p-8">
                {/* Address card */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-lg px-6 py-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--brand-primary)]/10 flex items-center justify-center shrink-0">
                    <MapPinIcon className="text-[var(--brand-primary)]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Address</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {contact.address.street}
                    </p>
                    <p className="text-xs text-gray-500">
                      {contact.address.city}, {contact.address.state} {contact.address.zip}
                    </p>
                  </div>
                </div>

                {/* Home delivery card */}
                <div className="bg-[var(--brand-primary)] text-white rounded-2xl shadow-lg px-6 py-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <TruckIcon />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Free Home Delivery</p>
                    <p className="text-xs text-white/70">For eligible patients</p>
                  </div>
                </div>

                {/* Trusted care card */}
                <div className="bg-white border border-gray-100 rounded-2xl shadow-lg px-6 py-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--brand-primary)]/10 flex items-center justify-center shrink-0">
                    <CheckIcon className="text-[var(--brand-primary)]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Community Trusted</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {businessName}
                    </p>
                    <p className="text-xs text-gray-500">Westland, MI</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// Inline SVG icons — no extra dependency
function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`w-5 h-5 ${className}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`w-5 h-5 ${className}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  );
}

function TruckIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`w-5 h-5 ${className}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
    </svg>
  );
}

function MapPinIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`w-5 h-5 ${className}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`w-5 h-5 ${className}`} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
