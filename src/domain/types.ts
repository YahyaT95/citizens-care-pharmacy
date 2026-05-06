export type DayOfWeek =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export type TimeString = `${number}:${number}`;

export interface DailyHours {
  readonly open: TimeString;
  readonly close: TimeString;
}

export interface Hours {
  readonly regular: Partial<Record<DayOfWeek, DailyHours | "closed">>;
  readonly holidayNote?: string;
}

export type ServiceCategory =
  | "prescription"
  | "otc"
  | "compounding"
  | "immunization"
  | "consultation"
  | "delivery"
  | "dme";

export interface PharmacyService {
  readonly id: string;
  readonly name: string;
  readonly category: ServiceCategory;
  readonly description: string;
  readonly requiresPrescription: boolean;
  readonly callToSchedule: boolean;
  readonly highlightOnHome: boolean;
}

export interface Address {
  readonly street: string;
  readonly city: string;
  readonly state: string;
  readonly zip: string;
  readonly googleMapsUrl: string;
  readonly googleMapsEmbedSrc: string;
}

export interface ContactInfo {
  readonly phone: string;
  readonly fax?: string;
  readonly email?: string;
  readonly address: Address;
}

export interface BrandTokens {
  readonly primaryColor: string;
  readonly accentColor: string;
  readonly logoPath: string;
}

export interface SeoConfig {
  readonly metaTitle: string;
  readonly metaDescription: string;
}

export interface StaffMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly bio: string;
  readonly imagePath?: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface InsuranceCategory {
  readonly category: string;
  readonly providers: readonly string[];
}

export interface SocialLinks {
  readonly facebook?: string;
  readonly instagram?: string;
}

export interface BusinessConfig {
  readonly businessName: string;
  readonly tagline: string;
  readonly aboutText: string;
  readonly established?: number;
  readonly contact: ContactInfo;
  readonly hours: Hours;
  readonly services: readonly PharmacyService[];
  readonly staff: readonly StaffMember[];
  readonly faq: readonly FaqItem[];
  readonly insurance: readonly InsuranceCategory[];
  readonly nearbyAreas: readonly string[];
  readonly brand: BrandTokens;
  readonly seo: SeoConfig;
  readonly patientPortalUrl?: string;
  readonly social?: SocialLinks;
  readonly comingSoon?: boolean;
}
