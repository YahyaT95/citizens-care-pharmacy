import Link from "next/link";
import { siteConfig } from "@/lib/config-loader";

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
          className="hidden sm:inline-flex items-center gap-2 bg-[var(--brand-accent)] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          aria-label={`Call us at ${contact.phone}`}
        >
          <span aria-hidden="true">📞</span>
          {contact.phone}
        </a>
      </div>
    </header>
  );
}
