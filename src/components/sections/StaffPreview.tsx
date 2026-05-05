import Link from "next/link";
import { siteConfig } from "@/lib/config-loader";

export default function StaffPreview() {
  const { staff } = siteConfig;

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
          Meet Our Team
        </h2>
        <p className="text-center text-gray-500 mb-12">
          Experienced professionals dedicated to your health and well-being.
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {staff.map((member) => (
            <li
              key={member.id}
              className="text-center bg-gray-50 rounded-2xl p-8 border border-gray-100"
            >
              <div
                className="w-20 h-20 rounded-full bg-[var(--brand-primary)] text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4"
                aria-hidden="true"
              >
                {member.name.charAt(0)}
              </div>
              <h3 className="font-semibold text-gray-900 text-lg">{member.name}</h3>
              <p className="text-[var(--brand-primary)] text-sm font-medium mb-3">
                {member.role}
              </p>
              <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                {member.bio}
              </p>
            </li>
          ))}
        </ul>

        <div className="text-center mt-10">
          <Link
            href="/staff"
            className="inline-flex items-center gap-2 text-[var(--brand-primary)] font-semibold hover:underline"
          >
            Meet the full team →
          </Link>
        </div>
      </div>
    </section>
  );
}
