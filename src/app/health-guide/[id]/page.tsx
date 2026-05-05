import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/lib/config-loader";
import {
  HEALTH_CONDITIONS,
  getConditionById,
  getCategoryById,
} from "../../../../business/health-guide";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return HEALTH_CONDITIONS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const condition = getConditionById(id);
  if (!condition) return {};
  return {
    title: `${condition.name} | Health Guide | ${siteConfig.businessName}`,
    description: condition.description,
  };
}

export default async function ConditionPage({ params }: Props) {
  const { id } = await params;
  const condition = getConditionById(id);
  if (!condition) notFound();

  const category = getCategoryById(condition.category);
  const { contact } = siteConfig;

  return (
    <main>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="bg-gray-50 border-b border-gray-200 px-4 py-3"
      >
        <ol className="max-w-5xl mx-auto flex items-center gap-2 text-sm text-gray-500">
          <li>
            <Link href="/health-guide" className="hover:text-[var(--brand-primary)]">
              Health Guide
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          {category && (
            <>
              <li>
                <Link
                  href={`/health-guide#${category.id}`}
                  className="hover:text-[var(--brand-primary)]"
                >
                  {category.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
            </>
          )}
          <li className="text-gray-900 font-medium" aria-current="page">
            {condition.name}
          </li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-[var(--brand-primary)] text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-3">
            <span className="text-4xl" aria-hidden="true">
              {condition.icon}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold">{condition.name}</h1>
          </div>
          <p className="text-white/80 text-lg max-w-2xl">{condition.description}</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-10">
          {/* Symptoms */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Common Symptoms
            </h2>
            <ul className="space-y-2">
              {condition.commonSymptoms.map((symptom) => (
                <li
                  key={symptom}
                  className="flex items-start gap-2 text-gray-700 text-sm"
                >
                  <span
                    className="mt-1 w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)] shrink-0"
                    aria-hidden="true"
                  />
                  {symptom}
                </li>
              ))}
            </ul>
          </section>

          {/* OTC Recommendations */}
          {condition.recommendedProducts.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Over-the-Counter Options
              </h2>
              <ul className="space-y-4">
                {condition.recommendedProducts.map((product) => (
                  <li
                    key={product.name}
                    className="bg-gray-50 rounded-xl p-5 border border-gray-100"
                  >
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                    {product.example && (
                      <p className="text-xs text-gray-400">
                        Examples: {product.example}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Tips */}
          {condition.tips.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Helpful Tips
              </h2>
              <ul className="space-y-2">
                {condition.tips.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2 text-gray-700 text-sm"
                  >
                    <span className="mt-0.5" aria-hidden="true">
                      ✓
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* When to see a doctor */}
          <section className="bg-red-50 border border-red-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-red-800 mb-3">
              When to See a Doctor
            </h2>
            <p className="text-red-700 text-sm leading-relaxed">
              {condition.whenToSeeDoctor}
            </p>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Ask pharmacist CTA */}
          <div className="bg-[var(--brand-primary)] text-white rounded-2xl p-6">
            <h3 className="font-semibold text-lg mb-2">Ask Our Pharmacist</h3>
            <p className="text-white/80 text-sm mb-4 leading-relaxed">
              Not sure what&apos;s right for you? Our pharmacists offer free
              consultations — no appointment needed.
            </p>
            <a
              href={`tel:${contact.phone.replace(/\D/g, "")}`}
              className="inline-flex items-center gap-2 bg-white text-[var(--brand-primary)] font-semibold px-5 py-2.5 rounded-lg text-sm hover:bg-white/90 transition-opacity w-full justify-center"
            >
              Call {contact.phone}
            </a>
          </div>

          {/* Disclaimer */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
            <p className="text-amber-800 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This information is for educational
              purposes only. Always consult a healthcare professional before
              starting any treatment.
            </p>
          </div>

          {/* Back link */}
          <Link
            href="/health-guide"
            className="block text-center text-sm text-[var(--brand-primary)] font-medium hover:underline"
          >
            ← Back to Health Guide
          </Link>
        </aside>
      </div>
    </main>
  );
}
