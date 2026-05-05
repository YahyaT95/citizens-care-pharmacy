import { siteConfig } from "@/lib/config-loader";
import { formatHours } from "@/domain/hours";

export default function HoursCard() {
  const { hours } = siteConfig;
  const formatted = formatHours(hours);

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
        {/* Hours table */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Hours of Operation
          </h2>
          <table className="w-full text-sm">
            <tbody>
              {formatted.map(({ day, hours: h }) => (
                <tr
                  key={day}
                  className="border-b border-gray-200 last:border-0"
                >
                  <td className="py-2 font-medium text-gray-700 w-32">{day}</td>
                  <td
                    className={`py-2 ${
                      h === "Closed" ? "text-red-500" : "text-gray-900"
                    }`}
                  >
                    {h}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {hours.holidayNote && (
            <p className="mt-4 text-xs text-gray-500 italic">{hours.holidayNote}</p>
          )}
        </div>

        {/* Call to action */}
        <div className="bg-[var(--brand-primary)] text-white rounded-2xl p-8">
          <h3 className="text-xl font-semibold mb-3">Questions? Call Us.</h3>
          <p className="text-white/80 mb-6 text-sm leading-relaxed">
            Our pharmacists are here to help with prescriptions, insurance
            questions, and anything else you need.
          </p>
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\D/g, "")}`}
            className="inline-block bg-[var(--brand-accent)] text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
          >
            {siteConfig.contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
