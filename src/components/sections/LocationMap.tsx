import { siteConfig } from "@/lib/config-loader";

export default function LocationMap() {
  const { contact } = siteConfig;
  const { address } = contact;

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Address details */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Find Us</h2>

          <dl className="space-y-4 text-sm text-gray-700">
            <div>
              <dt className="font-semibold text-gray-900 mb-1">Address</dt>
              <dd className="leading-relaxed">
                {address.street}
                <br />
                {address.city}, {address.state} {address.zip}
              </dd>
            </div>

            <div>
              <dt className="font-semibold text-gray-900 mb-1">Phone</dt>
              <dd>
                <a
                  href={`tel:${contact.phone.replace(/\D/g, "")}`}
                  className="text-[var(--brand-primary)] hover:underline"
                >
                  {contact.phone}
                </a>
              </dd>
            </div>

            {contact.fax && (
              <div>
                <dt className="font-semibold text-gray-900 mb-1">Fax</dt>
                <dd>{contact.fax}</dd>
              </div>
            )}

            {contact.email && (
              <div>
                <dt className="font-semibold text-gray-900 mb-1">Email</dt>
                <dd>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-[var(--brand-primary)] hover:underline"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
            )}
          </dl>

          <a
            href={address.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 bg-[var(--brand-primary)] text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity text-sm"
          >
            Get Directions →
          </a>
        </div>

        {/* Map embed or placeholder */}
        <div className="rounded-2xl overflow-hidden border border-gray-200 aspect-video bg-gray-100 flex items-center justify-center">
          {address.googleMapsEmbedSrc ? (
            <iframe
              src={address.googleMapsEmbedSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pharmacy location map"
            />
          ) : (
            <div className="text-center text-gray-400 p-8">
              <p className="text-lg mb-2">📍</p>
              <p className="text-sm">
                {address.street}
                <br />
                {address.city}, {address.state} {address.zip}
              </p>
              <a
                href={address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-[var(--brand-primary)] text-sm hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
