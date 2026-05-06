import Link from "next/link";
import { siteConfig } from "@/lib/config-loader";

function PhoneIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Health Guide", href: "/health-guide" },
  { label: "Insurance", href: "/insurance" },
  { label: "Our Team", href: "/staff" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const { businessName, contact } = siteConfig;

  return (
    <header className="bg-[var(--brand-primary)] text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        {/* Logo + name */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          {/* TODO: replace with <Image> once logo.svg is added to /public */}
          <div
            className="w-10 h-10 rounded bg-white/20 flex items-center justify-center text-xs font-bold"
            aria-hidden="true"
          >
            Rx
          </div>
          <span className="text-lg font-semibold leading-tight">
            {businessName}
          </span>
        </Link>

        {/* Nav */}
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-6 text-sm font-medium">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="hover:text-[var(--brand-accent)] transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Phone CTA */}
        <a
          href={`tel:${contact.phone.replace(/\D/g, "")}`}
          className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full text-white ring-2 ring-white/25 hover:scale-[1.035] hover:shadow-[0_4px_16px_rgba(200,150,12,0.5)] transition-all duration-200"
          style={{ background: "linear-gradient(135deg, #255418 0%, #C8960C 100%)" }}
          aria-label={`Call us at ${contact.phone}`}
        >
          <PhoneIcon />
          {contact.phone}
        </a>
      </div>
    </header>
  );
}
