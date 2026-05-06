import { siteConfig } from "./config-loader";
import type { DayOfWeek, DailyHours } from "@/domain/types";

export const SITE_URL = "https://citizenscarepharmacy.com";

const DAY_NAMES: Record<DayOfWeek, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

function buildOpeningHoursSpec() {
  const { regular } = siteConfig.hours;
  const groups = new Map<string, string[]>();

  for (const [day, entry] of Object.entries(regular) as [DayOfWeek, DailyHours | "closed" | undefined][]) {
    if (!entry || entry === "closed") continue;
    const key = `${entry.open}|${entry.close}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(DAY_NAMES[day]);
  }

  return [...groups.entries()].map(([hoursKey, days]) => {
    const [opens, closes] = hoursKey.split("|");
    return {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days.length === 1 ? days[0] : days,
      opens,
      closes,
    };
  });
}

export function buildLocalBusinessSchema() {
  const { businessName, contact, nearbyAreas, established, seo, social } = siteConfig;

  return {
    "@context": "https://schema.org",
    "@type": "Pharmacy",
    name: businessName,
    description: seo.metaDescription,
    url: SITE_URL,
    telephone: contact.phone,
    ...(contact.email && { email: contact.email }),
    priceRange: "$$",
    ...(established && { foundingDate: String(established) }),
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.state,
      postalCode: contact.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 42.34006803636427,
      longitude: -83.36704652379623,
    },
    hasMap: contact.address.googleMapsUrl,
    openingHoursSpecification: buildOpeningHoursSpec(),
    areaServed: [contact.address.city, ...nearbyAreas].map((name) => ({
      "@type": "City",
      name,
    })),
    paymentAccepted: "Cash, Credit Card, Check, Insurance",
    currenciesAccepted: "USD",
    image: `${SITE_URL}/logo.svg`,
    logo: `${SITE_URL}/logo.svg`,
    sameAs: [
      contact.address.googleMapsUrl,
      social?.facebook,
      social?.instagram,
    ].filter(Boolean),
  };
}
