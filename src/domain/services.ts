import type { PharmacyService, ServiceCategory } from "./types";

export function getHighlighted(services: readonly PharmacyService[]): PharmacyService[] {
  return services.filter((s) => s.highlightOnHome);
}

export function groupByCategory(
  services: readonly PharmacyService[]
): Map<ServiceCategory, PharmacyService[]> {
  const map = new Map<ServiceCategory, PharmacyService[]>();
  for (const service of services) {
    const group = map.get(service.category) ?? [];
    group.push(service);
    map.set(service.category, group);
  }
  return map;
}

export const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  prescription: "Prescription Services",
  otc: "Over-the-Counter",
  compounding: "Compounding",
  immunization: "Immunizations",
  consultation: "Consultations",
  delivery: "Delivery",
  dme: "Medical Supplies & Equipment",
};
