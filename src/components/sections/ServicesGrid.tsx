import Link from "next/link";
import { siteConfig } from "@/lib/config-loader";
import { getHighlighted } from "@/domain/services";

export default function ServicesGrid() {
  const highlighted = getHighlighted(siteConfig.services);

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
          How We Can Help
        </h2>
        <p className="text-center text-gray-500 mb-12">
          Full-service pharmacy care, right in your neighborhood.
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlighted.map((service) => (
            <li
              key={service.id}
              className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md transition-shadow"
            >
              <h3 className="font-semibold text-gray-900 text-lg mb-2">
                {service.name}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </li>
          ))}
        </ul>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[var(--brand-primary)] font-semibold hover:underline"
          >
            View all services →
          </Link>
        </div>
      </div>
    </section>
  );
}
