import Link from "next/link";
import { siteConfig } from "@/lib/config-loader";

export default function CommunityBanner() {
  const { nearbyAreas, insurance } = siteConfig;
  const totalInsurers = insurance.reduce((sum, cat) => sum + cat.providers.length, 0);

  return (
    <section className="py-16 px-4 bg-[var(--brand-primary)] text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Serving Your Community</h2>
          <p className="text-white/80 mb-6 leading-relaxed">
            Citizens Care Pharmacy is proud to serve patients across Westland and
            the surrounding communities. We accept {totalInsurers > 0 ? `${totalInsurers}+` : "most major"} insurance
            plans so you can get the care you need.
          </p>
          {nearbyAreas.length > 0 && (
            <p className="text-white/70 text-sm">
              Also serving:{" "}
              <span className="text-white font-medium">
                {nearbyAreas.join(" · ")}
              </span>
            </p>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <Link
            href="/insurance"
            className="inline-flex items-center justify-center bg-white text-[var(--brand-primary)] font-semibold px-6 py-3 rounded-lg hover:bg-white/90 transition-colors"
          >
            View Accepted Insurance Plans
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
