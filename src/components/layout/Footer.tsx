import Link from "next/link";
import { siteConfig } from "@/lib/config-loader";

export default function Footer() {
  const { businessName, contact, established } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 text-sm mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {/* Identity */}
        <div>
          <p className="text-white font-semibold text-base mb-2">{businessName}</p>
          {established && (
            <p className="text-gray-400">Serving since {established}</p>
          )}
        </div>

        {/* Address */}
        <div>
          <p className="text-white font-medium mb-1">Address</p>
          <address className="not-italic text-gray-400 leading-relaxed">
            {contact.address.street}
            <br />
            {contact.address.city}, {contact.address.state} {contact.address.zip}
          </address>
          <a
            href={contact.address.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--brand-accent)] hover:underline mt-1 inline-block"
          >
            Get Directions →
          </a>
        </div>

        {/* Contact */}
        <div>
          <p className="text-white font-medium mb-1">Contact</p>
          <ul className="space-y-1 text-gray-400">
            <li>
              <a href={`tel:${contact.phone.replace(/\D/g, "")}`} className="hover:text-white">
                {contact.phone}
              </a>
            </li>
            {contact.fax && <li>Fax: {contact.fax}</li>}
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-white">
                  {contact.email}
                </a>
              </li>
            )}
          </ul>
          <div className="mt-3 flex gap-4 text-xs">
            <Link href="/services" className="hover:text-white">Services</Link>
            <Link href="/about" className="hover:text-white">About</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 text-center py-4 text-gray-500 text-xs">
        © {year} {businessName}. All rights reserved.
      </div>
    </footer>
  );
}
